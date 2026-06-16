/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Slide, QuizQuestion } from "../types";

// Path mappings from generated images
export const SLIDE_IMAGES = {
  cover: "/src/assets/images/cyberbullying_cover_1781568874511.jpg",
  laser: "/src/assets/images/laser_target_1781568888356.jpg",
  bubble: "/src/assets/images/filter_bubble_1781568902820.jpg",
  waiter: "/src/assets/images/obsessive_waiter_1781568916549.jpg",
  silenceSpiral: "/src/assets/images/silence_spiral_1781569919910.jpg",
  polarizacaoDivide: "/src/assets/images/polarizacao_divide_1781569964679.jpg",
  saudeMental: "/src/assets/images/saude_mental_1781569975527.jpg",
  cyberLeis: "/src/assets/images/cyber_leis_1781569986561.jpg",
  letramentoDigital: "/src/assets/images/letramento_digital_1781569999760.jpg",
};

export const slidesTeen: Slide[] = [
  {
    id: 1,
    title: "Internet: O Novo Tribunal Virtual",
    subtitle: "Do compartilhamento ao linchamento",
    category: "introducao",
    text: "A web nasceu para conectar a galera e espalhar conhecimento de graça. Só que hoje ela virou um verdadeiro campo de guerra online. O cyberbullying deixou de ser apenas 'brincadeira de mau gosto' e virou uma tática articulada para silenciar ideias e dividir a sociedade.",
    bulletPoints: [
      "No início: a utopia de uma rede livre, cooperativa e democrática.",
      "Hoje: um palco onde o cancelamento é a regra principal do jogo.",
      "Divisão: o ódio virou modelo de negócios e engajamento para as plataformas."
    ],
    imageUrl: SLIDE_IMAGES.cover,
    accentColor: "text-cyan-400",
    accentBg: "bg-cyan-500/10"
  },
  {
    id: 2,
    title: "Bullying vs Cyberbullying",
    subtitle: "Sem refúgio e sem botão de pausa",
    category: "introducao",
    text: "Antigamente, se rolava treta pesada ou humilhação na escola, o desespero acabava quando você cruzava a porta de casa. O seu quarto era o seu refúgio seguro. Agora, com o celular no bolso o tempo inteiro, a agressão te persegue 24/7 direto no chat, feed ou DM. Não dá para fechar a porta e fugir.",
    bulletPoints: [
      "Tempo real: acontece a qualquer momento, inclusive de madrugada, sem dar trégua.",
      "Espaço infinito: a agressão invade a sua mesa de jantar e perturba as suas horas de sono.",
      "Efeito bola de neve: print de fofoca printado espalha num piscar de olhos e viraliza."
    ],
    widgetType: "chat_simulator",
    accentColor: "text-rose-400",
    accentBg: "bg-rose-500/10"
  },
  {
    id: 3,
    title: "Uma Ferramenta de Controle",
    subtitle: "Ataques planejados com propósito",
    category: "introducao",
    text: "O cyberbullying nas redes não é fruto apenas da raiva isolada de um hater frustrado. Ele virou uma ferramenta social pensada de propósito. Robôs e pessoas usam ataques virtuais coordenados com um objetivo político bem claro: quebrar a moral, descredibilizar e calar quem pensa diferente no debate público.",
    bulletPoints: [
      "Uso estratégico: silenciar minorias ou moderados para dominar a discussão pública.",
      "Falsa espontaneidade: ataques parecem orgânicos, mas são planejados em grupos fechados.",
      "Destruição de reputação: expor, ridicularizar e desumanizar a pessoa ao máximo."
    ],
    imageUrl: SLIDE_IMAGES.cover,
    accentColor: "text-amber-400",
    accentBg: "bg-amber-500/10"
  },
  {
    id: 4,
    title: "A Analogia do Alvo Laser",
    subtitle: "Mira travada, disparo coletivo",
    category: "introducao",
    text: "Pensa no cyberbullying de hoje como uma caneta laser vermelha de alta precisão. Grupos virtuais coordenados travam essa mira em uma pessoa específica que disse algo moderado ou diferente. Na sequência, hordas de fakes caem matando na vítima para humilhá-la. Quem assiste a essa treta toma um susto e decide ficar calado para não virar o próximo alvo desse laser.",
    bulletPoints: [
      "O laser: marcação implacável de quem manifestou alguma opinião dissonante.",
      "O linchamento: fakes e militantes amplificam ofensas em massa nas redes.",
      "A lição invisível: o medo gerado afasta as pessoas moderadas de dizer o que pensam."
    ],
    imageUrl: SLIDE_IMAGES.laser,
    widgetType: "laser_sim",
    accentColor: "text-red-500",
    accentBg: "bg-red-500/10"
  },
  {
    id: 5,
    title: "Divididos na Rede: Nós vs Eles",
    subtitle: "A polarização e a quebra da empatia",
    category: "desenvolvimento",
    text: "A polarização extrema racha a sociedade ao meio em dois lados raivosos que não se escutam. No Brasil, essa divisão explodiu a partir de 2013. O debate saudável de ideias sumiu, dando lugar a julgamentos morais agressivos: 'Time do Bem' contra 'Time do Mal'. Se você não apoia o meu lado em 100%, você é automaticamente classificado como o inimigo que merece ser atacado.",
    bulletPoints: [
      "Muro digital: divisão social rígida onde cessa qualquer tentativa de empatia.",
      "Gramática moral: debate vira julgamento moral da dignidade da pessoa e não dos fatos.",
      "Fim do diálogo: neutralidade, ponderação ou dúvida sincera são vistas como traição."
    ],
    imageUrl: SLIDE_IMAGES.polarizacaoDivide,
    accentColor: "text-orange-400",
    accentBg: "bg-orange-500/10"
  },
  {
    id: 6,
    title: "O Garçom Obsessivo",
    subtitle: "Como o algoritmo te vicia e te cega",
    category: "desenvolvimento",
    text: "Imagine que você entra num restaurante e o garçom percebe que você botou um pouquinho de sal na comida. Ele fica louco e passa a entupir de sal tudo o que te serve: a sopa, o refresco, o doce e o café. É assim que agem os algoritmos de redes. Eles só te entregam o que você já concorda e clica para te prender na tela, faturando bilhões com o seu tempo.",
    bulletPoints: [
      "Bolha do prazer fácil: você só consome ideias e visões que confirmam o seu bias.",
      "Lucro com a treta: reações calmas não geram alcance; o ódio gera engajamento que dá dinheiro.",
      "Paranoia coletiva: ilusão de que a sua bolha de opiniões representa o mundo inteiro."
    ],
    imageUrl: SLIDE_IMAGES.waiter,
    widgetType: "waiter_sim",
    accentColor: "text-yellow-400",
    accentBg: "bg-yellow-500/20"
  },
  {
    id: 7,
    title: "O Perigo do Filtro Bolha",
    subtitle: "Câmaras de eco invisíveis",
    category: "desenvolvimento",
    text: "O resultado direto desse algoritmo do garçom obsessivo é o chamado Filtro Bolha. Vivemos trancados em câmaras de eco digitais onde a nossa própria opinião é repetida e reverberada de volta para nós por algoritmos, fingindo que as outras ideias não existem. Quando alguém discorda de nós, vemos a discordância como uma ofensa gravíssima que merece cancelamento completo.",
    bulletPoints: [
      "Visão unilateral: as paredes invisíveis do feed ocultam fatos e vozes contrárias válidas.",
      "Violência de grupo: quando a bolha se choca com o contraditório, ela reage atacando o invasor.",
      "Seccionamento: a incapacidade cognitiva de entender e acolher opiniões plurais legítimas."
    ],
    imageUrl: SLIDE_IMAGES.bubble,
    accentColor: "text-purple-400",
    accentBg: "bg-purple-500/10"
  },
  {
    id: 8,
    title: "A Espiral do Silêncio",
    subtitle: "Como as redes calam a maioria moderada",
    category: "desenvolvimento",
    text: "A clássica teoria da Espiral do Silêncio prova que o maior pavor do ser humano é sofrer isolamento social ou exclusão. Por medo de virar piada ou de ser ignorado, quem tem ideias moderadas ou neutras se cala quando percebe que a minoria radical está gritando agressivamente. Quanto mais os radicais gritam, mais a maioria moderada silencia, criando uma falsa sensação de unanimidade dos extremos.",
    bulletPoints: [
      "Autocensura coletiva: cidadãos comuns excluem posts ou silenciam medos digitais.",
      "A ilusão da maioria absoluta: a minoria barulhenta faz parecer que todo mundo apoia o extremismo.",
      "Inibição social: o debate de bom senso se esvazia, deixando o espaço público para a gritaria."
    ],
    imageUrl: SLIDE_IMAGES.silenceSpiral,
    accentColor: "text-pink-400",
    accentBg: "bg-pink-500/10"
  },
  {
    id: 9,
    title: "O Simulador da Espiral",
    subtitle: "Experimente a pressão social do linchamento",
    category: "desenvolvimento",
    text: "Clique agora e tente manifestar uma opinião moderada ou ponderada no simulador interativo ao lado. Sinta na pele o tsunami de gritos radicais, hashtags fáceis e ofensas moralistas caindo sobre o seu ponto de vista equilibrado. Esse ruído sufoca visualmente e psicologicamente nossa própria voz, fazendo com que nós nos calemos de vez.",
    bulletPoints: [
      "Efeito sufocante: o bom senso some de forma vertiginosa sob o linchamento.",
      "Intimidação real: prints e marcações em massa forçam a autocensura em poucas horas.",
      "Sua vez: interaja na tela ao lado e entenda na prática a teoria social clássica de Noelle-Neumann."
    ],
    widgetType: "silence_sim",
    accentColor: "text-magenta-400",
    accentBg: "bg-magenta-500/10"
  },
  {
    id: 10,
    title: "O Impacto na Saúde Mental",
    subtitle: "Danos ocultos, profundos e permanentes",
    category: "desenvolvimento",
    text: "Embora o cyberbullying não cause lesões físicas na pele, ele rasga e destrói a mente da vítima por dentro. Adolescentes expostos ao ódio virtual enfrentam crises severas de depressão, ataques de pânico irracionais, fobia escolar crônica, automutilação e evasão escolar. E quem apenas consome assistindo passivamente também é ferido, convivendo com a paranoia de ser a próxima vítima.",
    bulletPoints: [
      "Trauma em rede: sentimento contínuo de vulnerabilidade por não haver onde escapar.",
      "Paranoia existencial: o medo silencioso de deslizar virtualmente diante das câmeras digitais.",
      "Erosão do convívio: destruição da autoconfiança de interagir com colegas fora das telas."
    ],
    imageUrl: SLIDE_IMAGES.saudeMental,
    accentColor: "text-red-400",
    accentBg: "bg-red-500/10"
  },
  {
    id: 11,
    title: "Soluções 1: Cyberbullying é Crime!",
    subtitle: "A Lei Federal nº 14.811/2024 contra o ódio online",
    category: "conclusao",
    text: "A internet não é terra de ninguém nem um quintal sem leis! Em 2024, o Brasil tipificou o crime de bullying e cyberbullying de forma expressiva no Código Penal. Intimidação sistemática na internet, grupos de mensagens ou redes de dados acarreta em penalidades graves de 2 a 4 anos de prisão mais multa. O anonimato fático já era.",
    bulletPoints: [
      "Rigor legal: ato de intimidação repetitiva digital agora possui ficha penal.",
      "Sem anonimato: provedores são devedores fáticos da identificação de infratores de ódio.",
      "Proteção civil: punição exemplar desfaz a ilusão de que agressões atrás da tela saem baratas."
    ],
    imageUrl: SLIDE_IMAGES.cyberLeis,
    accentColor: "text-emerald-400",
    accentBg: "bg-emerald-500/10"
  },
  {
    id: 12,
    title: "Soluções 2: Educação e Letramento",
    subtitle: "Mais do que saber mexer, saber pertencer",
    category: "conclusao",
    text: "Saber editar mídias, produzir vídeos curtos no TikTok ou usar filtros modernos não significa letramento real. O jovem necessita urgentemente de 'Letramento Transmídia e Cidadania Digital': o repertório ético de entender as repercussões de suas conversas, a inteligência emocional de acolher as diferenças e a responsabilidade civil ativa.",
    bulletPoints: [
      "Empatia computacional: lembrar ativamente de que por trás de um avatar reside um ser humano.",
      "Massa informacional crítica: desconfiar de postagens provocativas dedicadas a desunir o grupo.",
      "Autoria cívica: assumir postura produtiva criando conteúdos educativos e rompendo o fluxo do ódio."
    ],
    imageUrl: SLIDE_IMAGES.letramentoDigital,
    accentColor: "text-teal-400",
    accentBg: "bg-teal-500/10"
  },
  {
    id: 13,
    title: "Soluções 3: Atitude e Responsabilidade",
    subtitle: "Quebrando os elos do linchamento individualmente",
    category: "conclusao",
    text: "As Big Techs precisam ser responsabilizadas faticamente e mudar códigos lucrativos baseados em ódio! Mas parte expressiva da mudança reside nas suas próprias digitais: recuse-se a curtir linchamentos, não compartilhe fofocas virtuais para zoar o outro, isole os trolls deixando-os no completo vácuo e preste apoio direto por mensagem privada a quem estiver sofrendo assédio.",
    bulletPoints: [
      "Exigência cívica: cobrar políticas justas e ágeis de bloqueio de agressores em redes e jogos.",
      "Ação humana em DM: enviar abraços ou apoio moral sincero ao colega que de repente virou meme.",
      "O poder do vácuo absoluto: as provocações de ódio morrem de fome se ninguém der cliques e likes."
    ],
    imageUrl: SLIDE_IMAGES.cover,
    accentColor: "text-blue-400",
    accentBg: "bg-blue-500/10"
  },
  {
    id: 14,
    title: "Referências e Base Tecnopolítica",
    subtitle: "Artigos científicos, leis e pesquisas de fundamento",
    category: "conclusao",
    text: "A fim de garantir que nenhum militante ou hater afirme que essa discussão crítica é sem amparo ou mera bobagem acadêmica. Todo o nosso deck é estruturado sob o rigor metodológico de respeitados cientistas sociais, psicólogos e juristas contemporâneos.",
    bulletPoints: [
      "Polarização e Gramática Moral (Pinheiro-Machado; Scalco, Sociologia Digital, 2019)",
      "Letramento Transmídia e Relações Digitais (Costa; Silva, Educação e Mídias, 2023)",
      "Revisão e sequelas clínicas do Cyberbullying (Bottino et al., Saúde Pública, 2015)",
      "Criminalização da Intimidação Sistemática em Redes (Lei Federal do Brasil nº 14.811/2024)"
    ],
    widgetType: "sources",
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/20"
  },
  {
    id: 15,
    title: "Questionário Final: Duelo de Conhecimento",
    subtitle: "Hora de testar seus reflexos cívicos e digitais!",
    category: "conclusao",
    text: "Parabéns por navegar por todo o conteúdo! Agora é a hora da verdade: responda às 10 perguntas do quiz ao lado, cobrindo cada um dos principais conceitos e marcos legais que você aprendeu até aqui. Verifique o seu nível de letramento midiático!",
    bulletPoints: [
      "Questões dinâmicas abrangendo as analogias do laser e do garçom.",
      "Cobre os preceitos da Lei Federal nº 14.811/2024 e letramento transmídia.",
      "Ideal para discutir os resultados com os colegas no final da aula."
    ],
    widgetType: "quiz",
    accentColor: "text-amber-400",
    accentBg: "bg-amber-500/10"
  }
];

export const slidesScholarly: Slide[] = [
  {
    id: 1,
    title: "Introdução: O Cyberbullying no Contexto Político",
    subtitle: "A democratização digital e seus desvios",
    category: "introducao",
    text: "A rede mundial de computadores, originalmente desenhada sob a premissa de aproximar comunidades e descentralizar o fluxo de conhecimento, transmudou-se contemporaneamente em um campo de frentes polarizadas. O cyberbullying desempenha o papel de ferramenta de segregação política e censura moral velada, superando a concepção de meras perturbações lúdicas digitais.",
    bulletPoints: [
      "O ideal utópico da internet aberta vs a mercantilização do engajamento polarizador.",
      "Atos sistemáticos de agressão utilizados como métodos políticos para asfixia de opiniões divergentes.",
      "Estrutura narrativa adaptada para a moralização de visões sociopolíticas."
    ],
    imageUrl: SLIDE_IMAGES.cover,
    accentColor: "text-cyan-400",
    accentBg: "bg-cyan-500/10"
  },
  {
    id: 2,
    title: "A Ruptura dos Limites Físicos e Temporais",
    subtitle: "Diferenciações cruciais do bullying analógico",
    category: "introducao",
    text: "Diferente da intimidação escolar física convencional, que se restringia a um espaço geográfico e a horários limitados permitindo refúgio domiciliar à vítima, o cyberbullying penetra na esfera privada ininterruptamente. Potencializado pela portabilidade computacional de smartphones e pela onipresença de mídias de alta interatividade, o agravo opera sem interrupções temporais direto no bolso da vítima.",
    bulletPoints: [
      "Invasão sistemática do domicílio físico e do repouso mental cotidiano.",
      "Ausência de tréguas espaciais; amplificação permanente do sentimento de vulnerabilidade.",
      "Reprodutibilidade digital exponencial do conteúdo nocivo via mídias sociais."
    ],
    widgetType: "chat_simulator",
    accentColor: "text-rose-400",
    accentBg: "bg-rose-500/10"
  },
  {
    id: 3,
    title: "A Instrumentalização Pragmática da Violência",
    subtitle: "Agressões intencionais de controle de opinião",
    category: "introducao",
    text: "Admitir o cyberbullying enquanto ferramenta pressupõe identificar o caráter deliberado das hostilidades virtuais. Semelhante a ferramentas mecânicas, os massacres reputacionais coletivos são intencionalmente modelados para fragilizar, caluniar e invalidar a atuação pública de personalidades e cidadãos que expressam linhas de pensamento moderadas ou divergentes nas ágoras de debate.",
    bulletPoints: [
      "Utilização pragmática para cercear o livre pensamento e ditar regras informais no debate público.",
      "Simulações de fúria popular espontânea geradas por contingentes robóticos orientados.",
      "Destruição cirúrgica de prestígios acadêmicos e pessoais como ato pedagógico intimidatório."
    ],
    imageUrl: SLIDE_IMAGES.cover,
    accentColor: "text-amber-400",
    accentBg: "bg-amber-500/10"
  },
  {
    id: 4,
    title: "O Mecanismo de Coerção: A Analogia do Laser",
    subtitle: "O fenômeno do laser pointer digital",
    category: "introducao",
    text: "Constata-se que o cyberbullying contemporâneo funciona como uma mira laser digital. Organizações digitais radicalizadas apontam esse indício visual luminoso a determinado usuário crítico. Imediatamente, hordas massivas e redes automatizadas de assédio fustigam o alvo visando o aniquilamento moral. Esse espetáculo expiatório induz os observadores à autocensura para salvaguardar sua integridade.",
    bulletPoints: [
      "O Laser Pointer: designação de alvos vulneráveis em mídias sociais.",
      "Massacre moral generalizado: robótica digital simulando protesto de imensas maiorias.",
      "Silenciamento por indução ao temor de revanches virtuais semelhantes."
    ],
    imageUrl: SLIDE_IMAGES.laser,
    widgetType: "laser_sim",
    accentColor: "text-red-500",
    accentBg: "bg-red-500/10"
  },
  {
    id: 5,
    title: "A Polarização e a Gramática Moral no Brasil",
    subtitle: "A divisão societal contemporânea baseada no julgamento",
    category: "desenvolvimento",
    text: "A polarização política extremada rompe a interlocução saudável, dividindo a malha social sob dicotomias irredutíveis. No panorama nacional pós-manifestações de 2013, o contraditório foi suplantado por uma lógica de 'gramática moral'. A argumentação técnica ou socioeconômica retrocedeu em privilégio de juízos absolutos de 'moralidade subjetiva', reduzindo a complexidade do real à polaridade elementar do bem contra o mal.",
    bulletPoints: [
      "Ruptura do pacto comunicativo intergrupos e esvaziamento de consensos possíveis.",
      "Deslegitimação das ponderações técnicas em deferência a narrativas puristas moralizantes.",
      "Incompreensão do ponderado, percebido sob a ótica da tibieza ou dolo político."
    ],
    imageUrl: SLIDE_IMAGES.polarizacaoDivide,
    accentColor: "text-orange-400",
    accentBg: "bg-orange-500/10"
  },
  {
    id: 6,
    title: "O Filtro Bolha e o Algoritmo do Garçom Obsessivo",
    subtitle: "O confinamento cognitivo invisível",
    category: "desenvolvimento",
    text: "A mecânica de sustentação do Filtro Bolha se dá pela arquitetura técnica dos algoritmos que gerenciam a receita publicitária. O usuário é inserido em estufas informacionais isoladas. De forma comparada ao comensal servido por um garçom que satura toda a ementa gastronômica com sal devido ao sutil interesse do cliente, os motores de busca e feeds alimentam exclusivamente pontos de vista confirmadores do repertório pré-existente.",
    bulletPoints: [
      "A lógica mercadológica da permanência exacerbada em plataformas digitais.",
      "Saturação de discursos endógenos e exclusão de contradições críticas fundamentais.",
      "A exploração econômica da animosidade como atrator irresistível de tráfego."
    ],
    imageUrl: SLIDE_IMAGES.waiter,
    widgetType: "waiter_sim",
    accentColor: "text-yellow-400",
    accentBg: "bg-yellow-500/20"
  },
  {
    id: 7,
    title: "A Câmara de Eco das Bolhas Digitais",
    subtitle: "A ilusão do consenso absoluto",
    category: "desenvolvimento",
    text: "Os sistemas criam um isolamento hermético denominado Filtro Bolha. Habitantes dessas Câmaras de Eco creem de boa-fé que suas percepções particulares são universais e inquestionáveis. No milésimo em que um preceito estranho invade tal reduto, ele é automaticamente reputado heresia ou insolência existencial, justificando as instâncias de violência organizada digital contra o emissor exógeno.",
    bulletPoints: [
      "A perda gradual da capacidade de confronto intelectual racional.",
      "Classificação subjetiva de visões dissonantes como agressões deliberadas ao bando.",
      "Mobilização armada virtual sob pretextos de auto-proteção moral e ética."
    ],
    imageUrl: SLIDE_IMAGES.bubble,
    accentColor: "text-purple-400",
    accentBg: "bg-purple-500/10"
  },
  {
    id: 8,
    title: "A Espiral do Silêncio em Ambiente Digital",
    subtitle: "Estudos de Elisabeth Noelle-Neumann revisados",
    category: "desenvolvimento",
    text: "A teoria clássica da Espiral do Silêncio ampara-se no pavor ontológico do indivíduo de vivenciar a rejeição social e o isolamento político. No ambiente coletivo escolar ou acadêmico, vozes intolerantes extremistas que assumem a prevalência comunicativa provocam o retraimento dos indivíduos ponderados. No universo virtual a escala assume dimensões implacáveis, impulsionando a autocensura em larga escala.",
    bulletPoints: [
      "O medo ancestral do degredo social mobilizando a paralisia deliberada da maioria moderada.",
      "Minoria vocal e intolerante que simula uma falsa unanimidade regulatória no ambiente informatizado.",
      "Retração fática do indivíduo provocado pela espetacularização do cancelamento moral."
    ],
    imageUrl: SLIDE_IMAGES.silenceSpiral,
    accentColor: "text-pink-400",
    accentBg: "bg-pink-500/10"
  },
  {
    id: 9,
    title: "O Simulador da Espiral de Silêncio",
    subtitle: "Verificação fática do retraimento e da paralisia social",
    category: "desenvolvimento",
    text: "A fim de chancelar experimentalmente os pressupostos clássicos da sociologia política de Noelle-Neumann, propõe-se a interatividade ao lado. A emissão de teses moderadas e equilibradas desencadeia uma reação coordenada de termos absolutos exacerbados. O massacre informacional restringe o protagonismo das ideias da vítima, induzindo-a faticamente ao mutismo.",
    bulletPoints: [
      "Rápida saturação do ambiente de debate por manifestações radicais e fakes organizados.",
      "Mecanismo demonstrador das forças repressivas invisíveis que incitam a autocensura do cidadão.",
      "Ruptura da pluralidade democrática pela representação excessiva de extremos vocais agressivos."
    ],
    widgetType: "silence_sim",
    accentColor: "text-magenta-400",
    accentBg: "bg-magenta-500/10"
  },
  {
    id: 10,
    title: "Impactos Psicológicos do Assédio Sistêmico",
    subtitle: "Danos clínicos agudos e somatização do estresse",
    category: "desenvolvimento",
    text: "O cyberbullying gera efeitos deletérios crônicos sobre a higidez mental dos adolescentes envolvidos. Vítimas diretas expressam clinicamente transtornos de ansiedade generalizada, quadros depressivos profundos rebeldes a intervenções breves, fobia escolar e risco elevado de comportamento autodestrutivo. Espectadores secundários também são vitimados devido a sentimentos de impotência existencial perante a maldade inibida.",
    bulletPoints: [
      "Patologização do cotidiano virtual de crianças e adolescentes assediados.",
      "Cicatrizes psicossomáticas profundas com perturbações do sono e convívio social.",
      "Deterioração do clima comunitário e aceitação tácita da agressividade como norma de coexistência."
    ],
    imageUrl: SLIDE_IMAGES.saudeMental,
    accentColor: "text-red-400",
    accentBg: "bg-red-500/10"
  },
  {
    id: 11,
    title: "Criminalização Jurídica: A Lei nº 14.811/2024",
    subtitle: "Mudanças no Código Penal brasileiro",
    category: "conclusao",
    text: "A salvaguarda democrática exige atuação regulatória rigorosa. A promulgação da Lei Federal Brasileira n.º 14.811 de 2024 alterou o Código Penal, tipificando as agressões reiteradas de bullying e cyberbullying no espectro criminal. O ato de bullying cibernético por canais eletrônicos prevê reclusão de 2 a 4 anos cumulada de sanções pecuniárias cíveis. O anonimato fático restou mitigado de vez.",
    bulletPoints: [
      "Introdução do crime de intimidação sistemática digital no ordenamento de leis.",
      "Mitigação do falso status de inalcançabilidade das condutas criminosas de ódio no ecossistema de dados.",
      "Responsabilização criminal efetiva e punibilidade aos praticantes de assédio."
    ],
    imageUrl: SLIDE_IMAGES.cyberLeis,
    accentColor: "text-emerald-400",
    accentBg: "bg-emerald-500/10"
  },
  {
    id: 12,
    title: "Letramento Transmídia e Cidadania Digital",
    subtitle: "Capacitação ética além da alfabetização mecânica",
    category: "conclusao",
    text: "Faz-se imperativo ir além da mera instrução utilitária digital de aparelhos, redes sociais e edição formal. Demanda-se a implantação acadêmica do Letramento Transmídia, que ensine ao alunado empatia cívica eletrônica, o tratamento de informações perante canais informacionais desonestos e a distinção cirúrgica entre o jus de opinar e a difusão nociva de intolerâncias dogmáticas criminosas.",
    bulletPoints: [
      "Pedagogia ética focada em inteligência informacional contemporânea.",
      "Cultivo do civismo eletrônico e responsabilidade no tráfego de dados compartilhados.",
      "Ruptura de posturas meramente passivas ou mecânicas de manobra e consumo midiático."
    ],
    imageUrl: SLIDE_IMAGES.letramentoDigital,
    accentColor: "text-teal-400",
    accentBg: "bg-teal-500/10"
  },
  {
    id: 13,
    title: "Mudar Algoritmos e Assumir Postura Combativa",
    subtitle: "Uma coalizão entre o público e as Big Techs",
    category: "conclusao",
    text: "Conclui-se que soluções estandartes e discursos fáceis são inócuos sem regulação severa sobre a lucratividade do engajamento frentista das Big Techs. Coletivamente urge exigir feeds equitativos focados em concórdia civilizatória. Individualmente, é urgente repudiar linchamentos morais de haters, não alimentar controvérsias estéreis de trolls e conceder acolhimento direto e privado a cidadãos desamparados.",
    bulletPoints: [
      "Responsabilização de provedores por modelos de capitalização em canais radicalizados.",
      "Recusa cívica individual ao compartilhamento de violências reputacionais em feeds.",
      "Ação humana direta de solidariedade para amortecer sequelas psicossociais nas vítimas do ódio."
    ],
    imageUrl: SLIDE_IMAGES.cover,
    accentColor: "text-blue-400",
    accentBg: "bg-blue-500/10"
  },
  {
    id: 14,
    title: "Referências Históricas e Acadêmicas",
    subtitle: "A fundamentação científica e conceitual das pesquisas",
    category: "conclusao",
    text: "A fim de chancelar as discussões apresentadas faticamente neste trabalho, indexamos as investigações científicas, as doutrinas metodológicas sociológicas clássicas e a legislação positiva de amparo.",
    bulletPoints: [
      "Polarização e Gramática Moral (Pinheiro-Machado; Scalco, 2019)",
      "Letramento Midiático e Riscos (Costa; Silva, 2023)",
      "Revisão sobre Estudo de Saúde Mental (Bottino et al., 2015)",
      "Criminalização do Bullying e Cyberbullying (Lei Federal nº 14.811/2024)"
    ],
    widgetType: "sources",
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/20"
  },
  {
    id: 15,
    title: "Teste Epistemológico: Quiz de Letramento",
    subtitle: "Consolidação das hipóteses empíricas do trabalho",
    category: "conclusao",
    text: "Concluída a recepção teórica e sociológica, propõe-se a aplicação do instrumento quiz de avaliação cognitiva ao lado. São 10 questões desenhadas especificamente para aferir o nível de retenção acadêmica das frentes legais, mecânicas algorítmicas e teorias de Noelle-Neumann.",
    bulletPoints: [
      "Avaliação empírica do grau de letramento transmídia dos participantes.",
      "Consolidação de conceitos doutrinários de polarização e gramática moral.",
      "Análise das sanções previstas no ordenamento da Lei de n.º 14.811/24."
    ],
    widgetType: "quiz",
    accentColor: "text-amber-400",
    accentBg: "bg-amber-500/10"
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual é a diferença crucial de espaço/tempo entre o bullying tradicional e o cyberbullying?",
    options: [
      "O cyberbullying só acontece durante o horário letivo escolar, acabando após o fechamento dos portões.",
      "O bullying tradicional exige o uso de celulares, enquanto o cyberbullying ocorre apenas face a face.",
      "O cyberbullying remove as tréguas de tempo e refúgio físico, perseguindo a vítima 24 horas por dia em sua privacidade celular.",
      "O cyberbullying só atinge computadores desktop, não invadindo aparelhos móveis pessoais."
    ],
    correctIndex: 2,
    explanation: "Excelente! No bullying clássico, a residência era o local seguro para o aluno recuperar-se. No cyberbullying, os smartphones que carregamos no bolso agem como canalizador perpétuo de perturbação diária."
  },
  {
    id: 2,
    question: "Do ponto de vista estratégico das mídias digitais, o cyberbullying planejado é conceituado como:",
    options: [
      "Uma manifestação esporádica e inocente de humor estudantil sem propósitos sociológicos.",
      "Uma ferramenta intencional controlada para descredibilizar ideias e calar pessoas divergentes no debate público.",
      "Um algoritmo das Big Techs para gerar sorteios financeiros e doações para fakes.",
      "Um crime leve que não possui nenhuma tipificação real na legislação penal nacional."
    ],
    correctIndex: 1,
    explanation: "Correto! O assédio coordenado age de forma cirúrgica para quebrar a moral, intimidar e ditar quais falas são moralmente admissíveis na arena digital de interlocução pública."
  },
  {
    id: 3,
    question: "Na analogia da caneta laser vermelha do cyberbullying, qual é o efeito pedagógico silenciador sobre as testemunhas?",
    options: [
      "As testemunhas também tomam tiros e saem feridas nos olhos fisicamente.",
      "Pessoas que assistem à violência tomam um susto e calam-se voluntariamente para evitar virar a próxima vítima.",
      "As testemunhas iniciam fakes de apoio mútuo para dar likes adicionais à vítima.",
      "Elas compram apontadores laser para usar em salas de conferência."
    ],
    correctIndex: 1,
    explanation: "Perfeito! A violência espetacularizada com miras marcantes cria o temor reflexo nas testemunhas moderadas, que recuam do diálogo produtivo e preferem adotar a autocensura preventiva."
  },
  {
    id: 4,
    question: "Como a 'Gramática Moral' afeta o diálogo e fomenta polarização excessiva nas discussões?",
    options: [
      "Ela ensina regras gramaticais de português clássico e crases corretas.",
      "Ela substitui discussões técnicas plurais por julgamentos emocionais absolutos e agressivos de 'Nós (Bem) contra Eles (Mal)'.",
      "Ela obriga o uso de inteligências artificiais para escrever os feeds neutros automaticamente.",
      "Ela restringe o debate público exclusivamente a deputados e senadores da república brasileira."
    ],
    correctIndex: 1,
    explanation: "Correto! Quando o debate político ganha gramática purista de julgamento pessoal moroso, qualquer divergência de análise técnica vira heresia intolerável, aniquilando a moderação."
  },
  {
    id: 5,
    question: "Segundo a analogia do 'Garçom Obsessivo', o que os algoritmos de feeds de redes sociais buscam extrair de nós?",
    options: [
      "Eles buscam reduzir o tempero da nossa refeição e promover alimentação vegetariana farta.",
      "Eles monitoram sutilezas de curtidas e prendem nossa atenção entregando apenas o que já gostamos, faturando com o tempo de tela.",
      "Eles limpam fakes e dejetos industriais dos servidores físicos na nuvem.",
      "Eles selecionam conteúdos pedagógicos exigidos pelo MEC sem fins comerciais."
    ],
    correctIndex: 1,
    explanation: "Exatamente! O garçom percebe que você usou sal e passa a saturar todos os pratos com o ingrediente. Os algoritmos descobrem seus preceitos fáceis e fecham sua visão digital para rentabilizar cliques."
  },
  {
    id: 6,
    question: "Qual o risco principal das denominadas Câmaras de Eco geradas pelo Filtro Bolha?",
    options: [
      "Deixarem o som do fone de ouvido deitado muito baixo e distorcido.",
      "Criar a falsa ilusão de que todas as pessoas compartilham da nossa visão de mundo, tornando o contraditório motivo de agressividade.",
      "Diminuir a velocidade de downloads de arquivos pesados de imagens da nuvem.",
      "Forçar as pessoas a comprar aparelhos fakes para duplicar as contas no Twitter."
    ],
    correctIndex: 1,
    explanation: "Isso aí! O isolamento nas paredes do Filtro Bolha faz com que o contato repentino com um argumento alternativo legítimo gere raiva profunda, pois desfaz o falso consenso absoluto."
  },
  {
    id: 7,
    question: "Qual é o pavor ontológico fundamental do ser humano que move a teoria clássica de Elisabeth Noelle-Neumann?",
    options: [
      "O medo ancestral de ser abduzido por extraterrestres em redes escuras.",
      "O medo contínuo de sofrer isolamento social, rejeição pública ou exclusão do coletivo.",
      "A fobia severa de barulhos altos em servidores físicos.",
      "O espanto fático de perder as senhas do email pessoal do letramento cívico."
    ],
    correctIndex: 1,
    explanation: "Exatamente! O pavor de ser proscrito ou excluído do grupo move as engrenagens da Espiral do Silêncio. Silenciamos opiniões de bom senso para evitar sermos repelidos pela minoria barulhenta."
  },
  {
    id: 8,
    question: "Sobre a integridade humana nas redes, quais são os efeitos clínicos reais gerados pelo cyberbullying no jovem?",
    options: [
      "Traumas leves de fadiga temporária e risadas passageiras diante das notificações.",
      "Danos graves como crises depressivas, síndrome do pânico generalizada, automutilação direta e fobia escolar recorrente.",
      "Aumento da produtividade letiva graças ao tempo extra no quarto fechado.",
      "Melhora fática dos reflexos manuais e cognitivos devido a jogos online."
    ],
    correctIndex: 1,
    explanation: "Correto! Cyberbullying não mata vírus, mas aniquila o ego e a estabilidade psicológica com cicatrizes mentais permanentes que impõem tratamentos prolongados e acompanhamentos familiares."
  },
  {
    id: 9,
    question: "O que preceitua a nova Lei Federal de n.º 14.811 outorgada no Brasil em 2024?",
    options: [
      "Ela incentiva mídias sociais a pagar salários para quem escreve muitos tweets educacionais.",
      "Ela criminaliza o bullying e prevê punição severa de reclusão de 2 a 4 anos para cyberbullying praticado em redes morais.",
      "Ela baniu o uso de internet para menores em horários posteriores às 22h.",
      "Ela cancela multas para crimes de difamação se o agressor pedir desculpas públicas."
    ],
    correctIndex: 1,
    explanation: "Excelente! A nova tipicidade pune categoricamente a intimidação sistemática telemática digital promovendo punibilidade efetiva e mitigando a falsa certeza de impunidade digital."
  },
  {
    id: 10,
    question: "Qual é a melhor definição prática para o conceito de 'Letramento Transmídia e Cidadania Digital'?",
    options: [
      "Saber digitar mensagens rápidos com precisão e programar códigos em Python aos dez anos.",
      "Dominar o repertório de dancinhas, filtros e edições para alcançar milhões de cliques de monetização.",
      "A capacidade ética e crítica de entender as consequências do que posta, interagir com empatia e produzir conteúdos responsáveis.",
      "Instalar múltiplos firewalls e antivírus fakes para evitar que o PC pife na treta."
    ],
    correctIndex: 2,
    explanation: "Brilhante! O letramento transmídia supera o aspecto estritamente mecânico de telas: é uma capacitação de discernimento, empatia ativa com vizinhos de rede e construção de narrativas civilizatórias saudáveis."
  }
];
