export const copy = {
  pt: {
    nav: ["Serviços", "Como trabalhamos", "A empresa"],
    language: "Idioma", menu: "Menu", close: "Fechar", top: "Voltar ao início",
    talk: "Fale conosco", start: "Iniciar um projeto", see: "Ver serviços",
    founder: "Conheça Bruno De Masi",
    services: "O que fazemos",
    offers: [
      {
        title: "Produtos digitais",
        body: "Desenhamos as telas com quem vai usá-las e desenvolvemos a aplicação, do banco de dados à publicação. A primeira versão já permite testar a tarefa principal com a sua equipe.",
      },
      {
        title: "Integrações e APIs",
        body: "Conectamos as ferramentas que você já usa. Um pedido pode sair do seu site, entrar no sistema de gestão e atualizar o estoque sem ninguém copiar dados entre telas.",
      },
      {
        title: "Automação de processos",
        body: "Mapeamos tarefas repetitivas e criamos rotinas para executá-las. Um relatório mensal, por exemplo, pode reunir os dados, conferir os totais e chegar pronto para revisão.",
      },
    ],
    process: [
      ["Conversa", "Você nos mostra como a equipe trabalha hoje. Juntos, escolhemos o primeiro problema que vale resolver."],
      ["Primeira versão", "Criamos uma versão que a sua equipe pode testar com uma tarefa real. O que ela descobrir orienta os próximos ajustes."],
      ["Entrega", "Colocamos o sistema no ar, acompanhamos os primeiros usos e combinamos como cuidar das próximas versões."],
    ],
    about: "A empresa", place: "Belém, Pará · Brasil",
    biography: "A De Masi é uma empresa de software de Belém, no Pará. Desenvolvemos sistemas para quem precisa atender clientes, conectar ferramentas ou simplificar o trabalho da equipe.",
    career: "O fundador, Bruno De Masi, é engenheiro de software e participa do projeto desde a primeira conversa.",
    formTitle: "Vamos conversar?", formBody: "Conte o que a sua equipe precisa resolver. Pode começar com um exemplo do dia a dia.",
    city: {
      title: ["Software sob\u00a0medida.", "Feito em Belém"],
      image: "Gravura da orla de Belém com barcos e o Mercado do Ver-o-Peso.",
      sky: "Céu de Belém", day: "Dia", rain: "Chuva da tarde", night: "Modo noturno",
      cube: "Cubo de vidro, metal e cerâmica com azulejos inspirados nas fachadas de Belém.",
      clock: "Hora em Belém",
    },
  },
  en: {
    nav: ["Services", "How we work", "Company"],
    language: "Language", menu: "Menu", close: "Close", top: "Back to top",
    talk: "Get in touch", start: "Start a project", see: "See services",
    founder: "Meet Bruno De Masi",
    services: "What we do",
    offers: [
      {
        title: "Digital products",
        body: "We design screens with the people who will use them and build the application from database to deployment. Your team can try the core workflow in the first release.",
      },
      {
        title: "Integrations and APIs",
        body: "We connect the tools you already use. A new order can go from your website to your management system and update inventory without anyone copying data between screens.",
      },
      {
        title: "Process automation",
        body: "We map repetitive tasks and build routines to run them. A monthly report, for instance, can pull in data, check totals and arrive ready for review.",
      },
    ],
    process: [
      ["Conversation", "Show us how your team works today. Together we choose the first problem worth solving."],
      ["First release", "We build a version your team can try on a real task. What they learn guides the next round of changes."],
      ["Launch", "We deploy the software, follow up with early users and agree on how to handle future releases."],
    ],
    about: "Company", place: "Belém, Pará · Brazil",
    biography: "De Masi is a software company based in Belém, Brazil. We build systems that help businesses serve customers, connect tools and simplify daily work.",
    career: "Our founder, software engineer Bruno De Masi, is involved from the first conversation.",
    formTitle: "Let’s talk.", formBody: "Tell us what your team needs to solve. One example from your day is enough to start.",
    city: {
      title: ["Custom software.", "Made in Belém"],
      image: "A print of the Belém waterfront, with boats and the Ver-o-Peso market.",
      sky: "Sky over Belém", day: "Day", rain: "Afternoon rain", night: "Night mode",
      cube: "Glass, metal and ceramic cube with floral tiles inspired by the façades of Belém.",
      clock: "Local time in Belém",
    },
  },
} as const;

export type Language = keyof typeof copy;
