# Restaurante Independência

Site do Restaurante Independência, em Valinhos, com cardápio diário no próprio site e painel protegido para a equipe atualizar pratos e preços sem editar código.

O site tem seis páginas com endereços próprios e navegação por links: **Início** (`/`), **Cardápio do dia** (`/cardapio`), **Nossa história** (`/nossa-historia`), **Bebidas** (`/bebidas`), **Marmitex** (`/marmitex`) e **Contato** (`/contato`). O visual combina café escuro, dourado e creme da logo original com o terracota das publicações do restaurante. A marca aparece em destaque, acompanhada de fotografias ilustrativas, molduras e detalhes de talheres. Cada página tem conteúdo e metadados próprios; endereços inexistentes retornam uma página 404. A página inicial inclui um mapa integrado do Google Maps com o marcador do restaurante e links de rota.

## Abrir localmente

Requer Node.js 24 ou superior.

```sh
npm ci
npm run build
npm start
```

- Site: http://127.0.0.1:4173/
- Painel: http://127.0.0.1:4173/admin
- No primeiro início local, a senha aleatória é salva em `data/ACESSO-PAINEL.local.txt`. A senha não está no código nem no GitHub.

Para desenvolver com atualização automática da interface, use `npm run dev`. O mesmo servidor atende o site e a API. `npm run preview` equivale a iniciar a versão compilada com a API.

## Rotina do restaurante

1. Entre em **Área do restaurante**, no rodapé do site.
2. Escolha a data e use **Adicionar prato** ou **Usar último cardápio**.
3. Preencha nomes, descrições, categorias, preços e disponibilidade.
4. Confira a prévia e clique em **Publicar cardápio**.

Há rascunhos, programação para datas futuras, indicação de esgotado e retirada reversível do cardápio. Os valores aceitam vírgula decimal, como `24,90`. Esse número é somente um exemplo de preenchimento, não um preço confirmado do restaurante.

O site exibe apenas o cardápio publicado para a data atual em **America/Sao_Paulo**. Cardápios futuros entram automaticamente na data escolhida. Sem publicação para hoje, aparece uma mensagem de espera com contato pelo WhatsApp. Não há cardápio fictício pré-publicado.

Na página **Bebidas**, os itens publicados para hoje com a categoria **Bebidas** aparecem com preço e disponibilidade. Enquanto não houver esses itens publicados, a página mostra água mineral, refrigerantes, sucos e cervejas como opções iniciais sob consulta, conforme autorizado pelo cliente, sem marcas ou preços inventados. Confirme a seleção com o restaurante antes da publicação definitiva.

[Guia de uso do painel](docs/painel-do-cardapio.md).

## Armazenamento e hospedagem

Agora o projeto inclui um backend Express: **publicar somente a pasta `dist` não basta**. É necessário executar `npm start` e manter um diretório persistente para os dados.

- `DATA_DIR/menus.json`: cardápios, rascunhos e revisões, com gravação atômica.
- `DATA_DIR/admin-password.json`: hash da senha local, quando configurada por arquivo.
- Sessões em memória: reiniciar o processo pede novo login, preservando os cardápios.
- Uma instância do servidor por diretório de dados. Faça backup da pasta privada de dados.
- As atualizações são compartilhadas pelo servidor; não usam `localStorage` ou arquivos exclusivos do navegador.

Como a hospedagem ainda não foi escolhida, a publicação na internet permanece pendente. [Instruções de configuração e implantação](docs/hospedagem.md), incluindo um Dockerfile opcional.

## Configuração

Use `.env.example` como referência. Em produção, configure `NODE_ENV=production`, `PUBLIC_ORIGIN` com o domínio HTTPS, `ADMIN_PASSWORD` com uma senha exclusiva de pelo menos 12 caracteres e `DATA_DIR` em um volume persistente. Não inclua `.env`, credenciais ou dados privados no Git.

Para gerar um novo acesso por arquivo, execute `npm run acesso:gerar` e reinicie o servidor. `ADMIN_PASSWORD`, quando definida no ambiente, tem prioridade sobre o arquivo.

## Estrutura

- `src/main.jsx`: seleção das páginas e metadados da interface.
- `src/pages/`: conteúdo separado de Início, Cardápio, História, Bebidas, Marmitex, Contato e página 404.
- `src/components/DrinkSuggestions.jsx`: opções iniciais de bebidas sob consulta, usadas quando não há bebidas publicadas para hoje.
- `src/Layout.jsx`: cabeçalho, menu com página atual, rodapé e acesso ao pedido.
- `src/brand.css`: aplicação da identidade visual sobre a estrutura responsiva de `src/styles.css`.
- `src/components/OrderDialog.jsx`: fluxo de consulta pelo WhatsApp.
- `src/DailyMenu.jsx`: cardápio público, preços, categorias e disponibilidade.
- `src/Admin.jsx`: login, editor e prévia.
- `server/`: autenticação, API e persistência.
- `shared/menu.mjs`: validação de datas e conversão monetária compartilhadas.
- `shared/pages.mjs`: endereços, títulos e descrições das páginas, usados no frontend e no servidor.
- `public/`: logo original, fotos ilustrativas, fontes locais e licenças.

A análise da marca e das referências está em [docs/analise-e-direcao.md](docs/analise-e-direcao.md); a origem das fotos e os prompts estão em [docs/assets.md](docs/assets.md).

## Verificação

```sh
npm test
npm run build
```

Os testes verificam autenticação, origem e CSRF, publicação, privacidade do rascunho, persistência, conflitos entre janelas, preços em centavos, retirada reversível e mudança de dia. A interface também foi conferida no navegador, incluindo a edição e a prévia no celular. Veja [docs/validacao.md](docs/validacao.md).

O servidor atende diretamente as páginas públicas e devolve título e descrição específicos para cada endereço. Links antigos da landing page, como `/#cardapio-do-dia`, são encaminhados à página correspondente. O painel continua em `/admin`.

Ainda é necessário o restaurante cadastrar seus pratos e preços reais e confirmar horários, condições do buffet e retirada. As fotografias institucionais continuam identificadas como ilustrativas.
