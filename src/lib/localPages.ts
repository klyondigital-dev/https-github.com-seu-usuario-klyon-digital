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
];

export function getLocalPage(slug: string) {
  return LOCAL_PAGES.find((p) => p.slug === slug)!;
}
