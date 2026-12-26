/*
 * CATÁLOGO DE PROJETOS
 * Para adicionar um projeto, copia um objeto deste array e altera os campos.
 * category: "android" ou "web"
 * status: texto de estado real do projeto
 * github/demo: deixa "" enquanto não existirem links públicos.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "streamlist",
    title: "StreamList",
    subtitle: "O teu conteúdo, a tua forma de assistir.",
    category: "android",
    categoryLabel: "ANDROID",
    status: "Funcional",
    statusType: "complete",
    description: "Aplicação Android para reprodução de vídeos, com controlos para adaptar a experiência às preferências de cada utilizador.",
    details: "O StreamList permite reproduzir, pausar e retomar vídeos, avançar e retroceder na reprodução, controlar o volume, alterar a velocidade, mudar a orientação do ecrã e navegar entre episódios. O projeto foi apresentado como funcional.",
    technologies: ["Java 7", "Android SDK"],
    features: [
      "Organização de filmes, séries e animes em coleções.",
      "Pesquisa de coleções e títulos.",
      "Estatísticas de progresso e tempo estimado de visualização.",
      "Histórico de atividade e registos guardados no dispositivo.",
      "Conquistas e marcos de progresso.",
      "Player com controlos de reprodução e navegação entre episódios.",
      "Reciclagem para recuperar títulos removidos recentemente.",
      "Bloqueio por PIN local.",
      "Exportação de relatório PDF e importação de backup JSON.",
      "Comparação de coleções e personalização das cores e cartões."
    ],
    gallery: [
      { src: "assets/projects/streamlist/streamlist-inicio.webp", alt: "Ecrã inicial do StreamList com coleções e progresso" },
      { src: "assets/projects/streamlist/streamlist-estatisticas.webp", alt: "Ecrã de estatísticas do StreamList" },
      { src: "assets/projects/streamlist/streamlist-historico.webp", alt: "Histórico de atividade do StreamList" },
      { src: "assets/projects/streamlist/streamlist-conquistas.webp", alt: "Ecrã de conquistas do StreamList" },
      { src: "assets/projects/streamlist/streamlist-menu.webp", alt: "Menu de opções do StreamList" }
    ],
    downloadUrl: "https://www.mediafire.com/file/b0vi4s36m2eqhj7/MSL.apk/file",
    github: "",
    demo: ""
  },
  {
    id: "mayhen-passwords",
    title: "Mayhen Passwords",
    subtitle: "Gestão privada de palavras-passe.",
    category: "android",
    categoryLabel: "ANDROID",
    status: "Em desenvolvimento",
    statusType: "progress",
    description: "Aplicação Android focada na gestão de senhas, no armazenamento local criptografado e na proteção do acesso.",
    details: "O objetivo do Mayhen Passwords é permitir gerir palavras-passe com armazenamento criptografado e bloqueio automático após um período de inatividade. O projeto ainda está em desenvolvimento; por isso, esta apresentação não o classifica como concluído.",
    technologies: ["Java 7", "Android SDK", "Criptografia"],
    github: "",
    demo: ""
  }
];
