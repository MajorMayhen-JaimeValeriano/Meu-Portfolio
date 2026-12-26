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
