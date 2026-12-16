# Restaurante Independência

Primeira versão do site do Restaurante Independência, em Valinhos. React, Vite e CSS, com fontes e imagens servidas pelo próprio projeto.

## Executar

Requer Node.js 22.12 ou superior.

```sh
npm ci
npm run dev
```

O terminal informa o endereço da prévia local. Para gerar e conferir a versão de produção:

```sh
npm run build
npm run preview
```

Publique o diretório `dist` em uma hospedagem estática. Não há backend nem variáveis de ambiente obrigatórias.

## O que está pronto

- Página adaptada para celular, tablet e desktop, preservando a logo fornecida.
- Cardápio do dia em destaque na abertura, no menu e em uma seção própria, com consulta das opções de hoje pelo WhatsApp.
- Sabores com filtros por categoria e botões de consulta.
- Formulário de preferências em diálogo acessível, com quantidade e observações.
- Abertura do WhatsApp com mensagem preenchida. O site não envia mensagens automaticamente, confirma pedidos, processa pagamentos ou promete entrega.
- Links de telefone, Instagram e Google Maps, menu móvel e perguntas frequentes.
- Imagens WebP, carregamento tardio nas imagens abaixo da primeira tela, fontes locais, suporte a movimento reduzido e navegação por teclado.

## Editar conteúdo

- Contato, links, textos e pratos: `src/main.jsx` (objetos `business` e `dishes`).
- Cores, tipografia e apresentação responsiva: `src/styles.css`.
- Metadados e título: `index.html`.
- Logo original e fotos: `public/images/`.
- Estudo de identidade, referências e conferência das informações: [docs/analise-e-direcao.md](docs/analise-e-direcao.md).
- Origem das imagens e prompts utilizados: [docs/assets.md](docs/assets.md).

## Informações a completar para a versão definitiva

1. Confirmar a grade semanal e o horário de abertura. Fontes públicas divergem entre 9h30 e 10h; a página usa somente “almoço até as 14h”.
2. Receber o cardápio atual, preços, tamanhos e regras do marmitex. As opções visuais não são apresentadas como estoque ou cardápio de hoje.
3. Confirmar as modalidades do buffet, eventual entrega, taxas, área atendida e meios de pagamento.
4. Substituir as fotos ilustrativas geradas por fotos aprovadas dos pratos e do ambiente. Solicitar a logo em vetor ou alta resolução.
5. Definir domínio e completar URL canônica, imagem de compartilhamento com URL absoluta e dados estruturados após a validação comercial.

Os arquivos estáticos funcionam sem cookies de análise, rastreadores, mapa incorporado ou formulário que armazene dados. O desenho da localização é ilustrativo; o botão de rota abre a busca pelo endereço real no Google Maps.

## Validação

A primeira versão foi conferida com build de produção e inspeção no navegador. Os detalhes dos testes estão em [docs/validacao.md](docs/validacao.md).
