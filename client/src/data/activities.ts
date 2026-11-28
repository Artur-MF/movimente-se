import type { ProjectImage } from "@/components/ResponsiveImage";

export type Activity = {
  id: string;
  title: string;
  audience: string;
  status: string;
  description: string;
  image: ProjectImage;
  featured?: {
    audience: string;
    description: string;
    alt: string;
  };
};

export const activeActivities: readonly Activity[] = [
  {
    id: "passos",
    title: "Passos de Resiliência",
    audience: "Maiores de 18 anos",
    status: "Consulte disponibilidade",
    description: "Caminhadas e corridas que incentivam atividade regular, condicionamento físico, saúde emocional e superação gradual.",
    image: { file: "corrida0", alt: "Grupo participando de caminhada e corrida", width: 1600, height: 1200 },
    featured: {
      audience: "Adultos",
      description: "Caminhada e corrida para desenvolver condicionamento, saúde emocional e superação gradual de desafios.",
      alt: "Grupo durante atividade de caminhada e corrida",
    },
  },
  {
    id: "idosos",
    title: "Treinamento Multicomponente Para Idosos",
    audience: "Pessoas idosas",
    status: "Consulte disponibilidade",
    description: "Exercícios físicos e cognitivos para autonomia, equilíbrio, força, mobilidade, socialização e qualidade de vida.",
    image: { file: "idosos", alt: "Pessoas idosas durante exercício orientado", width: 1362, height: 763 },
    featured: {
      audience: "Pessoas idosas",
      description: "Exercícios físicos e cognitivos para autonomia, equilíbrio, força, mobilidade e qualidade de vida.",
      alt: "Pessoas idosas participando de atividade física",
    },
  },
  {
    id: "vibe",
    title: "Na Vibe da Areia",
    audience: "Adolescentes",
    status: "Consulte disponibilidade",
    description: "Beach tennis para estudantes de escolas públicas, com foco em coordenação, convivência e lazer ativo.",
    image: { file: "adolescentes", alt: "Adolescentes em atividade de beach tennis", width: 1600, height: 1200 },
    featured: {
      audience: "Adolescentes",
      description: "Beach tennis para estimular coordenação motora, convivência, lazer ativo e habilidades socioemocionais.",
      alt: "Adolescentes em aula de beach tennis",
    },
  },
  {
    id: "servidores-vibe",
    title: "Servidores na Vibe da Areia",
    audience: "Servidores",
    status: "Consulte disponibilidade",
    description: "Beach tennis para servidores, promovendo bem-estar, integração, coordenação motora e lazer ativo.",
    image: { file: "beach_tennis", alt: "Servidores reunidos em uma quadra de beach tennis", width: 1600, height: 800 },
  },
  {
    id: "resistencia-mola",
    title: "Na Resistência da Mola",
    audience: "Adultos",
    status: "Consulte disponibilidade",
    description: "Pilates em aparelhos para desenvolver força, mobilidade, equilíbrio, consciência corporal e qualidade de vida.",
    image: { file: "pilates", alt: "Participantes praticando pilates em aparelhos", width: 1600, height: 720 },
  },
  {
    id: "esportes-coletivos",
    title: "Esportes Coletivos",
    audience: "Estudantes",
    status: "Consulte disponibilidade",
    description: "Vivências em modalidades coletivas para estimular cooperação, condicionamento, disciplina e convivência.",
    image: { file: "esportes_coletivos", alt: "Estudante segurando uma bola de basquete durante atividade esportiva", width: 1066, height: 1600 },
  },
  {
    id: "xeque-mate",
    title: "Xeque-Mate",
    audience: "Alunos",
    status: "Consulte disponibilidade",
    description: "Xadrez como ferramenta para exercitar concentração, estratégia, tomada de decisão e socialização.",
    image: { file: "xeque_mate", alt: "Participantes jogando xadrez em sala de aula", width: 1204, height: 1600 },
  },
];

export const otherActivities: readonly Activity[] = [
  {
    id: "ergonomia",
    title: "Ergonomia e Ginástica Laboral",
    audience: "Ambiente educacional",
    status: "Ação extensionista",
    description: "Avaliação do ambiente de trabalho, orientação postural, ginástica laboral e produção de boas práticas.",
    image: { file: "ginastica_elaboral", alt: "Ação educativa sobre ergonomia e ginástica laboral", width: 1080, height: 606 },
  },
  {
    id: "gestao-da-marca",
    title: "Gestão e Fortalecimento da Marca",
    audience: "Estudantes",
    status: "Gestão e extensão",
    description: "Formação prática de estudantes na gestão, comunicação, organização e avaliação das iniciativas do Movimente-se.",
    image: { file: "extensaoif", alt: "Estudantes envolvidos em ação de extensão", width: 1600, height: 900 },
  },
  {
    id: "agilidade-em-movimento",
    title: "Agilidade em Movimento",
    audience: "Adolescentes",
    status: "Consulte disponibilidade",
    description: "Tênis de mesa para desenvolver agilidade, concentração, coordenação, raciocínio, disciplina e integração.",
    image: { file: "tenisdemesa", alt: "Adolescentes praticando tênis de mesa", width: 1600, height: 738 },
  },
];

export const featuredActivities = activeActivities.filter(({ featured }) => featured);
