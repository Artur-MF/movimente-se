export type TeamMember = {
  name: string;
  role: string;
  projects: string;
  multipleProjects?: boolean;
  photo: {
    file: string;
    width: number;
    height: number;
  };
};

export const teamGroups: readonly {
  id: string;
  label: string;
  members: readonly TeamMember[];
}[] = [
  {
    id: "coordenacao",
    label: "Coordenação",
    members: [
      {
        name: "Mauro Mazini",
        role: "Coordenação geral",
        projects: "Servidores na Vibe da Areia, Na Vibe da Areia e Treinamento Multicomponente para Idosos",
        multipleProjects: true,
        photo: { file: "09 - Mauro Mazini.webp", width: 640, height: 640 },
      },
      {
        name: "Alex Fernandes",
        role: "Coordenador",
        projects: "Xeque-Mate",
        photo: { file: "10 - Alex Fernandes.webp", width: 502, height: 960 },
      },
      {
        name: "Juliana Vanir",
        role: "Coordenadora",
        projects: "Esportes Coletivos e Passos de Resiliência",
        multipleProjects: true,
        photo: { file: "11 - Juliana Vanir.webp", width: 720, height: 960 },
      },
      {
        name: "Leandro Borges",
        role: "Coordenador",
        projects: "Na Resistência da Mola",
        photo: { file: "12 - Leandro Borges.webp", width: 540, height: 960 },
      },
    ],
  },
  {
    id: "colaboradores",
    label: "Colaboradores",
    members: [
      {
        name: "Helena Paiva",
        role: "Colaboradora externa",
        projects: "Servidores na Vibe da Areia e Na Vibe da Areia",
        multipleProjects: true,
        photo: { file: "14 - Helena Paiva.webp", width: 720, height: 867 },
      },
      {
        name: "Joecy Campos",
        role: "Colaborador externo",
        projects: "Na Resistência da Mola",
        photo: { file: "17 - Joecy Campos.webp", width: 720, height: 916 },
      },
      {
        name: "Jonathan Bianchi",
        role: "Colaborador externo",
        projects: "Treinamento Multicomponente para Idosos",
        photo: { file: "18 - Jonathan Bianchi.webp", width: 720, height: 720 },
      },
      {
        name: "Marco Túlio Ribeiro",
        role: "Colaborador externo",
        projects: "Esportes Coletivos",
        photo: { file: "20 - Marco Túlio.webp", width: 719, height: 960 },
      },
      {
        name: "Ricardo Nunes",
        role: "Colaborador externo",
        projects: "Passos de Resiliência",
        photo: { file: "22 - Ricardo Nunes.webp", width: 640, height: 960 },
      },
    ],
  },
  {
    id: "bolsistas",
    label: "Bolsistas",
    members: [
      {
        name: "Artur Medeiros",
        role: "Bolsista",
        projects: "Servidores na Vibe da Areia",
        photo: { file: "01 - Artur Medeiros.webp", width: 720, height: 960 },
      },
      {
        name: "Isabela Ribero",
        role: "Bolsista",
        projects: "Treinamento Multicomponente para Idosos",
        photo: { file: "02 - Isabela Ribero.webp", width: 720, height: 960 },
      },
      {
        name: "Maycon Lopes",
        role: "Bolsista",
        projects: "Passos de Resiliência",
        photo: { file: "04 - Maycon Lopes.webp", width: 720, height: 960 },
      },
      {
        name: "Sarah Vitória",
        role: "Bolsista",
        projects: "Esportes Coletivos",
        photo: { file: "05 - Sarah Vitória.webp", width: 720, height: 960 },
      },
      {
        name: "Sabrina de Souza",
        role: "Bolsista",
        projects: "Xeque-Mate",
        photo: { file: "06 - Sabrina de Souza.webp", width: 540, height: 960 },
      },
      {
        name: "Tomaz Augusto",
        role: "Bolsista",
        projects: "Xeque-Mate",
        photo: { file: "07 - Tomaz Augusto.webp", width: 720, height: 960 },
      },
      {
        name: "Weislla Fernanda",
        role: "Bolsista",
        projects: "Na Resistência da Mola",
        photo: { file: "08 - Weislla Fernanda.webp", width: 720, height: 874 },
      },
    ],
  },
  {
    id: "voluntarios",
    label: "Voluntários",
    members: [
      {
        name: "Luísa Gazolla de Carvalho",
        role: "Voluntária",
        projects: "Na Vibe da Areia",
        photo: { file: "03 - Luísa Gazolla.webp", width: 720, height: 959 },
      },
      {
        name: "Murilo Henrique",
        role: "Voluntário",
        projects: "Servidores na Vibe da Areia",
        photo: { file: "15 - Murilo Henrique.webp", width: 720, height: 960 },
      },
      {
        name: "Tatiane Roberta",
        role: "Voluntária",
        projects: "Na Vibe da Areia",
        photo: { file: "16 - Tatiane Roberta.webp", width: 720, height: 960 },
      },
      {
        name: "Maristela Abritta",
        role: "Voluntária",
        projects: "Treinamento Multicomponente para Idosos",
        photo: { file: "19 - Maristela Abritta.webp", width: 540, height: 960 },
      },
      {
        name: "Rhaiane Melo",
        role: "Voluntária",
        projects: "Esportes Coletivos",
        photo: { file: "21 - Rhaiane Melo.webp", width: 550, height: 960 },
      },
    ],
  },
];
