/**
 * Página /projeto/plotter-studio: o software de G-code que o Artur fez para a
 * CNC Plotter. Os números e as datas vêm do repositório
 * github.com/Artur-Brasileiro/plotter-studio (docs/PROGRESSO.md e git log);
 * as capturas foram tiradas do próprio programa com o simulador (?sim=1).
 */
import { tr } from "@/i18n/core";

export const PLOTTER_STUDIO_APP = "https://artur-brasileiro.github.io/plotter-studio/";
export const PLOTTER_STUDIO_SIM = `${PLOTTER_STUDIO_APP}?sim=1`;
export const PLOTTER_STUDIO_REPO = "https://github.com/Artur-Brasileiro/plotter-studio";
export const SHOTS_PLOTTER_STUDIO = "/projetos/plotter-studio";

export const plotterStudio = {
  title: "Plotter Studio",
  category: tr("Software próprio", "My own software"),
  status: tr("Em uso na máquina", "In use on the machine"),
  statusNote: tr("v3 · atualizado em 03/12/2026", "v3 · updated Dec 3, 2026"),
  summary: tr(
    "O programa que desenha pela minha CNC Plotter. Roda no navegador, transforma SVG, imagem ou texto em traço de caneta, confere o G-code contra as regras da máquina e envia direto para o Arduino pelo cabo USB. Trocou o LaserGRBL: o primeiro desenho feito com ele já saiu melhor.",
    "The program that draws through my CNC Plotter. It runs in the browser, turns an SVG, an image or text into pen strokes, checks the G-code against the machine's rules and sends it straight to the Arduino over USB. It replaced LaserGRBL: the very first drawing made with it came out better.",
  ),
  specs: [
    { label: tr("Roda em", "Runs in"), value: tr("Chrome ou Edge, sem instalar", "Chrome or Edge, nothing to install") },
    { label: tr("Feito com", "Built with"), value: tr("TypeScript + Vite, sem framework", "TypeScript + Vite, no framework") },
    { label: tr("Mesa", "Canvas"), value: tr("Fabric.js, tudo em milímetros", "Fabric.js, everything in millimeters") },
    { label: tr("Máquina", "Machine"), value: "GRBL 1.1h · Arduino Uno" },
    { label: tr("Conexão", "Connection"), value: tr("Web Serial, 115200 baud", "Web Serial, 115200 baud") },
    { label: tr("Testes", "Tests"), value: tr("1.831 automáticos", "1,831 automated") },
  ],
  /** os três passos da tela, cada um com a sua captura */
  steps: [
    {
      n: "1",
      title: tr("Desenho", "Drawing"),
      text: tr(
        "A mesa tem o tamanho real da máquina, 810 × 390 mm, com a folha e os gabaritos A4 e A3. O desenho entra por SVG, imagem, G-code feito em outro programa ou texto em letra de traço único, e se arrasta, gira e encaixa na folha com o mouse.",
        "The table is the machine's real size, 810 × 390 mm, with the sheet and A4 and A3 guides. The drawing comes in as an SVG, an image, G-code made in another program or text in a single-stroke font, and you drag, rotate and fit it on the sheet with the mouse.",
      ),
      photo: {
        n: "1",
        title: tr("Passo 1 · Desenho", "Step 1 · Drawing"),
        caption: tr(
          "Um pôster do F-16 girado e encaixado na folha: 530 × 334 mm, 2.167 traços.",
          "An F-16 poster rotated and fitted to the sheet: 530 × 334 mm, 2,167 strokes.",
        ),
        ratio: "16/10",
        src: "desenho.webp",
      },
    },
    {
      n: "2",
      title: tr("Conferir", "Check"),
      text: tr(
        "Antes de qualquer coisa ir para a máquina, o programa gera o G-code e o lê de volta como o GRBL leria. Mostra quanto tempo vai levar, quanto o servo da caneta vai trabalhar e cada regra, uma por uma. Se uma regra quebra, o arquivo não sai.",
        "Before anything goes to the machine, the program generates the G-code and reads it back the way GRBL would. It shows how long it will take, how hard the pen servo will work, and every rule, one by one. If a rule breaks, the file doesn't go out.",
      ),
      photo: {
        n: "2",
        title: tr("Passo 2 · Conferir", "Step 2 · Check"),
        caption: tr(
          "Pronto para plotar: 1 h 11 min de máquina, 29 m de traço, servo em média a 9,9 descidas por minuto (o limite é 30).",
          "Ready to plot: 1 h 11 min of machine time, 29 m of line, the servo averaging 9.9 pen-downs per minute (the limit is 30).",
        ),
        ratio: "16/10",
        src: "conferir.webp",
      },
    },
    {
      n: "3",
      title: tr("Plotar", "Plot"),
      text: tr(
        "Com a máquina desenhando, a mesa trava e a tela vira um painel escuro: porcentagem, quanto falta, um botão Parar enorme e a velocidade. Parar levanta a caneta e guarda a posição, para retomar depois. Desenhos longos podem ir parte por parte, em blocos de uns 25 minutos.",
        "While the machine draws, the table locks and the screen turns into a dark panel: percentage, time left, a huge Stop button and the speed. Stop lifts the pen and keeps the position, so the drawing can resume later. Long drawings can go part by part, in blocks of about 25 minutes.",
      ),
      photo: {
        n: "3",
        title: tr("Passo 3 · Plotar", "Step 3 · Plot"),
        caption: tr(
          "A tela de plotagem com a máquina de mentira (o simulador de GRBL que vem no programa): em azul forte, o que já foi desenhado.",
          "The plotting screen with the make-believe machine (the GRBL simulator built into the program): in bold blue, what has already been drawn.",
        ),
        ratio: "16/10",
        src: "plotar.webp",
      },
    },
  ],
  /** imagem → traço */
  trace: {
    text: tr(
      "Uma foto não sai numa caneta: alguém precisa decidir onde vão as linhas. O vetorizador faz isso no próprio navegador, em poucos segundos, e mede a imagem antes para sugerir o tipo certo. Cada cor da imagem pode virar uma camada com a sua caneta.",
      "A photo can't come out of a pen as is: something has to decide where the lines go. The vectorizer does that right in the browser, in a few seconds, and measures the image first to suggest the right type. Each color in the image can become a layer with its own pen.",
    ),
    photo: {
      n: "4",
      title: tr("Vetorizar uma foto", "Vectorizing a photo"),
      caption: tr(
        "A foto da própria máquina no tipo Ilustração, com o resultado por cima do original e três camadas de cor.",
        "A photo of the machine itself in the Illustration type, with the result over the original and three color layers.",
      ),
      ratio: "16/10",
      src: "vetorizar.webp",
    },
    modes: [
      {
        name: tr("Traço", "Line"),
        text: tr("Desenho de linhas vira uma linha só pelo meio de cada risco.", "Line art becomes a single line down the middle of each stroke."),
      },
      {
        name: tr("Preto e branco", "Black and white"),
        text: tr("Áreas cheias viram contorno e hachura; linhas finas, um risco.", "Solid areas become an outline and hatching; thin lines, a single stroke."),
      },
      {
        name: tr("Ilustração", "Illustration"),
        text: tr(
          "Para pintura e imagem com textura: a imagem é redesenhada só com as bordas que importam, e as sombras viram hachura.",
          "For paintings and textured images: the image is redrawn with only the edges that matter, and shadows become hatching.",
        ),
      },
      {
        name: tr("Foto", "Photo"),
        text: tr("Os tons viram hachura, mais fechada onde a foto é mais escura.", "Tones become hatching, denser where the photo is darker."),
      },
    ],
  },
  /** o que o gerador faz para a máquina durar */
  rules: [
    {
      ref: tr("servo", "servo"),
      title: tr("O servo descansa", "The servo gets to rest"),
      text: tr(
        "O ponto fraco da máquina é o servo que sobe e desce a caneta: ele esquenta de tanto subir e descer. O programa emenda traços, deixa a caneta andar embaixo por cima de linhas que já existem e controla o ritmo como um balde de fichas: média de 30 descidas por minuto e no máximo 45 em um minuto. Faltou ficha, a caneta espera em cima.",
        "The machine's weak spot is the servo that lifts and lowers the pen: it heats up from going up and down. The program joins strokes, lets the pen travel down over lines that are already drawn, and paces it like a token bucket: an average of 30 pen-downs per minute and at most 45 in any minute. Out of tokens, the pen waits up.",
      ),
    },
    {
      ref: tr("curvas", "curves"),
      title: tr("Curva fechada vai devagar", "Tight curves go slow"),
      text: tr(
        "Nos testes de traço, retas a 1500 mm/min saíram perfeitas, e círculos acima de 2000 mm/min ondularam: é a correia esticando. Por isso cada trecho ganha a velocidade pela curva que faz: reta rápida, curva suave no meio, curva fechada devagar.",
        "In line tests, straight lines at 1500 mm/min came out perfect, and circles above 2000 mm/min got wavy: that's the belt stretching. So each piece of a line gets its speed from how much it curves: fast on straights, medium on gentle curves, slow on tight ones.",
      ),
    },
    {
      ref: tr("bytes", "bytes"),
      title: tr("Nem uma letra fora do lugar", "Not one stray character"),
      text: tr(
        "Para o GRBL, qualquer byte acima de 127 é um comando imediato. Um travessão num comentário termina num byte que reduz a velocidade, e uma aspa curva, num que mexe o servo. O arquivo sai só em ASCII, sem ?, ! nem ~, e com linhas curtas.",
        "To GRBL, any byte above 127 is an immediate command. An em dash in a comment ends in a byte that lowers the speed, and a curly quote in one that moves the servo. The file goes out in plain ASCII only, without ?, ! or ~, and with short lines.",
      ),
    },
    {
      ref: tr("auditoria", "audit"),
      title: tr("Quem confere não é quem gera", "The checker isn't the generator"),
      text: tr(
        "A auditoria lê o texto final do arquivo, linha por linha, sem saber como ele foi feito, e acusa o que não souber ler. Só um arquivo aprovado pode ser baixado ou enviado, e os testes sorteiam milhares de desenhos para conferir o gerador com outro leitor de G-code.",
        "The audit reads the file's final text, line by line, without knowing how it was made, and flags anything it can't read. Only an approved file can be downloaded or sent, and the tests draw thousands of random drawings to check the generator against a second G-code reader.",
      ),
    },
  ],
  numbers: [
    { value: "1.831", label: tr("testes automáticos", "automated tests") },
    { value: "0,05 mm", label: tr("tolerância das curvas", "curve tolerance") },
    { value: "30/min", label: tr("descidas da caneta, em média", "pen-downs per minute, on average") },
    { value: "0", label: tr("frameworks de interface", "UI frameworks") },
  ],
  marcos: [
    {
      data: tr("14/11", "Nov 14"),
      title: tr("Compor, gerar e enviar", "Lay out, generate, send"),
      text: tr(
        "A mesa em milímetros, o G-code com velocidade pela curva e o envio pela serial, com um GRBL simulado para treinar sem a máquina.",
        "The table in millimeters, G-code with curvature-based speed, and sending over serial, with a simulated GRBL to practice without the machine.",
      ),
    },
    {
      data: tr("22/11", "Nov 22"),
      title: tr("Primeiro desenho na máquina", "First drawing on the machine"),
      text: tr(
        "As regras da máquina dentro do gerador, a auditoria e o vetorizador. Na mesma noite, o primeiro desenho: melhor que os feitos pelo LaserGRBL.",
        "The machine's rules inside the generator, the audit and the vectorizer. That same night, the first drawing: better than the ones made with LaserGRBL.",
      ),
    },
    {
      data: tr("23/11", "Nov 23"),
      title: tr("Tela de plotagem", "Plotting screen"),
      text: tr(
        "Mesa travada durante o desenho, Parar grande que guarda a posição e um som quando termina.",
        "Table locked while drawing, a big Stop that keeps the position, and a sound when it finishes.",
      ),
    },
    {
      data: tr("27/11", "Nov 27"),
      title: tr("Editar traços", "Edit strokes"),
      text: tr(
        "A caneta para de subir à toa, e dá para cortar, mover, apagar e trocar a caneta de traços escolhidos.",
        "The pen stops lifting for no reason, and chosen strokes can be cut, moved, erased or given another pen.",
      ),
    },
    {
      data: tr("30/11", "Nov 30"),
      title: tr("Meus trabalhos", "My works"),
      text: tr(
        "Abrir G-code feito por fora como desenho, guardar trabalhos e a borracha.",
        "Open outside G-code as a drawing, save works, and the eraser.",
      ),
    },
    {
      data: tr("03/12", "Dec 3"),
      title: tr("Parte por parte", "Part by part"),
      text: tr(
        "Desenhos longos em blocos de ~25 min, um de cada vez, sem voltar para a mesa.",
        "Long drawings in ~25-minute blocks, one at a time, without going back to the table.",
      ),
    },
  ],
};
