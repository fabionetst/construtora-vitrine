# Construtora Modelo — Vitrine de Imóveis

Landing page responsiva (*mobile-first*) para uma construtora fictícia de pequeno porte, desenvolvida com **HTML5 semântico**, **CSS3 puro** e **TypeScript puro**, sem frameworks externos.

## Funcionalidades

- Layout semântico, acessível e *mobile-first* com cabeçalho fixo (`sticky`).
- Seção Hero com chamada para ação direcionando para os imóveis.
- Vitrine dinâmica renderizada via TypeScript em `#lista-imoveis`:
  - Grid responsivo: 1 coluna (celular), 2 colunas (`>= 640px`) e 3 colunas (`>= 1024px`).
  - Cards com imagem em `16:10`, badge de status colorido (**À venda**, **Reservado**, **Vendido**), especificações e preço formatado em reais (`BRL`).
  - Botão **Tenho interesse** abrindo o WhatsApp (`wa.me`) com mensagem pré-preenchida contendo o título do imóvel.
  - Botão **Indisponível** desabilitado para imóveis vendidos.
- Barra de filtros (`Todos`, `À venda`, `Vendido`) usando atributos `data-filter` e estado `.ativo`.
- Seção de diferenciais (`#sobre`) e rodapé de contato (`#contato`).

## Estrutura do projeto

```text
construtora-vitrine/
├── dist/              # JavaScript compilado (app.js e app.js.map)
├── img/               # Pasta reservada para fotos reais dos imóveis
├── src/
│   └── app.ts         # Tipagem, dados fictícios, filtros e renderização no DOM
├── index.html         # Estrutura semântica da landing page
├── style.css          # Variáveis CSS, reset e estilos mobile-first
├── tsconfig.json      # Configuração estrita do TypeScript
└── package.json       # Dependência de desenvolvimento (TypeScript)
```

## Como executar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) (para usar o compilador TypeScript)

### Passos

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Compile o TypeScript para `dist/app.js`:
   ```bash
   npx tsc
   ```
   Para recompilar automaticamente enquanto edita `src/app.ts`:
   ```bash
   npx tsc --watch
   ```

3. Sirva a pasta do projeto por um servidor HTTP local (recomendado, pois o script é carregado com `type="module"`):
   - No VS Code, abra o `index.html` com a extensão **Live Server**; ou
   - Pelo terminal, execute `python3 -m http.server 8080` e acesse `http://localhost:8080`.

## Como personalizar

- **Imóveis e WhatsApp:** edite a constante `WHATSAPP_NUMERO` e o array `imoveis` em `src/app.ts` e rode `npx tsc` novamente.
- **Imagens:** os cards usam placeholders (`placehold.co`). Adicione suas fotos em `img/` e atualize o campo `imagem` em `src/app.ts` (ex.: `./img/casa1.jpg`).
- **Paleta de cores:** ajuste as variáveis `:root` no topo de `style.css` (`--cor-fundo`, `--cor-texto`, `--cor-destaque`, `--cor-whatsapp`).
- **Contato e redes sociais:** atualize região de atendimento, telefone e links no `<footer id="contato">` de `index.html`.
