# Validação da primeira versão

Verificação em 16/12/2026, no Windows, com a versão de produção servida localmente pelo Vite.

## Compilação e dependências

- Instalação pelo arquivo de lock com `npm ci`.
- `npm run build` concluído.
- `git diff --cached --check` conferido antes do commit.
- A instalação informou zero vulnerabilidades conhecidas no conjunto de dependências instalado.
- O empacotador emite dois avisos sobre a diretiva `use client` do Lucide. Este projeto é executado inteiramente no cliente; os avisos não impedem o build nem o funcionamento observado.

## Navegador

| Cenário                                         | Resultado                                                                                                                                     |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop de 1280 pixels                          | Layout em colunas, uma única H1, imagens carregadas e ausência de rolagem horizontal                                                          |
| Tablet de 768 pixels                            | Layout adaptado e largura da página dentro da área disponível                                                                                 |
| Celulares de 390 e 320 pixels                   | Menu móvel, composição adaptada e ausência de rolagem horizontal após o ajuste da faixa decorativa                                            |
| Filtros Todos / Da panela / Grelhados / Saladas | Lista alterna entre os três pratos e a opção correspondente a cada categoria                                                                  |
| Consulta de um prato                            | Janela abre com o nome do prato nas observações                                                                                               |
| Quantidade e tipo de refeição                   | Alterações aparecem na mensagem preparada                                                                                                     |
| Abertura do WhatsApp                            | Página do WhatsApp reconheceu o restaurante no número `551938696000` e exibiu a mensagem de teste com tipo, quantidade e observações corretos |
| Fechar janela e tecla Escape                    | Janela fecha; o foco retorna ao botão que a abriu                                                                                             |
| Menu móvel                                      | Abre, fecha e se recolhe após a navegação                                                                                                     |
| Perguntas frequentes                            | Resposta de retirada abre ao selecionar a pergunta                                                                                            |
| Contatos                                        | Links de telefone, perfil e rota apontam para os destinos documentados                                                                        |
| Console observado                               | Sem erros ou avisos de execução na sessão conferida                                                                                           |

Nenhuma mensagem foi enviada ao restaurante. A validação do WhatsApp terminou na página com a mensagem preenchida; não foi acionado o envio no aplicativo.

## Limites desta revisão

A revisão usa o navegador disponível nesta sessão e não substitui testes em aparelhos físicos, Safari e demais navegadores. Não foi feita auditoria completa de conformidade WCAG. A tabela de pratos, os preços, o horário de abertura e as condições comerciais ainda dependem da confirmação do restaurante, conforme o README e a análise.

## Destaque do cardápio do dia

Após a confirmação do cliente de que há um cardápio diário, foram adicionados uma seção própria e acessos na abertura, na navegação e no rodapé. O botão da seção consulta o cardápio de hoje pelo WhatsApp. Foram conferidos o build, a navegação até `#cardapio-do-dia`, a mensagem e o número no link de consulta e a apresentação em desktop e celular de 390 pixels, sem rolagem horizontal.

## Cardápio no site e painel de edição

O destaque foi substituído por um cardápio com dados vindos da API. O backend armazena pratos e preços por data e mantém rascunhos privados. Nesta etapa, sete testes automatizados passaram, cobrindo autenticação, cookie HttpOnly/SameSite, origem e CSRF, encerramento de sessão, gravação e leitura persistente, publicação para visitantes sem login, validação monetária, conflito de revisão, rascunho separado da publicação, retirada reversível, virada de data em São Paulo e limite de tentativas de login.

A conferência no navegador usou um servidor isolado, com dados explicitamente identificados como demonstrativos. Foram cadastrados dois pratos, salvo um rascunho, publicada a lista, alterado um preço e marcado um item esgotado. O site exibiu os valores alterados e desabilitou o pedido do item esgotado. A consulta de um prato abriu o diálogo com seu nome e preço nas observações. Nenhuma mensagem foi enviada.

No celular de 390 pixels foram verificadas a prévia, as abas Editar/Prévia, a largura sem rolagem horizontal, a cópia do último cardápio e a programação para o dia seguinte. O agendamento preservou a publicação de hoje. Os preços fictícios não foram cadastrados no armazenamento da prévia principal.

O build de produção passou. A hospedagem ainda não foi definida, portanto não foi implantado o servidor em um provedor externo. As instruções de implantação e a necessidade de volume persistente estão em `docs/hospedagem.md`. O Dockerfile não foi executado por ausência do Docker neste ambiente.

## Reformulação com páginas próprias

A landing page foi reorganizada em Início (`/`), Cardápio (`/cardapio`), Nossa história (`/nossa-historia`), Marmitex (`/marmitex`) e Contato (`/contato`), com conteúdo separado em componentes de página. Os links carregam o endereço da página correspondente; o menu indica a página atual e as páginas internas têm caminho de navegação.

Oito testes passaram, incluindo o novo teste de abertura direta das páginas, títulos e descrições próprios no HTML, proteção de indexação do painel, normalização da barra final e resposta 404 para endereços inexistentes. Os testes anteriores do cardápio e da autenticação continuam passando.

No navegador foram conferidos o layout desktop de 1280 pixels, o menu e todas as páginas em 390 pixels e páginas internas em 320 pixels, sem rolagem horizontal nas telas verificadas. Também foram testados o recarregamento de `/cardapio`, a indicação da página atual, o redirecionamento do antigo `/#cardapio-do-dia`, a abertura do diálogo de pedido e o fechamento por Escape. A página de história não contém as seções da antiga landing page. A página inicial contém apenas apresentação e acessos às demais páginas.

O visual passou a usar fundo creme, verde oliva, títulos grandes, fotografia retangular e navegação compartilhada. A logo original, os dados comerciais, a API, os arquivos privados e os preços cadastrados não foram substituídos. O build passou e não foram observados erros de execução na navegação pública conferida.

## Aplicação da identidade visual

A revisão seguinte trouxe café escuro, dourado, creme e terracota, a partir da logo original e da captura das publicações fornecidas pelo cliente. A logo ganhou destaque no cabeçalho e no rodapé; foram adicionados talheres decorativos, molduras, uma faixa de tradição e mais presença das fotografias ilustrativas. O cardápio segue vindo da API e não recebeu pratos ou preços fictícios.

O build de produção passou. No navegador foram conferidas as cinco páginas em desktop e em 390 pixels, incluindo os links do menu móvel. Em 320 pixels foram conferidas Início, Cardápio e Contato. As larguras medidas ficaram dentro da área disponível; a abertura, as margens e a galeria também foram conferidas visualmente. A janela de pedido abriu e fechou por Escape, e não foram encontrados erros no console observado. A configuração temporária da largura foi removida ao finalizar.

O painel aberto pelo usuário não foi recarregado nem editado nesta revisão. O backend e os arquivos privados de dados não foram alterados.

## Mapa integrado e página de Bebidas

O mapa foi conferido no navegador: carregou o marcador e a ficha do Restaurante Independência na Av. Independência, 114, em Valinhos. A política de conteúdo permite o iframe de `https://www.google.com`, mantendo as demais restrições. Os botões de rota usam o endereço do restaurante, e o mapa permanece acompanhado de um link externo de acesso.

Foi adicionada a página `/bebidas`, com navegação no cabeçalho, no rodapé e na página inicial, título e descrição próprios. As quatro opções iniciais autorizadas pelo usuário aparecem sem preços ou estoque confirmado. A consulta de Sucos abriu a janela com tipo **Bebidas**, quantidade e observação correspondentes.

Uma instalação isolada em outra porta foi usada para conferir a publicação: duas bebidas fictícias apareceram com os preços de teste, o prato de comida ficou fora da página de Bebidas e a bebida esgotada teve o pedido desabilitado. Pedir uma bebida preencheu o tipo, o nome e o preço na janela. Esses dados não foram cadastrados no armazenamento principal, e nenhuma mensagem foi enviada.

O build de produção e os oito testes automatizados passaram, incluindo abertura direta de todas as seis páginas e metadados. Início e Bebidas foram conferidos em desktop e em 390 e 320 pixels, com largura dentro da área disponível. O mapa também carregou no celular; a configuração de largura foi removida ao terminar. Não foram observados erros de execução nas páginas verificadas. A prévia local foi reiniciada para carregar a nova rota e a permissão de iframe; o painel do usuário não foi recarregado ou editado.
