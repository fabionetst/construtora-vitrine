/**
 * Vitrine dinâmica de imóveis — Construtora Modelo
 * TypeScript puro usando apenas APIs padrão do navegador (DOM).
 */

type StatusImovel = 'disponivel' | 'reservado' | 'vendido';
type FiltroImovel = 'todos' | StatusImovel;

interface Imovel {
  id: number;
  titulo: string;
  bairro: string;
  metragem: number;
  quartos: number;
  banheiros: number;
  vagas: number;
  preco: number;
  status: StatusImovel;
  imagem: string;
  descricao: string;
}

const WHATSAPP_NUMERO = '5531999999999';

const imoveis: Imovel[] = [
  {
    id: 1,
    titulo: 'Casa Jardim das Acácias',
    bairro: 'Bairro Centro',
    metragem: 118,
    quartos: 3,
    banheiros: 2,
    vagas: 2,
    preco: 485000,
    status: 'disponivel',
    imagem: 'https://placehold.co/800x500/1E293B/F8F9FA?text=Casa+Jardim+das+Acacias',
    descricao: 'Casa térrea com suíte, área gourmet coberta e ótimo quintal para a família.'
  },
  {
    id: 2,
    titulo: 'Sobrado Residencial Horizonte',
    bairro: 'Bairro Boa Vista',
    metragem: 142,
    quartos: 3,
    banheiros: 3,
    vagas: 2,
    preco: 590000,
    status: 'disponivel',
    imagem: 'https://placehold.co/800x500/334155/F8F9FA?text=Sobrado+Horizonte',
    descricao: 'Acabamento moderno em porcelanato, sala integrada e varanda com vista livre.'
  },
  {
    id: 3,
    titulo: 'Apartamento Bela Manhã',
    bairro: 'Bairro São Lucas',
    metragem: 76,
    quartos: 2,
    banheiros: 2,
    vagas: 1,
    preco: 365000,
    status: 'reservado',
    imagem: 'https://placehold.co/800x500/475569/F8F9FA?text=Apto+Bela+Manha',
    descricao: 'Planta funcional com sacada com churrasqueira e excelente iluminação natural.'
  },
  {
    id: 4,
    titulo: 'Casa Vila Nova Park',
    bairro: 'Bairro Vila Nova',
    metragem: 105,
    quartos: 2,
    banheiros: 2,
    vagas: 2,
    preco: 420000,
    status: 'vendido',
    imagem: 'https://placehold.co/800x500/64748B/F8F9FA?text=Casa+Vila+Nova+Park',
    descricao: 'Imóvel compacto em rua tranquila, próximo a escolas, mercado e transporte.'
  }
];

const CONFIG_STATUS: Record<StatusImovel, { rotulo: string; classeBadge: string }> = {
  disponivel: { rotulo: 'À venda', classeBadge: 'badge-a-venda' },
  reservado: { rotulo: 'Reservado', classeBadge: 'badge-reservado' },
  vendido: { rotulo: 'Vendido', classeBadge: 'badge-vendido' }
};

const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0
});

/**
 * Converte o valor do atributo data-filter em um filtro válido.
 */
function normalizarFiltro(valor: string | undefined): FiltroImovel {
  if (valor === 'disponivel' || valor === 'reservado' || valor === 'vendido') {
    return valor;
  }
  return 'todos';
}

/**
 * Monta o link do WhatsApp com mensagem codificada contendo o título do imóvel.
 */
function gerarLinkWhatsApp(titulo: string): string {
  const mensagem = `Olá! Tenho interesse no imóvel "${titulo}" anunciado no site da Construtora Modelo.`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

/**
 * Cria o elemento DOM de um card de imóvel com seus dados e botão de ação.
 */
function criarCardImovel(imovel: Imovel): HTMLElement {
  const card = document.createElement('article');
  card.className = 'card-imovel';

  // Imagem e badge de status
  const media = document.createElement('div');
  media.className = 'card-imovel-media';

  const img = document.createElement('img');
  img.src = imovel.imagem;
  img.alt = imovel.titulo;
  img.loading = 'lazy';

  const statusInfo = CONFIG_STATUS[imovel.status];
  const badge = document.createElement('span');
  badge.className = `badge-status ${statusInfo.classeBadge}`;
  badge.textContent = statusInfo.rotulo;

  media.append(img, badge);

  // Corpo do card
  const body = document.createElement('div');
  body.className = 'card-imovel-body';

  const titulo = document.createElement('h3');
  titulo.className = 'card-imovel-titulo';
  titulo.textContent = imovel.titulo;

  const local = document.createElement('p');
  local.className = 'card-imovel-local';
  local.textContent = imovel.bairro;

  const descricao = document.createElement('p');
  descricao.className = 'card-imovel-detalhes';
  descricao.textContent = imovel.descricao;

  const especificacoes = document.createElement('p');
  especificacoes.className = 'card-imovel-detalhes';
  const labelQuartos = imovel.quartos === 1 ? 'quarto' : 'quartos';
  const labelBanheiros = imovel.banheiros === 1 ? 'banheiro' : 'banheiros';
  const labelVagas = imovel.vagas === 1 ? 'vaga' : 'vagas';
  especificacoes.textContent = `${imovel.metragem} m² • ${imovel.quartos} ${labelQuartos} • ${imovel.banheiros} ${labelBanheiros} • ${imovel.vagas} ${labelVagas}`;

  const preco = document.createElement('p');
  preco.className = 'card-imovel-preco';
  preco.textContent = formatadorMoeda.format(imovel.preco);

  // Ação (WhatsApp ou indisponível se vendido)
  const acoes = document.createElement('div');
  acoes.className = 'card-imovel-acoes';

  if (imovel.status === 'vendido') {
    const botaoIndisponivel = document.createElement('button');
    botaoIndisponivel.type = 'button';
    botaoIndisponivel.className = 'btn btn-indisponivel';
    botaoIndisponivel.disabled = true;
    botaoIndisponivel.textContent = 'Indisponível';
    acoes.append(botaoIndisponivel);
  } else {
    const linkWhatsApp = document.createElement('a');
    linkWhatsApp.className = 'btn btn-whatsapp';
    linkWhatsApp.href = gerarLinkWhatsApp(imovel.titulo);
    linkWhatsApp.target = '_blank';
    linkWhatsApp.rel = 'noopener noreferrer';
    linkWhatsApp.textContent = 'Tenho interesse';
    acoes.append(linkWhatsApp);
  }

  body.append(titulo, local, descricao, especificacoes, preco, acoes);
  card.append(media, body);

  return card;
}

/**
 * Limpa #lista-imoveis, filtra os imóveis pelo status e renderiza os cards na tela.
 */
function renderizarImoveis(filtro: FiltroImovel): void {
  const containerLista = document.querySelector<HTMLDivElement>('#lista-imoveis');
  if (!containerLista) {
    return;
  }

  containerLista.innerHTML = '';

  const filtrados = filtro === 'todos'
    ? imoveis
    : imoveis.filter((imovel) => imovel.status === filtro);

  if (filtrados.length === 0) {
    const aviso = document.createElement('p');
    aviso.className = 'imoveis-vazio';
    aviso.textContent = 'Nenhum imóvel encontrado para este filtro no momento.';
    containerLista.append(aviso);
    return;
  }

  const fragmento = document.createDocumentFragment();
  for (const imovel of filtrados) {
    fragmento.append(criarCardImovel(imovel));
  }
  containerLista.append(fragmento);
}

/**
 * Configura os cliques nos botões de filtro e realiza a renderização inicial.
 */
function inicializarVitrine(): void {
  const botoesFiltro = document.querySelectorAll<HTMLButtonElement>('[data-filter]');

  botoesFiltro.forEach((botao) => {
    botao.addEventListener('click', () => {
      const filtro = normalizarFiltro(botao.dataset.filter);

      botoesFiltro.forEach((item) => {
        const estaAtivo = item === botao;
        item.classList.toggle('ativo', estaAtivo);
        item.setAttribute('aria-pressed', String(estaAtivo));
      });

      renderizarImoveis(filtro);
    });
  });

  renderizarImoveis('todos');
}

inicializarVitrine();
