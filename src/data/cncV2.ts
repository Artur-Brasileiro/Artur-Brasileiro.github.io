/**
 * Seção "V2" da página /projeto/cnc-plotter: as peças que o Artur redesenhou em
 * novembro de 2026 (pacote CNC_Plotter_pecas_v2, de 24/11/2026) e o software
 * próprio que trocou o LaserGRBL.
 *
 * O que cada peça faz vem da geometria dos STL (medida em scripts/build-cnc-v2-glb.mjs
 * e nas vistas do modelo) e dos nomes dos arquivos. O GLB do visualizador é
 * public/projetos/cnc/pecas-v2.glb, um nó por `id`.
 */
import { tr, type Tx } from "@/i18n/core";

type Text = string | Tx;

const D = "/projetos/cnc/arquivos/modelos-3d/pecas-v2";

export type V2Part = {
  /** nó do GLB */
  id: string;
  name: Text;
  /** quantas imprimir */
  qty: Text;
  /** a peça da v1 que ela substitui; null quando a peça é nova */
  replaces: Text | null;
  text: Text;
  /** tamanho da caixa, em mm */
  size: string;
  files: { label: string; href: string }[];
};

export const cncV2 = {
  lead: tr(
    "Logo depois do pôster, a máquina ganhou peças novas e um programa só dela. A v2 troca cinco peças da estrutura e do carro, acrescenta três e passa a desenhar pelo Plotter Studio, um software de G-code que eu escrevi para ela.",
    "Right after the poster, the machine got new parts and a program of its own. V2 swaps five parts of the frame and the carriage, adds three, and now draws through Plotter Studio, a G-code program I wrote just for it.",
  ),
  parts: [
    {
      id: "base",
      name: tr("Base Principal v2", "Main Base v2"),
      qty: "1",
      replaces: tr("Base Principal", "Main Base"),
      text: tr(
        "A placa dos motores continua com 10 mm, mas agora traz os dois blocos que prendem as barras de 6 mm da ponte, a 64 mm uma da outra, cada um com parafuso e porca embutida.",
        "The motor plate is still 10 mm thick, but now carries the two blocks that clamp the gantry's 6 mm rods, 64 mm apart, each with a screw and a captive nut.",
      ),
      size: "150 × 120 × 21",
      files: [
        { label: ".stl", href: `${D}/Base_Principal_v2.stl` },
        { label: ".step", href: `${D}/Base_Principal_v2.step` },
      ],
    },
    {
      id: "apoio",
      name: tr("Apoio Secundário v2", "Secondary Support v2"),
      qty: "1",
      replaces: tr("Apoio Secundário", "Secondary Support"),
      text: tr(
        "O LM12UU da barra da frente agora entra por cima, num berço do tamanho exato do rolamento (Ø21 × 30 mm), em vez de ficar preso num túnel fechado. A peça ficou 4,4 mm mais baixa.",
        "The LM12UU on the front rod now drops in from the top, into a cradle sized exactly to the bearing (Ø21 × 30 mm), instead of sitting in a closed bore. The part is 4.4 mm lower.",
      ),
      size: "82,6 × 54 × 27,6",
      files: [
        { label: ".stl", href: `${D}/Apoio_Secundario_v2_LM12UU_21x30.stl` },
        { label: ".step", href: `${D}/Apoio_Secundario_v2_LM12UU_21x30.step` },
      ],
    },
    {
      id: "trava",
      name: tr("Trava do Apoio Secundário", "Secondary Support lock plate"),
      qty: "1",
      replaces: null,
      text: tr(
        "Uma plaquinha de 3 mm que fecha o berço por cima, com dois parafusos, e segura o LM12UU no lugar. Para trocar o rolamento, basta tirar a trava.",
        "A 3 mm plate that closes the cradle from above with two screws and holds the LM12UU in place. To replace the bearing, just remove the plate.",
      ),
      size: "28 × 32,5 × 3",
      files: [
        { label: ".stl", href: `${D}/Trava_Apoio_Secundario_LM12UU.stl` },
        { label: ".step", href: `${D}/Trava_Apoio_Secundario_LM12UU.step` },
      ],
    },
    {
      id: "alto",
      name: tr("Suporte alto · abraçadeira v2", "Tall support · clamp v2"),
      qty: "2",
      replaces: tr("Suporte alto · abraçadeira", "Tall support · clamp"),
      text: tr(
        "A abraçadeira da barra da frente foi redesenhada com uma aba mais larga e alojamentos para as porcas dos parafusos de fixação.",
        "The front-rod clamp was redesigned with a wider flange and pockets for the nuts of its mounting screws.",
      ),
      size: "50 × 73,8 × 40",
      files: [
        { label: ".stl", href: `${D}/Suporte_Alto_Abracadeira_v2.stl` },
        { label: ".step", href: `${D}/Suporte_Alto_Abracadeira_v2.step` },
      ],
    },
    {
      id: "baixo",
      name: tr("Suporte baixo · abraçadeira v2", "Short support · clamp v2"),
      qty: tr("1 + 1 espelhada", "1 + 1 mirrored"),
      replaces: tr("Suporte baixo · abraçadeira", "Short support · clamp"),
      text: tr(
        "Além de fechar sobre a barra do fundo, ganhou uma aba lateral com furo, onde fica o esticador da correia do X. Uma é o espelho da outra (A e B), uma de cada lado da mesa.",
        "Besides closing over the back rod, it gained a side tab with a hole, where the X belt tensioner sits. One is the mirror of the other (A and B), one on each side of the table.",
      ),
      size: "52,6 × 45,1 × 40",
      files: [
        { label: "A .stl", href: `${D}/Suporte_Baixo_Abracadeira_v2_A.stl` },
        { label: "A .step", href: `${D}/Suporte_Baixo_Abracadeira_v2_A.step` },
        { label: "B .stl", href: `${D}/Suporte_Baixo_Abracadeira_v2_B_espelhada.stl` },
        { label: "B .step", href: `${D}/Suporte_Baixo_Abracadeira_v2_B_espelhada.step` },
      ],
    },
    {
      id: "esticador",
      name: tr("Esticador do X v3", "X belt tensioner v3"),
      qty: tr("1 + 1 espelhado", "1 + 1 mirrored"),
      replaces: null,
      text: tr(
        "A ponta da correia do X entra na fenda do bloco, e um parafuso que passa pela aba do suporte baixo puxa o bloco: a tensão se ajusta sem soltar a correia. Na v1 a correia era presa direto no suporte.",
        "The end of the X belt goes into the block's slit, and a screw through the short support's tab pulls the block: the tension is set without unclamping the belt. In v1 the belt was clamped straight to the support.",
      ),
      size: "20,2 × 20 × 18,2",
      files: [
        { label: "A .stl", href: `${D}/Esticador_X_v3_A.stl` },
        { label: "A .step", href: `${D}/Esticador_X_v3_A.step` },
        { label: "B .stl", href: `${D}/Esticador_X_v3_B_espelhado.stl` },
        { label: "B .step", href: `${D}/Esticador_X_v3_B_espelhado.step` },
      ],
    },
    {
      id: "espacador",
      name: tr("Espaçador da polia louca do Y", "Y idler pulley spacer"),
      qty: "1",
      replaces: null,
      text: tr(
        "Uma arruela com ressalto, de 10 mm, que acerta a altura da polia louca do Y no Apoio Secundário para a correia correr reta.",
        "A 10 mm shouldered washer that sets the height of the Y idler pulley on the Secondary Support so the belt runs straight.",
      ),
      size: "Ø10 × 2,5",
      files: [
        { label: ".stl", href: `${D}/Espacador_Polia_Louca_Y.stl` },
        { label: ".step", href: `${D}/Espacador_Polia_Louca_Y.step` },
      ],
    },
    {
      id: "penholder",
      name: "Pen Holder v4",
      qty: "1",
      replaces: "Pen Holder v3",
      text: tr(
        "Mesmo encaixe da v3, mas um dos dois furos dos LM6UU virou oblongo: um lado guia e o outro só acompanha, como no eixo X. Imprima leve, com 25% de preenchimento: quem levanta a caneta é o servo.",
        "Same fit as v3, but one of the two LM6UU bores became a slot: one side guides and the other just follows, like on the X axis. Print it light, at 25% infill: the servo is what lifts the pen.",
      ),
      size: "47 × 36,7 × 40",
      files: [{ label: ".stl", href: `${D}/Pen_Holder_v4.stl` }],
    },
  ] satisfies V2Part[],
  /** peças da v1 que continuam na v2 */
  kept: [
    tr("Suporte alto · base", "Tall support · base"),
    tr("Suporte baixo · base", "Short support · base"),
    tr("Apoio Base", "Base Support"),
    tr("Carro Principal v3", "Main Carriage v3"),
    tr("Presilha GT2", "GT2 belt clamp"),
    tr("Base do CNC Shield", "CNC Shield base"),
  ] as Text[],
  zip: {
    href: "/projetos/cnc/arquivos/pecas-v2-stl.zip",
    label: "pecas-v2-stl.zip",
    detail: tr("as 10 peças novas · STL + STEP · 1 MB", "the 10 new parts · STL + STEP · 1 MB"),
  },
  /** o que aconteceu entre o pôster (v1) e a v2 */
  marcos: [
    { data: tr("14/11", "Nov 14"), text: tr("Plotter Studio: compor o desenho, gerar e enviar o G-code", "Plotter Studio: lay out the drawing, generate and send the G-code") },
    { data: tr("22/11", "Nov 22"), text: tr("Primeiro desenho pelo Plotter Studio, melhor que os feitos pelo LaserGRBL", "First drawing through Plotter Studio, better than the ones made with LaserGRBL") },
    { data: tr("24/11", "Nov 24"), text: tr("Peças da v2: Apoio Secundário com trava, esticadores do X, Pen Holder v4", "V2 parts: Secondary Support with lock plate, X tensioners, Pen Holder v4") },
    { data: tr("03/12", "Dec 3"), text: tr("Plotar parte por parte: desenhos longos em blocos de ~25 min", "Plot part by part: long drawings in ~25-minute blocks") },
  ],
};
