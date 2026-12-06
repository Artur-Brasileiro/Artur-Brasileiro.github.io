// Gera o GLB das peças novas da CNC Plotter v2 a partir dos STL que o Artur mandou.
//
// Os STL ficam em public/projetos/cnc/arquivos/modelos-3d/pecas-v2/ (os mesmos que
// o site oferece para baixar). Cada peça vira um nó do GLB, centrado na origem,
// com o nome do id usado em src/data/cncV2.ts. O visualizador da seção "V2" da
// página /projeto/cnc-plotter mostra um nó por vez.
//
// As peças espelhadas (Suporte baixo B, Esticador B) ficam de fora: são a mesma
// peça do outro lado da máquina.
//
// Rode de novo se as peças mudarem:
//
//   npm i --no-save @gltf-transform/core@4.5.1 @gltf-transform/extensions@4.5.1 @gltf-transform/functions@4.5.1 meshoptimizer@0.22.0
//   node scripts/build-cnc-v2-glb.mjs public/projetos/cnc/arquivos/modelos-3d/pecas-v2 public/projetos/cnc/pecas-v2.glb
//
// Eixos: os STL são Z para cima (mm); o glTF sai em Y para cima: (x, y, z) vira (x, z, -y).
import fs from "node:fs";
import path from "node:path";
import { Document, NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { meshopt, prune } from "@gltf-transform/functions";
import { MeshoptEncoder } from "meshoptimizer";

const [, , IN, OUT] = process.argv;
if (!IN || !OUT) {
  console.error("uso: node scripts/build-cnc-v2-glb.mjs <pasta dos STL> <saida.glb>");
  process.exit(1);
}

/** id da peça (o mesmo de src/data/cncV2.ts) -> arquivo STL */
const PARTS = {
  base: "Base_Principal_v2.stl",
  apoio: "Apoio_Secundario_v2_LM12UU_21x30.stl",
  trava: "Trava_Apoio_Secundario_LM12UU.stl",
  alto: "Suporte_Alto_Abracadeira_v2.stl",
  baixo: "Suporte_Baixo_Abracadeira_v2_A.stl",
  esticador: "Esticador_X_v3_A.stl",
  espacador: "Espacador_Polia_Louca_Y.stl",
  penholder: "Pen_Holder_v4.stl",
};

/** STL binário -> triângulos soltos (9 floats cada) */
function readStl(file) {
  const b = fs.readFileSync(file);
  const n = b.readUInt32LE(80);
  if (84 + n * 50 !== b.length) throw new Error(`STL não é binário: ${file}`);
  const t = new Float32Array(n * 9);
  for (let i = 0; i < n; i++) for (let k = 0; k < 9; k++) t[i * 9 + k] = b.readFloatLE(84 + i * 50 + 12 + k * 4);
  return t;
}

/**
 * Indexa a malha com normais por canto: cada canto faz a média das faces vizinhas
 * que dobram menos que CREASE. Cilindros ficam lisos e arestas continuam vivas.
 */
const CREASE = Math.cos((35 * Math.PI) / 180);
function indexed(tris) {
  const nf = tris.length / 9;
  const fn = new Float32Array(nf * 3);
  for (let f = 0; f < nf; f++) {
    const o = f * 9;
    const ux = tris[o + 3] - tris[o], uy = tris[o + 4] - tris[o + 1], uz = tris[o + 5] - tris[o + 2];
    const vx = tris[o + 6] - tris[o], vy = tris[o + 7] - tris[o + 1], vz = tris[o + 8] - tris[o + 2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const l = Math.hypot(x, y, z) || 1;
    fn[f * 3] = x / l; fn[f * 3 + 1] = y / l; fn[f * 3 + 2] = z / l;
  }
  const key = (x, y, z) => `${Math.round(x * 1000)},${Math.round(y * 1000)},${Math.round(z * 1000)}`;
  const around = new Map(); // posição -> faces que a usam
  for (let f = 0; f < nf; f++)
    for (let c = 0; c < 3; c++) {
      const o = f * 9 + c * 3;
      const k = key(tris[o], tris[o + 1], tris[o + 2]);
      (around.get(k) ?? around.set(k, []).get(k)).push(f);
    }
  const pos = [], nrm = [], idx = [];
  const seen = new Map();
  for (let f = 0; f < nf; f++)
    for (let c = 0; c < 3; c++) {
      const o = f * 9 + c * 3;
      const k = key(tris[o], tris[o + 1], tris[o + 2]);
      let x = 0, y = 0, z = 0;
      for (const g of around.get(k)) {
        const d = fn[f * 3] * fn[g * 3] + fn[f * 3 + 1] * fn[g * 3 + 1] + fn[f * 3 + 2] * fn[g * 3 + 2];
        if (d >= CREASE) { x += fn[g * 3]; y += fn[g * 3 + 1]; z += fn[g * 3 + 2]; }
      }
      const l = Math.hypot(x, y, z) || 1;
      x /= l; y /= l; z /= l;
      const vk = `${k}|${Math.round(x * 100)},${Math.round(y * 100)},${Math.round(z * 100)}`;
      let i = seen.get(vk);
      if (i === undefined) {
        i = pos.length / 3;
        seen.set(vk, i);
        pos.push(tris[o], tris[o + 1], tris[o + 2]);
        nrm.push(x, y, z);
      }
      idx.push(i);
    }
  return { pos: Float32Array.from(pos), nrm: Float32Array.from(nrm), idx: Uint32Array.from(idx) };
}

/** centra a peça na origem e passa de Z para cima a Y para cima */
function center(pos, nrm) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i += 3)
    for (let a = 0; a < 3; a++) { min[a] = Math.min(min[a], pos[i + a]); max[a] = Math.max(max[a], pos[i + a]); }
  const c = min.map((m, a) => (m + max[a]) / 2);
  for (let i = 0; i < pos.length; i += 3) {
    const x = pos[i] - c[0], y = pos[i + 1] - c[1], z = pos[i + 2] - c[2];
    pos[i] = x; pos[i + 1] = z; pos[i + 2] = -y;
    const ny = nrm[i + 1], nz = nrm[i + 2];
    nrm[i + 1] = nz; nrm[i + 2] = -ny;
  }
  return max.map((m, a) => +(m - min[a]).toFixed(1));
}

// PLA preto, um pouco mais claro que o de verdade para as formas aparecerem na tela
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const lin = (hex) => [toLin(((hex >> 16) & 255) / 255), toLin(((hex >> 8) & 255) / 255), toLin((hex & 255) / 255), 1];

const doc = new Document();
const buffer = doc.createBuffer();
const scene = doc.createScene("pecas-v2");
const mat = doc.createMaterial("pla").setBaseColorFactor(lin(0x34373d)).setRoughnessFactor(0.62).setMetallicFactor(0);
let total = 0;
for (const [id, file] of Object.entries(PARTS)) {
  const m = indexed(readStl(path.join(IN, file)));
  const size = center(m.pos, m.nrm);
  const prim = doc
    .createPrimitive()
    .setAttribute("POSITION", doc.createAccessor().setType("VEC3").setArray(m.pos).setBuffer(buffer))
    .setAttribute("NORMAL", doc.createAccessor().setType("VEC3").setArray(m.nrm).setBuffer(buffer))
    .setIndices(doc.createAccessor().setType("SCALAR").setArray(m.idx).setBuffer(buffer))
    .setMaterial(mat);
  scene.addChild(doc.createNode(id).setMesh(doc.createMesh(id).addPrimitive(prim)).setExtras({ part: id, file, size }));
  total += m.idx.length / 3;
  console.log(`${id.padEnd(10)} ${String(m.idx.length / 3).padStart(6)} tri, ${String(m.pos.length / 3).padStart(6)} vért, ${size.join(" × ")} mm`);
}

await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder });
await doc.transform(prune(), meshopt({ encoder: MeshoptEncoder, level: "high" }));
fs.mkdirSync(path.dirname(OUT), { recursive: true });
await io.write(OUT, doc);
console.log(`${Object.keys(PARTS).length} peças, ${total} triângulos -> ${OUT} (${(fs.statSync(OUT).size / 1024).toFixed(0)} KB)`);
