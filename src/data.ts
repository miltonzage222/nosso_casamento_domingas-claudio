// Edite apenas este arquivo para personalizar o site.

export const wedding = {
  monogram: "C & D",
  groom: "Claúdio",
  bride: "Domingas",
  dateLabel: "Quinta-Feira · 14 de Janeiro de 2027",
  dateShort: "14 de Janeiro de 2027",
  // ISO usado na contagem regressiva (horário de Brasília)
  dateISO: "2026-09-26T16:30:00-03:00",
  venueName: "Nuel Space, Panguila",
  city: "Panguila, Luanda",
  mapsUrl: "Nuel Space, 7C7M+JP, Panguila, Angola",
  churchName: "Igreja Santa Josefina Bakhita",
  churchAddress: "Igreja Católica, Luanda, Angola",
  churchMapsUrl:
    "https://www.google.com/search?sca_esv=bd3a8f772863d765&biw=390&bih=699&sxsrf=AKL5yDgesLLi9KPconeY-tKzQ36Obcf8VA%3A1794130779783&kgmid=%2Fg%2F11f309c7ks&q=Igreja%20Sta%20Josefina%20Bakhita&shem=epsd1%2Cltae%2Crimspwouoe&shndl=30&source=sh%2Fx%2Floc%2Fact%2Fm4%2F3",
  verse: "Acima de tudo, porém, revistam-se do amor, que é o elo perfeito.",
  verseRef: "Colossenses 3:14",
  palette:
    "A paleta que escolhemos para este dia: branco, bege, champagne e dourado.",
  // Número com DDI+DDD, só dígitos. Ex.: 5514999999999
  whatsapp: "244927793221",
};

export const story = [
  {
    year: "O começo",
    title: "Quando nos encontramos",
    text: "Conte aqui como vocês se conheceram. Um olhar, uma conversa que não acabou, o momento em que tudo fez sentido.",
  },
  {
    year: "O pedido",
    title: "Um sim para toda a vida",
    text: "Escreva sobre o pedido de casamento: onde foi, quem estava presente e o que vocês sentiram.",
  },
  {
    year: "O grande dia",
    title: "Agora, o nosso altar",
    text: "Depois de tantos planos, chegou a hora de celebrar com quem amamos. Será um dia para guardar para sempre.",
  },
];

export const schedule = [
  { time: "16:30", label: "Cerimônia religiosa" },
  { time: "19:00", label: "Recepção · Copo d'Água" },
];

export const details = [
  { title: "Traje", text: "Social. Pedimos que evitem branco e off-white." },
  {
    title: "Paleta",
    text: "Bege, champagne e dourado em harmonia com o ambiente.",
  },
  { title: "Presentes", text: "Sua presença é o nosso maior presente." },
];

// Troque `src` por o caminho de uma foto (ex.: "/fotos/01.jpg") colocada em /public.
export const gallery: { label: string; src?: string; tone: string }[] = [
  {
    label: "Nosso momento",
    src: "/casal-1.jpeg",
    tone: "linear-gradient(135deg,#efe6d6,#d9c7a5 60%,#f7f1e6)",
  },
  {
    label: "Juntos",
    src: "/casal-2.jpeg",
    tone: "radial-gradient(circle at 30% 70%,#e0b46a 0,#6b4a22 35%,#1f1710 80%)",
  },
  {
    label: "Um dia especial",
    src: "/casal-3.jpeg",
    tone: "linear-gradient(160deg,#f3e2b6,#c9a35a 50%,#f7ecd0)",
  },
  {
    label: "Nossa história",
    src: "/casal-4.jpeg",
    tone: "linear-gradient(200deg,#fffdf8,#f1e7d3 55%,#fbf6ec)",
  },
];
