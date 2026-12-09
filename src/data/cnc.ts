/** Case da CNC plotter: ficha, marcos e números da página (o guia mora em cncGuia.ts). */

import { tr } from "@/i18n/core";

/* ------------------------------------------------------------------ */
/* Case: CNC Plotter                                                   */
/* ------------------------------------------------------------------ */

export const cnc = {
  title: "CNC Plotter",
  category: tr("Hardware & mecânica", "Hardware & mechanics"),
  status: tr("Funcionando", "Working"),
  statusNote: tr("v2 · peças novas e software próprio", "v2 · new parts and its own software"),
  summary: tr(
    "Uma plotter de mesa de 1 metro, feita em casa: dois motores levam uma caneta por uma área de 810 × 390 mm. A página está dividida em seções; abra só o que te interessa, da máquina desenhando ao guia para montar a sua.",
    "A 1-meter tabletop plotter, built at home: two motors move a pen across an 810 × 390 mm area. The page is split into sections; open only what interests you, from the machine drawing to the guide to build your own.",
  ),
  /** a seção 01: o que é, em poucas linhas */
  overview: tr(
    "É uma ponte que anda sobre duas barras de aço de 1 metro, com um carro que leva a caneta. Os dois motores viajam junto com a ponte, um Arduino com GRBL comanda tudo e, desde a v2, quem manda os desenhos é o Plotter Studio, um software que eu escrevi para ela. A máquina inteira está modelada no FreeCAD; é esse modelo que roda no simulador.",
    "It's a gantry that rides on two 1-meter steel rods, with a carriage that carries the pen. Both motors travel with the gantry, an Arduino running GRBL drives everything and, since v2, the drawings are sent by Plotter Studio, software I wrote for it. The whole machine is modeled in FreeCAD; that model is what runs in the simulator.",
  ),
  /** o pacote do guia (o mesmo de cncGuia.ts, aqui para o topo do bloco "Monte a sua" não puxar o guia inteiro) */
  pacote: {
    href: "/projetos/cnc/arquivos/cnc-plotter-arquivos.zip",
    label: tr("Pacote completo · .zip · 3,4 MB", "Full package · .zip · 3.4 MB"),
  },
  /** vídeos (public/projetos/cnc/midia/); o primeiro abre a página. O da máscara sai sem áudio (conversa de fundo); os outros, com o som da máquina */
  clips: [
    {
      base: "/projetos/cnc/midia/mascara",
      webm: true,
      // sem som de propósito: o Artur fala ao fundo
      audio: false,
      ratio: "9/16",
      duration: "0:46",
      title: tr("Retrato com a máscara", "Portrait with the mask"),
      caption: tr(
        "Duas canetas, preta e verde, numa folha grande. Arte original de @artmagicai.",
        "Two pens, black and green, on a large sheet. Original art by @artmagicai.",
      ),
    },
    {
      base: "/projetos/cnc/midia/f16-azul",
      webm: true,
      audio: true,
      ratio: "9/16",
      duration: "0:20",
      title: tr("F-16 em papel azul", "F-16 on blue paper"),
      caption: tr("A planta do caça, com caneta branca sobre papel azul.", "The fighter's blueprint, in white pen on blue paper."),
    },
    {
      base: "/projetos/cnc/midia/motor",
      webm: true,
      audio: true,
      ratio: "9/16",
      duration: "0:10",
      title: tr("Do computador ao papel", "From computer to paper"),
      caption: tr(
        "O desenho de um motor no LaserGRBL, a eletrônica na borda da mesa e a máquina traçando.",
        "An engine drawing in LaserGRBL, the electronics at the table edge and the machine tracing it.",
      ),
    },
    {
      base: "/projetos/cnc/midia/logo-na-mesa",
      webm: true,
      audio: true,
      ratio: "9/16",
      duration: "1:47",
      title: tr("O logo, na própria mesa", "The logo, on the table itself"),
      caption: tr(
        "Engrenagem, caneta e o nome, desenhados direto no tampo de pinus, em velocidade real.",
        "Gear, pen and name, drawn straight onto the pine top, in real time.",
      ),
    },
  ],
  /** foto em AVIF e WebP, 800/1200/1600 px */
  hachura: {
    base: "/projetos/cnc/midia/gta",
    title: tr("Letreiro hachurado", "Hatched lettering"),
    alt: tr(
      "O logo do Grand Theft Auto desenhado em papel creme: letras e moldura preenchidas só com traços paralelos de caneta preta.",
      "The Grand Theft Auto logo drawn on cream paper: letters and frame filled only with parallel black pen strokes.",
    ),
    caption: tr(
      "O logo do GTA, com cada letra preenchida só por traços paralelos. Atrás, outros desenhos da máquina.",
      "The GTA logo, each letter filled only with parallel strokes. Behind it, other drawings by the machine.",
    ),
  },
  /** o que cada seção da página tem dentro: título, uma linha e o resumo à direita */
  secoes: {
    visao: { title: tr("Visão geral", "Overview"), desc: tr("O que é a máquina, do que ela é feita e os números principais.", "What the machine is, what it's made of and the key numbers."), meta: tr("ficha técnica", "spec sheet") },
    desenhos: { title: tr("Desenhos e vídeos", "Drawings and videos"), desc: tr("A máquina trabalhando e o que ela já pôs no papel, com o G-code de cada desenho.", "The machine at work and what it has put on paper, with the G-code for each drawing."), meta: tr("3 vídeos · 6 imagens", "3 videos · 6 images") },
    simulador: { title: tr("Simulador 3D", "3D simulator"), desc: tr("O modelo 3D da máquina desenhando sozinho. Digite uma frase e ela escreve.", "The machine's 3D model drawing on its own. Type a phrase and it writes it."), meta: tr("interativo · carrega ao abrir", "interactive · loads on open") },
    mecanica: { title: tr("Como ela se move", "How it moves"), desc: tr("Os três eixos: correia em ômega, correia em laço e a caneta que desce pelo peso.", "The three axes: omega belt, looped belt and a pen that drops by its own weight."), meta: tr("mecânica", "mechanics") },
    v2: { title: tr("Versão 2", "Version 2"), desc: tr("As peças que eu redesenhei depois da v1, uma a uma em 3D, com os arquivos.", "The parts I redesigned after v1, one by one in 3D, with the files."), meta: tr("3D · STL e STEP", "3D · STL and STEP") },
    studio: { title: "Plotter Studio", desc: tr("O programa que eu escrevi para ela: transforma imagem em traço, confere o G-code e envia pelo USB.", "The program I wrote for it: turns images into strokes, checks the G-code and sends it over USB."), meta: tr("software próprio", "my own software") },
    diario: { title: tr("Diário e lições", "Log and lessons"), desc: tr("As datas em que ela ficou pronta e o que deu errado nas versões anteriores.", "The dates it came together and what went wrong in earlier versions."), meta: tr("linha do tempo", "timeline") },
    material: { title: tr("Materiais e peças impressas", "Materials and printed parts"), desc: tr("A lista de compras com quantidades e as peças para imprimir em 3D.", "The shopping list with quantities and the parts to 3D print."), meta: tr("lista · STL · STEP", "list · STL · STEP") },
    montagem: { title: tr("Montagem mecânica", "Mechanical assembly"), desc: tr("Planta da mesa, barras, ponte, motores, correias, carro e caneta, passo a passo com fotos.", "Table plan, rods, gantry, motors, belts, carriage and pen, step by step with photos."), meta: tr("passo a passo · fotos", "step by step · photos") },
    eletrica: { title: tr("Esquema elétrico", "Wiring diagram"), desc: tr("Arduino, CNC Shield, drivers, fins de curso e servo: o que liga em quê.", "Arduino, CNC Shield, drivers, limit switches and servo: what connects to what."), meta: tr("esquema · pinos", "diagram · pins") },
    firmware: { title: tr("Firmware e calibração", "Firmware and calibration"), desc: tr("Gravar o GRBL, os parâmetros $ e acertar sentido, escala, origem e caneta.", "Flashing GRBL, the $ settings and getting direction, scale, origin and pen right."), meta: tr("código · testes", "code · tests") },
    uso: { title: tr("Do desenho ao papel", "From drawing to paper"), desc: tr("A rotina de uso, como deixar o traço bom e como uma imagem vira G-code.", "The daily routine, how to get a clean line and how an image becomes G-code."), meta: tr("rotina · G-code", "routine · G-code") },
    problemas: { title: tr("Solução de problemas e arquivos", "Troubleshooting and files"), desc: tr("Sintomas comuns, a causa provável e o que resolveu; e tudo para baixar.", "Common symptoms, the likely cause and what fixed it; and everything to download."), meta: tr("tabela · downloads", "table · downloads") },
  },
  specs: [
    { label: tr("Área útil", "Work area"), value: "810 × 390 mm" },
    { label: tr("Eixo X", "X axis"), value: tr("2 × barra Ø12 × 1000 mm · 3 × LM12UU", "2 × Ø12 × 1000 mm rod · 3 × LM12UU") },
    { label: tr("Eixo Y", "Y axis"), value: tr("2 × barra Ø6 × 500 mm · 4 × LM6UU", "2 × Ø6 × 500 mm rod · 4 × LM6UU") },
    { label: tr("Motores", "Motors"), value: "2 × NEMA 17 (17HS4401S)" },
    { label: tr("Transmissão", "Drive"), value: tr("Correia GT2 6 mm · polias 20T", "GT2 6 mm belt · 20T pulleys") },
    { label: tr("Caneta", "Pen"), value: tr("Servo MG90S · Pen Holder em LM6UU", "MG90S servo · Pen Holder on LM6UU") },
    { label: tr("Controle", "Control"), value: "Arduino Uno + CNC Shield · GRBL 1.1h" },
    { label: "Software", value: tr("Plotter Studio (próprio)", "Plotter Studio (my own)") },
    { label: tr("Resolução", "Resolution"), value: tr("80 passos/mm (1/16 de micropasso)", "80 steps/mm (1/16 microstepping)") },
  ],
  /** como cada eixo se move */
  mechanics: [
    {
      ref: "X",
      title: tr("Eixo X em ômega", "Omega-drive X axis"),
      text: tr(
        "A correia do eixo longo fica presa nos dois suportes do fundo e não se move. O motor viaja com a ponte e passa a correia por duas polias loucas e pela própria polia, num desenho de ômega: girando, ele “escala” a correia e arrasta a ponte inteira, de 1,2 kg, sobre as barras de 12 mm.",
        "The belt on the long axis is clamped to the two rear supports and never moves. The motor rides on the gantry and routes the belt around two idler pulleys and its own pulley in an omega shape: as it turns, it “climbs” the belt and drags the whole 1.2 kg gantry along the 12 mm rods.",
      ),
    },
    {
      ref: "Y",
      title: tr("Eixo Y em laço", "Looped-belt Y axis"),
      text: tr(
        "No eixo curto a correia fecha um laço entre a polia do motor, preso por baixo da Base Principal, e a polia louca do Apoio Secundário. As duas pontas dão a volta no pino de uma presilha do carro e travam dente com dente; um M3 no rasgo ajusta a tensão.",
        "On the short axis, the belt forms a loop between the pulley of the motor, mounted under the Main Base, and the idler pulley on the Secondary Support. Both ends wrap around the pin of a clamp on the carriage and lock tooth to tooth; an M3 screw in the slot sets the tension.",
      ),
    },
    {
      ref: "Z",
      title: tr("Caneta por gravidade", "Gravity-lowered pen"),
      text: tr(
        "O Pen Holder corre em quatro LM6UU, em duas hastes. O braço do servo MG90S só levanta a caneta; para baixar, ele sai da frente e o Pen Holder desce pelo próprio peso e por uma mola, acompanhando qualquer ondulação da mesa.",
        "The Pen Holder slides on four LM6UU bearings, on two rods. The MG90S servo arm only lifts the pen; to lower it, the arm moves out of the way and the Pen Holder drops under its own weight and a spring, following any unevenness in the table.",
      ),
    },
  ],
  /** linha do tempo (especificacoes.json do pacote); fica aqui e não no guia para o texto do guia não entrar no primeiro carregamento */
  marcos: [
    { data: tr("06/11", "Nov 6"), text: tr("Ligação dos motores corrigida (X ↔ Y)", "Motor wiring fixed (X ↔ Y)") },
    { data: tr("07/11", "Nov 7"), text: tr("Primeiro desenho no papel: quadrado + círculo, em passo cheio", "First drawing on paper: square + circle, in full-step mode") },
    { data: tr("08/11", "Nov 8"), text: tr("Fins de curso instalados", "Limit switches installed") },
    { data: tr("10/11", "Nov 10"), text: tr("Carro e Pen Holder v3 projetados", "Carriage and Pen Holder v3 designed") },
    { data: tr("12/11", "Nov 12"), text: tr("Micropasso 1/16, eletrônica fixada, carro v3 montado", "1/16 microstepping, electronics mounted, carriage v3 assembled") },
    { data: tr("13/11", "Nov 13"), text: tr("Homing, origem fixa, testes de traço e gabarito desenhado na mesa", "Homing, fixed origin, line tests and a template drawn on the table") },
    { data: tr("14/11", "Nov 14"), text: tr("G-code do pôster do F-16 e o caminho imagem → SVG → G-code", "G-code for the F-16 poster and the image → SVG → G-code pipeline") },
  ],
  numbers: [
    { value: "810 × 390", label: tr("mm de área útil", "mm work area") },
    { value: tr("0,0125", "0.0125"), label: tr("mm por micropasso", "mm per microstep") },
    { value: "F500", label: tr("velocidade de desenho", "drawing speed") },
    { value: "200 mm/s", label: tr("com a caneta no ar", "with the pen up") },
  ],
};

