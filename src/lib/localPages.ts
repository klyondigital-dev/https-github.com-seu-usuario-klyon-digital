// Páginas locais (SEO + GEO) para Montes Claros e Norte de Minas.
// Cada página mira uma busca: "marketing digital montes claros", "criação de sites montes claros" etc.

export type LocalPage = {
  slug: string;
  keyword: string; // termo principal
  serviceType: string;
  title: string; // <title>
  description: string; // meta description
  eyebrow: string;
  h1: [string, string]; // [parte branca, parte em degradê]
  intro: string;
  bullets: { title: string; desc: string }[];
  steps: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
  whatsMsg: string;
};

export const SITE = "https://klyondigital.com.br";
export const WHATS = "5538991568703";

export const CIDADES = [
  "Montes Claros",
  "Janaúba",
  "Bocaiuva",
  "Pirapora",
  "Januária",
  "Salinas",
  "Brasília de Minas",
  "Francisco Sá",
  "São Francisco",
  "Coração de Jesus",
  "Taiobeiras",
  "Várzea da Palma",
];

export const LOCAL_PAGES: LocalPage[] = [
  {
    slug: "marketing-digital-montes-claros",
    keyword: "Agência de marketing digital em Montes Claros",
    serviceType: "Marketing digital",
    title: "Agência de Marketing Digital em Montes Claros (MG) | Klyon Digital",
    description:
      "Agência de marketing digital em Montes Claros: tráfego pago, sites, Google Meu Negócio, redes sociais e automação de WhatsApp para empresas do Norte de Minas. Diagnóstico gratuito.",
    eyebrow: "Montes Claros · Norte de Minas",
    h1: ["Agência de marketing digital", "em Montes Claros"],
    intro:
      "A Klyon Digital é uma agência de marketing digital de Montes Claros (MG). Ajudamos empresas locais a serem encontradas no Google, atraírem clientes pelo Instagram e transformarem mensagens no WhatsApp em vendas, com estratégia, anúncios, site e automação trabalhando juntos.",
    bullets: [
      { title: "Tráfego pago", desc: "Campanhas no Meta Ads (Instagram e Facebook) e Google Ads com foco em contatos e vendas, não só em curtidas." },
      { title: "Sites e landing pages", desc: "Páginas rápidas, bonitas e pensadas para converter visitante em cliente, prontas para o Google." },
      { title: "Google Meu Negócio", desc: "Perfil otimizado para aparecer no mapa quando alguém da região pesquisa pelo seu serviço." },
      { title: "Redes sociais", desc: "Posicionamento, artes e vídeos para o Instagram da sua empresa passar confiança." },
      { title: "Automação e CRM", desc: "Atendimento no WhatsApp organizado, com respostas rápidas e nenhum contato esquecido." },
      { title: "Avaliações no Google", desc: "Estratégia e plaquinhas NFC para aumentar as avaliações cinco estrelas do seu negócio." },
    ],
    steps: [
      { title: "Diagnóstico gratuito", desc: "Analisamos seu Google, Instagram, site e anúncios e mostramos onde você está perdendo clientes." },
      { title: "Plano sob medida", desc: "Montamos a estratégia de acordo com o seu segmento, cidade e orçamento." },
      { title: "Execução", desc: "Colocamos campanhas, site e perfil no ar e acompanhamos de perto." },
      { title: "Relatório e ajustes", desc: "Você vê os números com clareza e a gente melhora o que dá mais resultado." },
    ],
    faq: [
      { q: "A Klyon Digital é de Montes Claros?", a: "Sim. A Klyon Digital é uma agência de marketing digital de Montes Claros (MG) e atende empresas de Montes Claros, do Norte de Minas e também de outras cidades de forma online." },
      { q: "Quais serviços de marketing digital vocês oferecem?", a: "Gestão de tráfego pago (Meta Ads e Google Ads), criação de sites e landing pages, otimização do Google Meu Negócio, gestão de redes sociais, design, vídeos e automação de atendimento no WhatsApp." },
      { q: "Quanto custa contratar uma agência de marketing digital em Montes Claros?", a: "Depende dos serviços e do tamanho do negócio. Por isso começamos com um diagnóstico gratuito e montamos uma proposta de acordo com o seu objetivo e orçamento." },
      { q: "Vocês atendem pequenas empresas e negócios locais?", a: "Sim. Grande parte dos nossos clientes são negócios locais, como clínicas, lojas, restaurantes e prestadores de serviço, que querem ser encontrados por quem está perto." },
      { q: "Como falo com a Klyon Digital?", a: "Pelo WhatsApp (38) 99156-8703, pelo Instagram @klyondigital ou pelo formulário de diagnóstico gratuito no site." },
    ],
    whatsMsg: "Olá! Vi o site da Klyon e quero um diagnóstico de marketing digital para minha empresa.",
  },
  {
    slug: "criacao-de-sites-montes-claros",
    keyword: "Criação de sites em Montes Claros",
    serviceType: "Criação de sites",
    title: "Criação de Sites em Montes Claros (MG) | Sites Profissionais | Klyon Digital",
    description:
      "Criação de sites profissionais e landing pages em Montes Claros (MG). Sites rápidos, responsivos, otimizados para o Google e com botão de WhatsApp. Peça seu orçamento.",
    eyebrow: "Sites profissionais · Montes Claros (MG)",
    h1: ["Criação de sites", "em Montes Claros"],
    intro:
      "Criamos sites profissionais e landing pages para empresas de Montes Claros e região. Cada site é feito para carregar rápido no celular, aparecer no Google e levar o visitante direto para o seu WhatsApp.",
    bullets: [
      { title: "Site institucional", desc: "Apresente sua empresa, serviços, equipe e localização com uma cara profissional." },
      { title: "Landing page", desc: "Página de uma oferta só, feita para campanhas de anúncios e captação de contatos." },
      { title: "Otimizado para o Google", desc: "Estrutura de SEO, velocidade e dados da empresa para ser encontrado em buscas locais." },
      { title: "Feito para celular", desc: "Layout responsivo: a maioria dos seus clientes vai abrir o site pelo celular." },
      { title: "Botão de WhatsApp", desc: "Contato a um toque de distância, com mensagem pronta para facilitar o primeiro passo." },
      { title: "Integração com anúncios", desc: "Pixel da Meta e Google Analytics instalados para medir de onde vêm os clientes." },
    ],
    steps: [
      { title: "Conversa inicial", desc: "Entendemos seu negócio, seu público e o que o site precisa resolver." },
      { title: "Layout e textos", desc: "Desenhamos as páginas com a sua identidade visual e textos que vendem." },
      { title: "Desenvolvimento", desc: "Construímos o site rápido, seguro e otimizado para o Google." },
      { title: "Publicação", desc: "Colocamos no ar no seu domínio e ligamos ao seu Google Meu Negócio." },
    ],
    faq: [
      { q: "Quanto custa criar um site em Montes Claros?", a: "O valor depende do tipo de site (landing page, institucional ou com mais páginas) e das funcionalidades. Fazemos um orçamento gratuito depois de entender o que você precisa." },
      { q: "Quanto tempo leva para o site ficar pronto?", a: "Uma landing page costuma ficar pronta em poucos dias. Sites institucionais com mais páginas levam um pouco mais, de acordo com o conteúdo." },
      { q: "O site vai aparecer no Google?", a: "Sim. Entregamos o site com a estrutura de SEO, velocidade e dados da empresa que o Google precisa, e ainda conectamos ao seu Google Meu Negócio." },
      { q: "Vocês fazem site para quem é de fora de Montes Claros?", a: "Sim. Atendemos todo o Norte de Minas e também empresas de outras cidades de forma 100% online." },
      { q: "Consigo receber os contatos do site no WhatsApp?", a: "Sim. Todos os sites saem com botão de WhatsApp e mensagem pronta, para o cliente falar com você em um toque." },
    ],
    whatsMsg: "Olá! Quero um orçamento de criação de site para minha empresa.",
  },
  {
    slug: "trafego-pago-montes-claros",
    keyword: "Gestão de tráfego pago em Montes Claros",
    serviceType: "Gestão de tráfego pago",
    title: "Gestor de Tráfego Pago em Montes Claros (MG) | Meta Ads e Google Ads | Klyon Digital",
    description:
      "Gestão de tráfego pago em Montes Claros: anúncios no Instagram, Facebook e Google para gerar contatos e vendas para negócios locais. Diagnóstico gratuito das suas campanhas.",
    eyebrow: "Meta Ads · Google Ads · Montes Claros",
    h1: ["Gestão de tráfego pago", "em Montes Claros"],
    intro:
      "Anunciar não é só impulsionar post. A Klyon Digital cria e gerencia campanhas no Instagram, Facebook e Google para empresas de Montes Claros que querem mais contatos no WhatsApp e mais vendas, com cada real investido acompanhado de perto.",
    bullets: [
      { title: "Meta Ads", desc: "Campanhas no Instagram e Facebook segmentadas para quem está na sua região e tem o perfil do seu cliente." },
      { title: "Google Ads", desc: "Apareça no topo quando alguém pesquisa pelo seu serviço em Montes Claros." },
      { title: "Criativos que convertem", desc: "Artes e vídeos pensados para o anúncio parar a rolagem e gerar contato." },
      { title: "Remarketing", desc: "Volte a falar com quem visitou seu site ou perfil e ainda não comprou." },
      { title: "Rastreamento", desc: "Pixel, conversões e WhatsApp medidos para saber quanto custa cada cliente." },
      { title: "Relatórios claros", desc: "Você entende o que está funcionando sem precisar ser especialista." },
    ],
    steps: [
      { title: "Diagnóstico", desc: "Avaliamos suas campanhas atuais (ou o ponto de partida) e o seu funil de atendimento." },
      { title: "Estrutura", desc: "Definimos público, orçamento, ofertas e criativos para cada objetivo." },
      { title: "Campanhas no ar", desc: "Publicamos e otimizamos as campanhas acompanhando os resultados." },
      { title: "Escala", desc: "Aumentamos o investimento no que traz cliente e cortamos o que não traz." },
    ],
    faq: [
      { q: "Qual a diferença entre impulsionar e fazer tráfego pago?", a: "Impulsionar é um atalho limitado do Instagram. No tráfego pago usamos o Gerenciador de Anúncios, com públicos, objetivos e rastreamento, o que costuma trazer contatos mais qualificados." },
      { q: "Quanto preciso investir em anúncios?", a: "Dá para começar com valores diários baixos e aumentar conforme os resultados. No diagnóstico indicamos um orçamento realista para o seu segmento e cidade." },
      { q: "Em quanto tempo vejo resultado?", a: "As campanhas começam a gerar dados nos primeiros dias. A otimização para baixar o custo por cliente acontece nas semanas seguintes." },
      { q: "Vocês anunciam no Google também?", a: "Sim. Trabalhamos com Google Ads (pesquisa e mapa) e Meta Ads (Instagram e Facebook), de acordo com onde está o seu cliente." },
    ],
    whatsMsg: "Olá! Quero um diagnóstico das minhas campanhas de tráfego pago.",
  },
  {
    slug: "google-meu-negocio-montes-claros",
    keyword: "Otimização de Google Meu Negócio em Montes Claros",
    serviceType: "Otimização de Perfil da Empresa no Google (Google Meu Negócio)",
    title: "Google Meu Negócio em Montes Claros | Apareça no Mapa | Klyon Digital",
    description:
      "Otimização do Google Meu Negócio (Perfil da Empresa) em Montes Claros: apareça no mapa do Google, ganhe mais avaliações e receba mais ligações e mensagens de clientes da região.",
    eyebrow: "SEO local · Montes Claros (MG)",
    h1: ["Google Meu Negócio", "em Montes Claros"],
    intro:
      "Quando alguém de Montes Claros pesquisa \"perto de mim\", o Google mostra primeiro o mapa com três empresas. A Klyon Digital otimiza o seu Perfil da Empresa no Google para você estar entre elas, com informações completas, fotos, postagens e avaliações.",
    bullets: [
      { title: "Perfil completo", desc: "Categorias, serviços, horários, área de atendimento e descrição com as palavras que o cliente pesquisa." },
      { title: "Fotos e postagens", desc: "Conteúdo frequente para mostrar ao Google que sua empresa está ativa." },
      { title: "Mais avaliações", desc: "Estratégia e plaquinhas NFC para o cliente avaliar em segundos, direto do celular." },
      { title: "Respostas às avaliações", desc: "Respostas profissionais que passam confiança e ajudam no posicionamento." },
      { title: "Site conectado", desc: "Site e perfil falando a mesma língua para fortalecer o SEO local." },
      { title: "Acompanhamento", desc: "Relatório de visualizações, ligações, rotas e mensagens vindas do Google." },
    ],
    steps: [
      { title: "Auditoria", desc: "Comparamos seu perfil com os concorrentes que aparecem no mapa." },
      { title: "Otimização", desc: "Ajustamos categorias, textos, serviços, fotos e área de atendimento." },
      { title: "Avaliações", desc: "Implantamos a estratégia de avaliações com plaquinhas NFC e mensagens prontas." },
      { title: "Rotina", desc: "Postagens e respostas frequentes para manter o perfil forte." },
    ],
    faq: [
      { q: "O que é o Google Meu Negócio?", a: "É o Perfil da Empresa no Google: a ficha que aparece no Google Maps e na pesquisa com endereço, telefone, horários, fotos e avaliações." },
      { q: "Como aparecer no mapa do Google em Montes Claros?", a: "O Google considera relevância (perfil completo e com as palavras certas), distância e destaque (avaliações, fotos, atividade e site). Trabalhamos esses três pontos." },
      { q: "O que são as plaquinhas NFC de avaliação?", a: "São plaquinhas que o cliente aproxima do celular e já abre a tela de avaliação da sua empresa no Google. Isso aumenta muito o número de avaliações." },
      { q: "Preciso ter endereço físico para aparecer?", a: "Não necessariamente. Empresas que atendem na casa do cliente ou online podem configurar uma área de atendimento sem mostrar o endereço." },
    ],
    whatsMsg: "Olá! Quero otimizar o Google Meu Negócio da minha empresa.",
  },
  {
    slug: "agencia-de-seo-montes-claros",
    keyword: "Agência de SEO em Montes Claros",
    serviceType: "Otimização para mecanismos de busca (SEO)",
    title: "Agência de SEO em Montes Claros (MG) | Apareça no Google | Klyon Digital",
    description:
      "SEO em Montes Claros: otimização de sites para aparecer na primeira página do Google, SEO local, conteúdo e auditoria técnica. Receba clientes que já estão procurando o seu serviço.",
    eyebrow: "SEO · Primeira página do Google",
    h1: ["Agência de SEO", "em Montes Claros"],
    intro:
      "SEO é o trabalho de fazer o seu site aparecer nos primeiros resultados do Google sem pagar por clique. A Klyon Digital cuida da parte técnica, do conteúdo e do SEO local para que a sua empresa seja encontrada por quem já está pesquisando o que você vende em Montes Claros e no Norte de Minas.",
    bullets: [
      { title: "Auditoria técnica", desc: "Velocidade, versão para celular, indexação, sitemap, títulos e erros que impedem o Google de mostrar o seu site." },
      { title: "Pesquisa de palavras-chave", desc: "Descobrimos exatamente como o seu cliente pesquisa, com foco em buscas com intenção de compra." },
      { title: "Conteúdo que ranqueia", desc: "Páginas de serviço e artigos de blog que respondem às dúvidas do cliente e atraem visitas todos os meses." },
      { title: "SEO local", desc: "Site e Google Meu Negócio alinhados para aparecer no mapa e nas buscas com o nome da cidade." },
      { title: "Dados estruturados", desc: "Marcação Schema.org para o Google entender sua empresa, serviços, avaliações e perguntas frequentes." },
      { title: "Relatório mensal", desc: "Posições no Google, cliques, visitas e contatos gerados, acompanhados pelo Search Console." },
    ],
    steps: [
      { title: "Diagnóstico de SEO", desc: "Analisamos seu site, seus concorrentes no Google e as buscas que mais trazem clientes no seu segmento." },
      { title: "Correções técnicas", desc: "Resolvemos o que trava o ranqueamento: velocidade, estrutura, indexação e versão mobile." },
      { title: "Conteúdo e páginas", desc: "Criamos e otimizamos páginas para cada serviço e cidade que você atende." },
      { title: "Autoridade e acompanhamento", desc: "Construímos menções e links de qualidade e ajustamos a estratégia mês a mês." },
    ],
    faq: [
      { q: "Quanto tempo o SEO leva para dar resultado?", a: "Em buscas locais com pouca concorrência, as primeiras melhoras costumam aparecer entre 1 e 3 meses. Termos mais disputados levam de 4 a 12 meses. SEO é um investimento de médio prazo, mas o tráfego que ele gera continua chegando sem custo por clique." },
      { q: "Vocês garantem a primeira posição no Google?", a: "Ninguém pode garantir posição no Google, porque o algoritmo é do Google. O que garantimos é fazer o trabalho certo: técnica, conteúdo e autoridade, com relatórios mostrando a evolução das posições." },
      { q: "Qual a diferença entre SEO e Google Ads?", a: "No Google Ads você paga por clique e aparece na hora, enquanto o anúncio estiver ativo. No SEO você aparece nos resultados orgânicos e não paga por clique, mas leva mais tempo. As duas estratégias funcionam muito bem juntas." },
      { q: "Meu site é antigo, precisa fazer outro para ter SEO?", a: "Nem sempre. Primeiro fazemos uma auditoria. Se a plataforma permitir as correções necessárias, otimizamos o site atual. Se ele for muito lento ou limitado, recomendamos um site novo já construído para o Google." },
      { q: "SEO funciona para empresa pequena?", a: "Sim, e principalmente para negócios locais. Quem pesquisa \"dentista em Montes Claros\" ou \"advogado em Montes Claros\" já quer contratar, e com SEO local uma empresa pequena consegue aparecer na frente de empresas maiores." },
    ],
    whatsMsg: "Olá! Quero saber como colocar o site da minha empresa na primeira página do Google.",
  },
  {
    slug: "gestao-de-redes-sociais-montes-claros",
    keyword: "Gestão de redes sociais em Montes Claros",
    serviceType: "Gestão de redes sociais (Social Media)",
    title: "Gestão de Redes Sociais em Montes Claros (MG) | Social Media | Klyon Digital",
    description:
      "Social media em Montes Claros: gestão de Instagram, criação de posts, Reels e stories com estratégia para sua empresa passar confiança e gerar clientes. Fale com a Klyon Digital.",
    eyebrow: "Instagram · Reels · Social Media",
    h1: ["Gestão de redes sociais", "em Montes Claros"],
    intro:
      "Antes de chamar no WhatsApp, o cliente olha o seu Instagram. A Klyon Digital planeja, cria e publica o conteúdo da sua empresa com posicionamento, design profissional e vídeos que geram confiança e transformam seguidores em clientes.",
    bullets: [
      { title: "Planejamento mensal", desc: "Calendário de conteúdo com temas, formatos e datas pensados para o seu público." },
      { title: "Design profissional", desc: "Posts e carrosséis com identidade visual forte, que deixam o perfil com cara de empresa séria." },
      { title: "Reels e vídeos", desc: "Roteiros e edição de vídeos curtos para alcançar novas pessoas e mostrar autoridade." },
      { title: "Bio e destaques", desc: "Perfil otimizado para quem chega entender em segundos o que você faz e como contratar." },
      { title: "Conteúdo que vende", desc: "Equilíbrio entre conteúdo educativo, prova social e ofertas com chamada para o WhatsApp." },
      { title: "Integração com anúncios", desc: "Os melhores conteúdos viram anúncios para alcançar clientes da sua região." },
    ],
    steps: [
      { title: "Imersão na marca", desc: "Entendemos seu negócio, público, diferenciais e o tom de voz da sua empresa." },
      { title: "Estratégia", desc: "Definimos linhas de conteúdo, formatos e frequência de postagem." },
      { title: "Produção", desc: "Criamos artes, legendas e roteiros e enviamos para sua aprovação." },
      { title: "Publicação e análise", desc: "Publicamos, acompanhamos os números e reforçamos o que mais traz resultado." },
    ],
    faq: [
      { q: "Quantos posts por semana vocês fazem?", a: "Depende do plano. O mais comum é de 3 a 5 publicações por semana entre posts, carrosséis e Reels, além de stories. Definimos a frequência ideal no diagnóstico." },
      { q: "Preciso aparecer nos vídeos?", a: "Não é obrigatório, mas vídeos com rosto costumam gerar mais confiança. Quando o cliente não quer gravar, usamos roteiros com narração, bastidores, depoimentos e conteúdo animado." },
      { q: "Social media traz cliente ou só seguidor?", a: "Com estratégia traz cliente. O perfil bem posicionado aumenta a conversão dos anúncios e das indicações, porque quem chega até você encontra prova social e entende o seu valor." },
      { q: "Vocês respondem as mensagens e comentários?", a: "Podemos incluir a gestão da comunidade e também automatizar respostas no WhatsApp e no Direct para nenhum contato ficar sem resposta." },
    ],
    whatsMsg: "Olá! Quero um orçamento de gestão de redes sociais para minha empresa.",
  },
  {
    slug: "automacao-de-whatsapp-montes-claros",
    keyword: "Automação de WhatsApp e CRM em Montes Claros",
    serviceType: "Automação de atendimento no WhatsApp e CRM",
    title: "Automação de WhatsApp e CRM em Montes Claros (MG) | Klyon Digital",
    description:
      "Automação de atendimento no WhatsApp com CRM para empresas de Montes Claros: respostas automáticas, qualificação de leads, follow-up e funil de vendas organizado. Nenhum cliente esquecido.",
    eyebrow: "WhatsApp · CRM · Atendimento 24h",
    h1: ["Automação de WhatsApp", "e CRM em Montes Claros"],
    intro:
      "Lead que espera resposta esfria. A Klyon Digital implanta automações de atendimento no WhatsApp integradas a um CRM, para a sua empresa responder na hora, qualificar o contato e acompanhar cada negociação até o fechamento.",
    bullets: [
      { title: "Resposta imediata", desc: "Mensagem automática no primeiro contato, a qualquer hora, com as informações que o cliente mais pergunta." },
      { title: "Qualificação de leads", desc: "Perguntas automáticas que separam quem está pronto para comprar de quem só quer saber o preço." },
      { title: "CRM e funil de vendas", desc: "Todos os contatos organizados por etapa, com histórico e responsável." },
      { title: "Follow-up automático", desc: "Lembretes e mensagens de retorno para recuperar quem parou de responder." },
      { title: "Integração com anúncios", desc: "Leads dos anúncios e do site entram direto no funil, com a origem registrada." },
      { title: "Relatórios", desc: "Quantos contatos chegaram, quantos foram atendidos e quantos viraram venda." },
    ],
    steps: [
      { title: "Mapeamento", desc: "Entendemos como a sua equipe atende hoje e onde os contatos se perdem." },
      { title: "Desenho do fluxo", desc: "Criamos o roteiro de atendimento, as perguntas de qualificação e as etapas do funil." },
      { title: "Implantação", desc: "Configuramos as automações, o CRM e as integrações com anúncios e site." },
      { title: "Treinamento", desc: "Ensinamos sua equipe a usar e ajustamos o fluxo com base nos resultados." },
    ],
    faq: [
      { q: "A automação deixa o atendimento robotizado?", a: "Não precisa deixar. A automação cuida do primeiro contato, das perguntas repetidas e dos lembretes. A conversa de venda continua com uma pessoa da sua equipe, só que com o cliente já qualificado." },
      { q: "Funciona com o WhatsApp Business?", a: "Sim. Trabalhamos com o WhatsApp Business e com a API oficial do WhatsApp, dependendo do volume de mensagens e do número de atendentes." },
      { q: "O que é CRM?", a: "CRM é um sistema para organizar os contatos e negociações da empresa. Com ele você sabe em que etapa cada cliente está e ninguém fica sem retorno." },
      { q: "Vale a pena para empresa pequena?", a: "Sim. Empresas pequenas costumam perder vendas justamente por demora na resposta ou falta de retorno. Uma automação simples já resolve boa parte disso." },
    ],
    whatsMsg: "Olá! Quero automatizar o atendimento do WhatsApp da minha empresa.",
  },
  {
    slug: "marketing-para-clinicas-e-dentistas",
    keyword: "Marketing para clínicas e dentistas",
    serviceType: "Marketing digital para clínicas médicas e odontológicas",
    title: "Marketing para Clínicas e Dentistas | Mais Pacientes Particulares | Klyon Digital",
    description:
      "Marketing digital para clínicas médicas, odontológicas e de estética: tráfego pago, Google Meu Negócio, site e atendimento no WhatsApp para atrair pacientes particulares. Montes Claros e todo o Brasil.",
    eyebrow: "Clínicas · Odontologia · Estética",
    h1: ["Marketing para clínicas", "e consultórios odontológicos"],
    intro:
      "A Klyon Digital ajuda clínicas médicas, consultórios odontológicos e clínicas de estética a atrair pacientes particulares para procedimentos de maior valor, como implantes, alinhadores, lentes e tratamentos estéticos, com anúncios, Google, site e um atendimento no WhatsApp que transforma contato em agendamento.",
    bullets: [
      { title: "Anúncios por procedimento", desc: "Campanhas separadas para cada tratamento, falando com o paciente certo na sua região." },
      { title: "Google Meu Negócio", desc: "Clínica bem posicionada no mapa quando alguém pesquisa \"dentista perto de mim\"." },
      { title: "Site e landing pages", desc: "Páginas por especialidade, com informações claras e agendamento pelo WhatsApp." },
      { title: "Filtro de pacientes", desc: "Mensagens e perguntas que reduzem curiosos e aumentam os agendamentos qualificados." },
      { title: "Secretária mais produtiva", desc: "Automação para respostas rápidas e lembretes de consulta, reduzindo faltas." },
      { title: "Dentro das regras", desc: "Comunicação ética, alinhada às normas dos conselhos profissionais de saúde." },
    ],
    steps: [
      { title: "Diagnóstico da clínica", desc: "Analisamos agenda, procedimentos mais lucrativos, Google, Instagram e atendimento." },
      { title: "Plano de captação", desc: "Escolhemos os tratamentos prioritários e os canais certos para cada um." },
      { title: "Campanhas e páginas", desc: "Colocamos anúncios, landing pages e o perfil do Google para trabalhar juntos." },
      { title: "Agenda cheia", desc: "Acompanhamos custo por agendamento e escalamos o que mais traz paciente." },
    ],
    faq: [
      { q: "Marketing para dentista pode fazer anúncio?", a: "Pode, desde que siga as normas do Conselho Federal de Odontologia: sem promessa de resultado, sem preço como atrativo principal e com identificação do responsável técnico. Montamos as campanhas respeitando essas regras." },
      { q: "Como atrair pacientes particulares e não só convênio?", a: "Com anúncios focados em procedimentos de maior valor, páginas que mostram o diferencial da clínica e um atendimento que qualifica o paciente antes de agendar." },
      { q: "Vocês atendem clínicas fora de Montes Claros?", a: "Sim. Somos de Montes Claros (MG) e atendemos clínicas de todo o Brasil de forma online." },
      { q: "Em quanto tempo a agenda começa a encher?", a: "Campanhas de anúncios costumam gerar os primeiros contatos já na primeira semana. A otimização para reduzir o custo por paciente acontece nas semanas seguintes." },
    ],
    whatsMsg: "Olá! Tenho uma clínica e quero atrair mais pacientes particulares.",
  },
  {
    slug: "marketing-juridico-para-advogados",
    keyword: "Marketing jurídico para advogados",
    serviceType: "Marketing jurídico para escritórios de advocacia",
    title: "Marketing Jurídico para Advogados | Dentro das Regras da OAB | Klyon Digital",
    description:
      "Marketing jurídico para advogados e escritórios de advocacia: Google Ads, SEO, site e Instagram dentro do Provimento 205/2021 da OAB. Atraia clientes qualificados com ética. Montes Claros e todo o Brasil.",
    eyebrow: "Advocacia · Provimento 205/2021",
    h1: ["Marketing jurídico", "para advogados e escritórios"],
    intro:
      "A Klyon Digital ajuda advogados e escritórios de advocacia a serem encontrados por quem precisa de um especialista, com Google, site, conteúdo e anúncios dentro das regras do Provimento 205/2021 da OAB. Sem sensacionalismo e sem promessa de resultado: autoridade e informação para o cliente certo chegar até você.",
    bullets: [
      { title: "Google Ads para advogados", desc: "Anúncios na pesquisa para quem já está procurando a sua área de atuação." },
      { title: "SEO jurídico", desc: "Site e artigos que respondem às dúvidas jurídicas do seu público e aparecem no Google." },
      { title: "Site do escritório", desc: "Páginas por área de atuação, sóbrias, rápidas e com contato direto." },
      { title: "Conteúdo informativo", desc: "Instagram com conteúdo educativo, que é o formato permitido e incentivado pela OAB." },
      { title: "Filtro de contatos", desc: "Perguntas iniciais no WhatsApp para separar casos com potencial de dúvidas pontuais." },
      { title: "Conformidade com a OAB", desc: "Toda a comunicação revisada para respeitar o Código de Ética e o Provimento 205/2021." },
    ],
    steps: [
      { title: "Diagnóstico", desc: "Entendemos suas áreas de atuação, sua região e como os clientes chegam hoje." },
      { title: "Estratégia ética", desc: "Definimos canais e mensagens dentro do que a OAB permite." },
      { title: "Implantação", desc: "Site, Google Meu Negócio, conteúdo e campanhas no ar." },
      { title: "Acompanhamento", desc: "Relatórios de contatos qualificados e ajustes contínuos." },
    ],
    faq: [
      { q: "Advogado pode anunciar no Google e no Instagram?", a: "Sim. O Provimento 205/2021 da OAB permite o impulsionamento de conteúdo e anúncios, desde que o caráter seja informativo, sem mercantilização, sem promessa de resultado e sem captação indevida de clientela." },
      { q: "O que o advogado não pode fazer no marketing?", a: "Entre outros pontos: prometer resultados, divulgar valores de honorários como atrativo, usar linguagem sensacionalista, ostentar bens ou mencionar clientes e casos sem autorização. Toda a nossa comunicação respeita esses limites." },
      { q: "Marketing jurídico funciona para escritório pequeno?", a: "Sim. Com SEO local e Google Ads bem segmentados, escritórios pequenos aparecem para quem está pesquisando a área de atuação na sua cidade." },
      { q: "Vocês atendem escritórios de outras cidades?", a: "Sim. Somos de Montes Claros (MG) e atendemos escritórios de advocacia de todo o Brasil de forma online." },
    ],
    whatsMsg: "Olá! Sou advogado e quero atrair clientes com marketing jurídico.",
  },
  {
    slug: "marketing-digital-norte-de-minas",
    keyword: "Agência de marketing digital no Norte de Minas",
    serviceType: "Marketing digital",
    title: "Agência de Marketing Digital no Norte de Minas | Janaúba, Pirapora, Bocaiuva | Klyon Digital",
    description:
      "Agência de marketing digital no Norte de Minas: tráfego pago, criação de sites, SEO e Google Meu Negócio para empresas de Janaúba, Pirapora, Bocaiuva, Januária, Salinas e região.",
    eyebrow: "Norte de Minas Gerais",
    h1: ["Agência de marketing digital", "no Norte de Minas"],
    intro:
      "A Klyon Digital nasceu em Montes Claros e atende empresas de todo o Norte de Minas, como Janaúba, Pirapora, Bocaiuva, Januária, Salinas e Taiobeiras. Conhecemos o comportamento do consumidor da região e montamos estratégias de anúncios, site e Google pensadas para a realidade de cada cidade.",
    bullets: [
      { title: "Tráfego pago regional", desc: "Anúncios segmentados por cidade e raio de distância, para falar só com quem pode virar cliente." },
      { title: "Sites profissionais", desc: "Sites rápidos e otimizados para aparecer nas buscas com o nome da sua cidade." },
      { title: "Google Meu Negócio", desc: "Perfil forte para aparecer no mapa da sua cidade, com avaliações e fotos." },
      { title: "SEO local", desc: "Conteúdo e páginas para buscas como \"serviço + cidade\" em todo o Norte de Minas." },
      { title: "Redes sociais", desc: "Instagram com cara profissional e conteúdo que conversa com o público da região." },
      { title: "Atendimento online", desc: "Reuniões por vídeo e grupo no WhatsApp: a distância não atrapalha o trabalho." },
    ],
    steps: [
      { title: "Diagnóstico gratuito", desc: "Analisamos sua presença digital e a concorrência na sua cidade." },
      { title: "Plano regional", desc: "Estratégia de acordo com o tamanho da cidade, o público e o orçamento." },
      { title: "Execução", desc: "Campanhas, site e perfil no Google no ar, com acompanhamento de perto." },
      { title: "Crescimento", desc: "Relatórios claros e ajustes para aumentar os contatos todo mês." },
    ],
    faq: [
      { q: "Quais cidades do Norte de Minas vocês atendem?", a: "Atendemos Montes Claros, Janaúba, Bocaiuva, Pirapora, Januária, Salinas, Brasília de Minas, Francisco Sá, São Francisco, Coração de Jesus, Taiobeiras, Várzea da Palma e outras cidades da região." },
      { q: "Precisa ser presencial?", a: "Não. O trabalho é feito online, com reuniões por vídeo e contato direto no WhatsApp. Quando faz sentido, também fazemos visitas presenciais em Montes Claros e região." },
      { q: "Anúncio funciona em cidade pequena?", a: "Funciona, e costuma ser mais barato, porque há menos concorrência. A segmentação por cidade e raio faz o anúncio aparecer só para quem pode realmente virar cliente." },
      { q: "Como começo?", a: "Pelo diagnóstico gratuito: chame no WhatsApp (38) 99156-8703 ou preencha o formulário no site." },
    ],
    whatsMsg: "Olá! Tenho uma empresa no Norte de Minas e quero um diagnóstico de marketing digital.",
  },
];

export function getLocalPage(slug: string) {
  return LOCAL_PAGES.find((p) => p.slug === slug)!;
}
