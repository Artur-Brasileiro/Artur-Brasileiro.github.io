/** O case do pêndulo invertido: textos e números da página /projeto/pendulo-invertido. */

import { tr } from "@/i18n/core";

export const pendulo = {
  title: tr("Pêndulo Invertido", "Inverted Pendulum"),
  category: tr("Hardware & controle", "Hardware & control"),
  status: tr("Concluído", "Completed"),
  statusNote: tr("Sobe e equilibra sozinho", "Swings up and balances on its own"),
  summary: tr(
    "Uma haste de inox de meio metro, em pé sobre um carrinho num trilho linear. Ao ligar, o carro sai do batente balançando a haste até ela subir e depois a segura em pé, corrigindo 200 vezes por segundo. A simulação aqui embaixo roda o mesmo controle do Arduino, com a física da haste medida.",
    "A half-meter stainless steel rod standing upright on a small cart on a linear rail. Once powered on, the cart leaves the end stop swinging the rod until it rises, then holds it upright, correcting 200 times per second. The simulation below runs the same Arduino control code, with the rod's measured physics.",
  ),
  /** o vídeo do topo (public/projetos/pendulo/midia/), com o som do aparelho, a pedido do Artur */
  clip: {
    base: "/projetos/pendulo/midia/equilibrio",
    webm: true,
    audio: true,
    ratio: "9/16",
    duration: "0:35",
    title: tr("O aparelho de verdade", "The real rig"),
    caption: tr(
      "O trilho, o motor e o encoder de perto; depois a haste sobe, fica em pé e aguenta toques com a mão.",
      "The rail, the motor and the encoder up close; then the rod swings up, stands upright and takes taps from a hand.",
    ),
  },
  /** o pacote do guia (o mesmo de penduloGuia.ts, aqui para o topo do bloco "Monte o seu" não puxar o guia inteiro) */
  pacote: {
    label: tr("Documentação completa · zip", "Full documentation · zip"),
    detail: tr("570 KB · firmware, scripts, STL, fiação e guias", "570 KB · firmware, scripts, STL, wiring and guides (in Portuguese)"),
    href: "/projetos/pendulo/arquivos/pendulo-invertido-documentacao.zip",
  },
  /** título, linha "o que tem dentro" e meta de cada seção que abre e fecha */
  secoes: {
    visao: { title: tr("Visão geral", "Overview"), desc: tr("Do que ele é feito e os números principais, medidos no aparelho.", "What it's made of and the key numbers, measured on the real rig."), meta: tr("ficha técnica", "spec sheet") },
    simulador: { title: tr("Simulador 3D", "3D simulator"), desc: tr("O modelo do CAD com a física da haste e o controle do Arduino. Empurre a haste ou desligue o controle.", "The CAD model with the rod's physics and the Arduino controller. Push the rod or turn the controller off."), meta: tr("interativo · carrega ao abrir", "interactive · loads on open") },
    fotos: { title: tr("Na bancada", "On the bench"), desc: tr("O aparelho de verdade: equilibrando, levando um toque na ponta e as peças de perto.", "The real rig: balancing, taking a tap on the tip and the parts up close."), meta: tr("6 fotos", "6 photos") },
    controle: { title: tr("Como ele pensa", "How it thinks"), desc: tr("Os dois modos do firmware, subida e equilíbrio, e o que impede o carro de bater no fim.", "The firmware's two modes, swing-up and balance, and what keeps the cart from hitting the end."), meta: tr("controle", "control") },
    processo: { title: tr("Do CAD ao trilho", "From CAD to rail"), desc: tr("Do modelo paramétrico ao Arduino: cada número da simulação veio do aparelho.", "From the parametric model to the Arduino: every number in the simulation came from the rig."), meta: tr("processo", "process") },
    congresso: { title: tr("No congresso", "At the conference"), desc: tr("A apresentação do artigo no Congresso de Engenharias da UEMG, com o pêndulo equilibrando na sala.", "Presenting the paper at the UEMG Engineering Conference, with the pendulum balancing in the room."), meta: tr("2 fotos · nov 2026", "2 photos · Nov 2026") },
    licoes: { title: tr("O que aprendi", "What I learned"), desc: tr("Cinco coisas que eu faria de novo no próximo projeto.", "Five things I'd do again on the next project."), meta: tr("lições", "lessons") },
    material: { title: tr("Material e peças impressas", "Materials and printed parts"), desc: tr("A lista de compras e as nove peças para imprimir, com posição, preenchimento e STL.", "The shopping list and the nine parts to print, with orientation, infill and STL."), meta: tr("lista · STL", "list · STL") },
    montagem: { title: tr("Montar a mecânica", "Assemble the mechanics"), desc: tr("As medidas de referência e a ordem de montagem de trilho, carro, motor e esticador.", "The reference dimensions and the assembly order for rail, cart, motor and tensioner."), meta: tr("passo a passo", "step by step") },
    eletronica: { title: tr("Ligar a eletrônica", "Wire the electronics"), desc: tr("Arduino, driver, motor e encoder na protoboard: o desenho da fiação, fio a fio.", "Arduino, driver, motor and encoder on the breadboard: the wiring diagram, wire by wire."), meta: tr("esquema · interativo", "diagram · interactive") },
    testes: { title: tr("Testar uma coisa de cada vez", "Test one thing at a time"), desc: tr("Os sketches de teste, cada um com o sinal de que deu certo.", "The test sketches, each with the sign that it worked."), meta: tr("sketches", "sketches") },
    medicoes: { title: tr("Medir a sua haste", "Measure your rod"), desc: tr("Como o balanço da haste vira inércia e atrito, e os scripts que calculam os ganhos.", "How the rod's swing becomes inertia and friction, and the scripts that compute the gains."), meta: tr("medição · Python", "measuring · Python") },
    ligar: { title: tr("Gravar o controle e ligar", "Flash the controller and power up"), desc: tr("Os passos para ligar, os ajustes do código e o que fazer se a subida ou o equilíbrio falhar.", "The power-up steps, the code settings and what to do if swing-up or balance fails."), meta: tr("firmware · ajustes", "firmware · settings") },
  },
  specs: [
    { label: tr("Trilho", "Rail"), value: tr("MGN15H · 500 mm · 412 mm de curso", "MGN15H · 500 mm · 412 mm of travel") },
    { label: "Motor", value: tr("NEMA 17 (17HS4401S) · A4988 em 1/4 de passo", "NEMA 17 (17HS4401S) · A4988 in 1/4-step mode") },
    { label: tr("Transmissão", "Drive"), value: tr("Correia GT2 6 mm · polia de 30 dentes impressa", "6 mm GT2 belt · printed 30-tooth pulley") },
    { label: "Sensor", value: tr("Encoder LPD3806 · 4000 contagens por volta", "LPD3806 encoder · 4000 counts per revolution") },
    { label: tr("Haste", "Rod"), value: tr("Inox Ø6 × 500 mm · 110 g", "Stainless steel Ø6 × 500 mm · 110 g") },
    { label: tr("Controle", "Control"), value: "Arduino UNO · 200 Hz · LQR" },
    { label: tr("Peças", "Parts"), value: tr("9 impressas · modelo paramétrico em CadQuery", "9 printed · parametric model in CadQuery") },
  ],
  /** os dois modos do firmware e o que protege o aparelho */
  modes: [
    {
      ref: tr("subida", "swing-up"),
      title: tr("Subida por energia", "Energy-based swing-up"),
      text: tr(
        "O carro faz um vai e vem e inverte o sentido bem quando a haste passa por baixo, como quem empurra um balanço. A cada passada ela sobe mais. Perto da energia do topo o vai e vem enfraquece, para ela chegar lá quase parada.",
        "The cart moves back and forth and reverses right as the rod passes the bottom, like pushing someone on a swing. With each pass it climbs higher. As it nears the energy of the top, the back-and-forth eases off so the rod arrives there almost at rest.",
      ),
    },
    {
      ref: tr("equilíbrio", "balance"),
      title: tr("Equilíbrio com LQR", "LQR balance"),
      text: tr(
        "Quando a haste chega a menos de 15° do topo, indo para ele e com a energia certa, o equilíbrio assume. O carro acelera para baixo dela somando ângulo, velocidade angular, posição e velocidade do carro, cada um com um peso calculado para esta haste.",
        "When the rod gets within 15° of the top, moving toward it with the right energy, balance takes over. The cart accelerates to get under it, summing the angle, angular velocity, cart position and cart velocity, each with a weight computed for this rod.",
      ),
    },
    {
      ref: tr("segurança", "safety"),
      title: tr("Nunca bate no fim", "Never hits the end"),
      text: tr(
        "Não há chave de fim de curso. O gerador de passos se recusa a levar o carro a menos de 20 mm de um batente, o controle freia antes de ±165 mm do centro e, se a haste cai, volta a subir no mesmo ciclo de 5 ms.",
        "There's no limit switch. The step generator refuses to take the cart within 20 mm of an end stop, the controller brakes before ±165 mm from center, and if the rod falls, it starts swinging up again in the same 5 ms cycle.",
      ),
    },
  ],
  /** do CAD ao aparelho */
  pipeline: [
    {
      n: "01",
      title: tr("Modelo paramétrico", "Parametric model"),
      text: tr(
        "Nove peças em CadQuery, desenhadas em volta do que eu já tinha: trilho, encoder, motor e só parafusos M3 e M5. Conferidas sem colisão em todo o curso do carro.",
        "Nine parts in CadQuery, designed around what I already had: rail, encoder, motor, and only M3 and M5 screws. Verified collision-free over the cart's full travel.",
      ),
    },
    {
      n: "02",
      title: tr("A haste medida", "The rod, measured"),
      text: tr(
        "O período de balanço pendurada, 1,121 s, deu a inércia. A perda de 0,6° de amplitude por balanço deu o atrito do encoder. Esses números estão na simulação.",
        "Its swing period while hanging, 1.121 s, gave the inertia. The 0.6° of amplitude it loses per swing gave the encoder friction. Those numbers are in the simulation.",
      ),
    },
    {
      n: "03",
      title: tr("Simulação antes do motor", "Simulation before the motor"),
      text: tr(
        "Ganhos calculados por LQR e testados com ruído, atraso de 5 ms e o modelo variando ±2 %: subiu em 60 de 60 partidas e reergueu em 38 de 38 quedas.",
        "Gains computed with LQR and tested with noise, a 5 ms delay and the model varied by ±2%: it swung up in 60 of 60 starts and recovered from 38 of 38 falls.",
      ),
    },
    {
      n: "04",
      title: tr("O mesmo código no Arduino", "The same code on the Arduino"),
      text: tr(
        "O loop de 200 Hz que roda na placa é o que roda aqui, linha por linha: lê o encoder, conta os passos e decide a velocidade do motor.",
        "The 200 Hz loop running on the board is the one running here, line by line: it reads the encoder, counts the steps and sets the motor speed.",
      ),
    },
  ],
  numbers: [
    { value: "215 mm", label: tr("do eixo ao centro de massa", "from the pivot to the center of mass") },
    { value: tr("1,121 s", "1.121 s"), label: tr("período de balanço, pendurada", "swing period, hanging") },
    { value: "~5 s", label: tr("do batente até ficar em pé", "from the end stop to upright") },
    { value: "~2 s", label: tr("para reerguer depois de um tapa", "to recover after a tap") },
  ],
  /**
   * Fotos do aparelho montado (recortes das figuras do artigo, ~630 px: um
   * tamanho só, sem -800/-1200). Arquivos em public/projetos/pendulo/fotos.
   */
  fotos: [
    {
      n: "01",
      title: tr("Equilibrando sozinho", "Balancing on its own"),
      caption: tr(
        "A haste de 50 cm em pé sobre o carro, segura pelo controle a 200 Hz. Na ponta esquerda, o motor, o Arduino e a protoboard; na direita, o esticador.",
        "The 50 cm rod standing on the cart, held up by the 200 Hz controller. At the left end, the motor, the Arduino and the breadboard; at the right, the tensioner.",
      ),
      ratio: "1/1",
      src: "visao-geral.webp",
      single: true,
    },
    {
      n: "02",
      title: tr("Um toque na ponta", "A tap on the tip"),
      caption: tr(
        "O teste de perturbação: um toque com o dedo na ponta da haste equilibrada.",
        "The disturbance test: a finger tap on the tip of the balanced rod.",
      ),
      ratio: "1/1",
      src: "toque-ponta.webp",
      single: true,
    },
    {
      n: "03",
      title: tr("O carro corrige", "The cart corrects"),
      caption: tr(
        "A haste inclinada logo depois do toque, com o carro correndo para voltar para baixo dela.",
        "The rod tilted right after the tap, with the cart moving to get back under it.",
      ),
      ratio: "1/1",
      src: "toque-correcao.webp",
      single: true,
    },
    {
      n: "04",
      title: tr("Carro do encoder", "Encoder cart"),
      caption: tr(
        "O carro impresso sobre o bloco MGN15H, com o encoder óptico e o cubo que segura a haste.",
        "The printed cart on the MGN15H block, with the optical encoder and the hub that holds the rod.",
      ),
      ratio: "1/1",
      src: "carro-encoder.webp",
      single: true,
    },
    {
      n: "05",
      title: tr("Suporte do motor", "Motor mount"),
      caption: tr(
        "O NEMA 17 no suporte impresso, com a polia GT2 de 30 dentes também impressa. Atrás, o Arduino e a protoboard com o driver.",
        "The NEMA 17 on its printed mount, with the printed 30-tooth GT2 pulley. Behind it, the Arduino and the breadboard with the driver.",
      ),
      ratio: "1/1",
      src: "suporte-motor.webp",
      single: true,
    },
    {
      n: "06",
      title: tr("Esticador da correia", "Belt tensioner"),
      caption: tr(
        "Um parafuso M5 puxa o carrinho do esticador e dá tensão na correia; o rolo gira em dois rolamentos 625ZZ.",
        "An M5 screw pulls the tensioner carriage and tensions the belt; the roller spins on two 625ZZ bearings.",
      ),
      ratio: "1/1",
      src: "esticador.webp",
      single: true,
    },
  ],
};

/** a apresentação do artigo (fotos de 23/11/2026, recortadas sem a data gravada) */
export const congresso = {
  texto: tr(
    "O pêndulo virou artigo, escrito com Gabriel Rezende Pires e Milton Miranda Neto, e eu o apresentei no Congresso de Engenharias da UEMG em 23 de novembro de 2026. Depois dos slides, o aparelho foi para a mesa e equilibrou ali mesmo, na frente da turma.",
    "The pendulum became a paper, written with Gabriel Rezende Pires and Milton Miranda Neto, and I presented it at the UEMG Engineering Conference on November 23, 2026. After the slides, the rig went on the table and balanced right there, in front of the audience.",
  ),
  fotos: [
    {
      n: "01",
      title: tr("A apresentação", "The talk"),
      caption: tr(
        "Explicando o controle LQR; no slide, o Atlas, da Boston Dynamics, que usa a mesma ideia.",
        "Explaining LQR control; on the slide, Boston Dynamics' Atlas, which uses the same idea.",
      ),
      ratio: "4/5",
      src: "congresso-palestra.webp",
      single: true,
    },
    {
      n: "02",
      title: tr("Ao vivo na sala", "Live in the room"),
      caption: tr(
        "O pêndulo em pé sobre a mesa, com o pessoal filmando.",
        "The pendulum standing on the table, with people filming it.",
      ),
      ratio: "4/5",
      src: "congresso-demo.webp",
      single: true,
    },
  ],
};

/** onde moram as fotos do aparelho */
export const FOTOS_PENDULO = "/projetos/pendulo/fotos";
