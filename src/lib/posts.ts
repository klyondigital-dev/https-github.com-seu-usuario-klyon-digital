// Artigos do blog (SEO de conteúdo).
// Cada artigo responde a uma busca informativa e aponta para a página de serviço relacionada.

export type PostSection = {
  h2: string;
  p?: string[];
  list?: string[];
};

export type Post = {
  slug: string;
  title: string; // H1 e <title>
  description: string; // meta description
  date: string; // AAAA-MM-DD
  readingMinutes: number;
  related: string; // slug da página de serviço relacionada
  relatedLabel: string;
  intro: string;
  sections: PostSection[];
};

export const POSTS: Post[] = [
  {
    slug: "quanto-custa-um-site-profissional",
    title: "Quanto custa um site profissional em 2026? Valores e o que influencia o preço",
    description:
      "Quanto custa criar um site profissional para empresa: o que muda o preço de uma landing page, site institucional e loja virtual, custos de domínio e hospedagem e como não pagar caro por um site que não vende.",
    date: "2026-12-21",
    readingMinutes: 6,
    related: "criacao-de-sites-montes-claros",
    relatedLabel: "Criação de sites em Montes Claros",
    intro:
      "\"Quanto custa um site?\" é uma das primeiras perguntas de quem quer colocar a empresa na internet. A resposta honesta é: depende do tipo de site, do que ele precisa fazer e de quem vai construir. Neste guia explicamos o que forma o preço, quais custos existem além da criação e como avaliar se o orçamento vale a pena.",
    sections: [
      {
        h2: "Os três tipos de site mais comuns",
        p: [
          "Antes de comparar preços, é preciso comparar coisas iguais. Um orçamento de landing page não pode ser comparado com o de uma loja virtual.",
        ],
        list: [
          "Landing page: uma página única, focada em uma oferta ou serviço, usada principalmente com anúncios. É a opção mais rápida e acessível.",
          "Site institucional: várias páginas (início, sobre, serviços, contato, blog). Ideal para empresas que querem ser encontradas no Google e passar credibilidade.",
          "Loja virtual (e-commerce): catálogo, carrinho, pagamento e frete. É o tipo mais complexo e o que exige mais manutenção.",
        ],
      },
      {
        h2: "O que faz o preço de um site subir ou descer",
        list: [
          "Número de páginas e quantidade de conteúdo (textos, fotos, vídeos).",
          "Design exclusivo ou baseado em modelo pronto.",
          "Textos: se você entrega pronto ou se a agência escreve (copywriting).",
          "Funcionalidades: formulários, agendamento, área de cliente, integrações com CRM e WhatsApp.",
          "SEO: estrutura para aparecer no Google, velocidade e dados estruturados.",
          "Instalação de ferramentas de medição, como Google Analytics e Pixel da Meta.",
        ],
      },
      {
        h2: "Custos que existem além da criação",
        p: [
          "Muita gente esquece que o site tem custos recorrentes. Os principais são o domínio (o endereço, como suaempresa.com.br), que é renovado todo ano, e a hospedagem, que mantém o site no ar. Também vale considerar a manutenção: atualizações, ajustes de texto, novas páginas e backup.",
          "Peça sempre para o domínio ficar registrado no nome da sua empresa. Assim, se um dia você trocar de fornecedor, o endereço continua sendo seu.",
        ],
      },
      {
        h2: "Site barato pode sair caro",
        p: [
          "Um site lento, que não funciona bem no celular ou que não aparece no Google pode custar pouco para fazer, mas não traz clientes. Mais da metade das visitas chega pelo celular, e o Google prioriza sites rápidos e bem estruturados.",
          "Na prática, o valor de um site deve ser medido pelo que ele gera: contatos no WhatsApp, pedidos de orçamento e agendamentos. Um site que traz dois ou três clientes por mês se paga rapidamente.",
        ],
      },
      {
        h2: "Checklist para avaliar um orçamento",
        list: [
          "O site é responsivo (funciona bem no celular)?",
          "Carrega rápido? Peça para ver exemplos e teste no PageSpeed Insights do Google.",
          "Tem botão de WhatsApp e formulário de contato?",
          "Inclui SEO básico: títulos, descrições, sitemap e cadastro no Google Search Console?",
          "O domínio fica no nome da sua empresa?",
          "Quem cuida de atualizações depois da entrega e quanto custa?",
        ],
      },
      {
        h2: "Quer um orçamento sem compromisso?",
        p: [
          "Na Klyon Digital criamos sites e landing pages pensados para aparecer no Google e gerar contatos no WhatsApp. Conte o que a sua empresa precisa e enviamos um orçamento de acordo com o seu objetivo.",
        ],
      },
    ],
  },
  {
    slug: "impulsionar-post-ou-trafego-pago",
    title: "Impulsionar post ou fazer tráfego pago? Entenda a diferença",
    description:
      "Qual a diferença entre impulsionar uma publicação no Instagram e fazer tráfego pago pelo Gerenciador de Anúncios? Veja quando cada um vale a pena e por que o tráfego pago costuma trazer clientes mais qualificados.",
    date: "2026-12-21",
    readingMinutes: 5,
    related: "trafego-pago-montes-claros",
    relatedLabel: "Gestão de tráfego pago em Montes Claros",
    intro:
      "O botão \"Impulsionar\" do Instagram é a forma mais fácil de anunciar, e por isso muita empresa acha que já faz tráfego pago. Mas impulsionar e fazer tráfego pago de verdade são coisas bem diferentes, e essa diferença aparece no bolso.",
    sections: [
      {
        h2: "O que é impulsionar uma publicação",
        p: [
          "Impulsionar é pegar um post que já está no seu perfil e pagar para ele aparecer para mais pessoas. É rápido e simples, mas as opções são limitadas: poucos objetivos, segmentação básica e quase nenhum controle sobre onde e para quem o anúncio aparece.",
        ],
      },
      {
        h2: "O que é tráfego pago",
        p: [
          "Tráfego pago é a gestão de anúncios feita pelo Gerenciador de Anúncios da Meta (Instagram e Facebook) ou pelo Google Ads. Ali é possível escolher o objetivo certo (mensagens, cadastros, vendas), testar vários criativos ao mesmo tempo, criar públicos a partir de quem já visitou seu site e medir quanto custa cada contato.",
        ],
      },
      {
        h2: "As principais diferenças",
        list: [
          "Objetivo: o impulsionamento costuma otimizar para engajamento; o tráfego pago otimiza para a ação que gera venda.",
          "Público: no tráfego pago você usa públicos personalizados, semelhantes e remarketing.",
          "Testes: no Gerenciador é possível comparar criativos, textos e públicos e manter só o que funciona.",
          "Medição: com Pixel e eventos de conversão você sabe quantos contatos e vendas cada real gerou.",
          "Escala: campanhas bem estruturadas permitem aumentar o investimento sem perder o controle do custo.",
        ],
      },
      {
        h2: "Quando impulsionar ainda faz sentido",
        p: [
          "Impulsionar pode ser útil para dar alcance a um conteúdo que já está performando bem, divulgar um evento rápido ou ganhar visibilidade local sem nenhuma estrutura. Para gerar clientes de forma previsível, porém, o tráfego pago estruturado costuma entregar contatos mais qualificados pelo mesmo investimento.",
        ],
      },
      {
        h2: "O que não pode faltar em uma campanha de tráfego pago",
        list: [
          "Oferta clara e um motivo para o cliente chamar agora.",
          "Criativos (imagens e vídeos) feitos para parar a rolagem.",
          "Página de destino ou WhatsApp preparado para atender rápido.",
          "Rastreamento instalado para medir resultado, não só curtidas.",
          "Acompanhamento frequente para cortar o que não funciona.",
        ],
      },
      {
        h2: "Quer saber se seus anúncios estão no caminho certo?",
        p: [
          "A Klyon Digital faz um diagnóstico gratuito das suas campanhas e mostra onde o dinheiro está sendo desperdiçado e o que pode ser ajustado para gerar mais contatos.",
        ],
      },
    ],
  },
  {
    slug: "como-aparecer-no-google-maps",
    title: "Como aparecer no Google Maps: guia do Google Meu Negócio para empresas locais",
    description:
      "Passo a passo para colocar sua empresa no Google Maps e aparecer entre os primeiros resultados do mapa: como criar e otimizar o Perfil da Empresa no Google, conseguir avaliações e o que o Google considera no ranqueamento local.",
    date: "2026-12-21",
    readingMinutes: 7,
    related: "google-meu-negocio-montes-claros",
    relatedLabel: "Google Meu Negócio em Montes Claros",
    intro:
      "Quando alguém pesquisa \"pizzaria perto de mim\" ou \"dentista em Montes Claros\", o Google mostra um mapa com três empresas antes de qualquer site. Estar nesse grupo é uma das formas mais baratas de conseguir clientes locais. Veja como funciona e o que fazer para chegar lá.",
    sections: [
      {
        h2: "1. Crie ou reivindique o Perfil da Empresa no Google",
        p: [
          "O antigo Google Meu Negócio hoje se chama Perfil da Empresa no Google. Pesquise o nome da sua empresa no Google Maps: se ela já aparecer, reivindique o perfil; se não, crie um novo pelo site business.google.com. O Google vai pedir uma verificação, que pode ser por vídeo, telefone, e-mail ou carta.",
        ],
      },
      {
        h2: "2. Preencha tudo, e com as palavras certas",
        list: [
          "Categoria principal: a mais específica possível (\"Dentista\", não \"Saúde\").",
          "Categorias secundárias para os outros serviços que você oferece.",
          "Descrição com o que você faz, para quem e em qual cidade.",
          "Lista de serviços ou produtos, com descrição de cada um.",
          "Horário de funcionamento, telefone, WhatsApp e link do site.",
          "Área de atendimento, se você vai até o cliente.",
        ],
      },
      {
        h2: "3. Fotos e postagens frequentes",
        p: [
          "Perfis com fotos reais da fachada, do ambiente, da equipe e do trabalho recebem mais cliques e pedidos de rota. Publicar novidades e ofertas no perfil com frequência também mostra ao Google que a empresa está ativa.",
        ],
      },
      {
        h2: "4. Avaliações: o fator que mais pesa para o cliente",
        p: [
          "A quantidade, a nota e a frequência das avaliações influenciam tanto o ranqueamento quanto a decisão do cliente. O segredo é facilitar: envie o link de avaliação no WhatsApp depois do atendimento ou use plaquinhas NFC e QR Code no balcão, que abrem a tela de avaliação com um toque.",
          "Responda todas as avaliações, positivas e negativas. Uma resposta educada a uma crítica passa mais confiança do que um perfil só com elogios.",
        ],
      },
      {
        h2: "5. O que o Google considera para ranquear no mapa",
        list: [
          "Relevância: o quanto o perfil corresponde ao que foi pesquisado.",
          "Distância: a proximidade entre a empresa e quem pesquisa.",
          "Destaque: avaliações, fotos, menções na internet e a força do seu site.",
        ],
        p: [
          "Você não controla a distância, mas controla relevância e destaque. Um site com o nome da cidade e dos serviços, ligado ao perfil, reforça muito o SEO local.",
        ],
      },
      {
        h2: "Erros que derrubam o perfil",
        list: [
          "Colocar palavras-chave no nome da empresa que não fazem parte do nome real.",
          "Endereço, telefone ou horário diferentes em cada lugar da internet.",
          "Perfil abandonado, sem fotos novas nem respostas às avaliações.",
          "Comprar avaliações falsas, o que pode levar à suspensão do perfil.",
        ],
      },
      {
        h2: "Precisa de ajuda para aparecer no mapa?",
        p: [
          "A Klyon Digital otimiza o Perfil da Empresa no Google, implanta estratégia de avaliações com plaquinhas NFC e conecta o perfil a um site preparado para o SEO local.",
        ],
      },
    ],
  },
  {
    slug: "google-ads-ou-meta-ads",
    title: "Google Ads ou Meta Ads: onde anunciar a sua empresa?",
    description:
      "Google Ads ou anúncios no Instagram e Facebook (Meta Ads)? Entenda a diferença entre demanda ativa e passiva, quando usar cada plataforma e como combinar as duas para gerar mais clientes.",
    date: "2026-12-21",
    readingMinutes: 6,
    related: "trafego-pago-montes-claros",
    relatedLabel: "Gestão de tráfego pago em Montes Claros",
    intro:
      "Google Ads e Meta Ads são as duas maiores plataformas de anúncios do Brasil, mas funcionam de jeitos opostos. Escolher a plataforma certa para o seu negócio pode fazer o mesmo investimento render muito mais.",
    sections: [
      {
        h2: "Google Ads: quem já está procurando",
        p: [
          "No Google, o anúncio aparece quando a pessoa pesquisa algo, como \"advogado trabalhista em Montes Claros\" ou \"conserto de ar-condicionado\". É a chamada demanda ativa: o cliente já sabe o que quer e está comparando opções. Por isso, o Google costuma trazer contatos com alta intenção de compra.",
        ],
      },
      {
        h2: "Meta Ads: despertar o interesse",
        p: [
          "No Instagram e no Facebook, ninguém está procurando o seu serviço naquele momento. O anúncio aparece no meio do conteúdo e precisa chamar atenção. É a demanda passiva: ótima para apresentar um produto novo, ofertas, procedimentos estéticos, eventos e negócios muito visuais, com custo por contato geralmente menor.",
        ],
      },
      {
        h2: "Quando escolher cada uma",
        list: [
          "Serviços urgentes ou muito pesquisados (advocacia, saúde, reformas, manutenção): comece pelo Google Ads.",
          "Produtos e serviços visuais ou de desejo (estética, moda, gastronomia, imóveis): Meta Ads costuma render mais.",
          "Ticket alto e decisão demorada: combine as duas, com remarketing para quem já demonstrou interesse.",
          "Negócio local: as duas permitem segmentar por cidade e raio de distância.",
        ],
      },
      {
        h2: "Por que combinar as duas funciona melhor",
        p: [
          "O cliente raramente decide no primeiro contato. Ele pode ver seu anúncio no Instagram, pesquisar seu nome no Google dias depois e só então chamar no WhatsApp. Estar presente nos dois lugares aumenta a confiança e o número de fechamentos. Com rastreamento bem feito, você descobre qual plataforma traz o cliente mais barato e distribui o orçamento.",
        ],
      },
      {
        h2: "Não sabe por onde começar?",
        p: [
          "No diagnóstico gratuito da Klyon Digital analisamos o seu segmento, a concorrência e o comportamento do seu cliente para indicar onde investir primeiro.",
        ],
      },
    ],
  },
  {
    slug: "marketing-para-advogados-regras-da-oab",
    title: "Marketing para advogados: o que a OAB permite e o que é proibido",
    description:
      "O que o advogado pode e não pode fazer no marketing digital segundo o Provimento 205/2021 da OAB: anúncios, Instagram, Google, site e conteúdo jurídico, com exemplos práticos.",
    date: "2026-12-21",
    readingMinutes: 6,
    related: "marketing-juridico-para-advogados",
    relatedLabel: "Marketing jurídico para advogados",
    intro:
      "Muitos advogados evitam o marketing digital por medo de infringir as regras da OAB. Desde 2021, porém, o Provimento 205 deixou mais claro o que é permitido, e o cenário ficou bem mais favorável para quem quer ser encontrado na internet com ética. Este artigo é informativo e não substitui a leitura do provimento e do Código de Ética.",
    sections: [
      {
        h2: "O princípio: informar, não mercantilizar",
        p: [
          "A ideia central do Provimento 205/2021 é que o marketing jurídico deve ter caráter informativo. O advogado pode divulgar conteúdo, mostrar suas áreas de atuação e construir autoridade, desde que não trate a advocacia como mercadoria nem faça captação indevida de clientes.",
        ],
      },
      {
        h2: "O que é permitido",
        list: [
          "Ter site, blog e perfis nas redes sociais do escritório.",
          "Publicar conteúdo jurídico educativo, em texto, imagem ou vídeo.",
          "Impulsionar publicações e anunciar no Google, com conteúdo informativo.",
          "Divulgar áreas de atuação, formação, títulos e endereço.",
          "Participar de lives, entrevistas e palestras.",
        ],
      },
      {
        h2: "O que é proibido",
        list: [
          "Prometer resultados ou garantir vitória em processos.",
          "Divulgar valores de honorários, descontos ou gratuidade como forma de atrair clientes.",
          "Usar linguagem sensacionalista, apelativa ou de venda agressiva.",
          "Ostentar bens ou estilo de vida relacionados à profissão.",
          "Mencionar clientes ou casos concretos sem autorização, ou de forma que caracterize captação.",
          "Pagar terceiros para indicar clientes.",
        ],
      },
      {
        h2: "Como atrair clientes respeitando as regras",
        p: [
          "O caminho mais eficiente para advogados é ser encontrado por quem já tem a dúvida. Artigos que explicam direitos (\"o que fazer quando o INSS nega o benefício\", \"como funciona o divórcio consensual\") aparecem no Google e trazem visitas qualificadas todos os meses. Anúncios no Google para as áreas de atuação, um perfil completo no Google Meu Negócio e um Instagram com conteúdo educativo completam a estratégia.",
          "No atendimento, perguntas iniciais pelo WhatsApp ajudam a separar casos com potencial de dúvidas pontuais, economizando o tempo do escritório.",
        ],
      },
      {
        h2: "Marketing jurídico com a Klyon Digital",
        p: [
          "A Klyon Digital estrutura site, SEO, Google Ads e conteúdo para escritórios de advocacia, sempre revisando a comunicação para respeitar o Provimento 205/2021. Fale com a gente para um diagnóstico gratuito.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
