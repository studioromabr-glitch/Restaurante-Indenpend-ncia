# Hospedar o site com o painel

O projeto usa React no frontend e um servidor Node.js/Express para o painel e o cardápio compartilhado. A hospedagem precisa executar Node.js 24 ou superior e oferecer um diretório persistente. O provedor ainda não foi escolhido nesta entrega.

## Configuração de produção

| Variável                                              | Uso                                                                        |
| ----------------------------------------------------- | -------------------------------------------------------------------------- |
| `NODE_ENV=production`                                 | Ativa cookies seguros e exige uma origem HTTPS válida                      |
| `PUBLIC_ORIGIN=https://dominio-do-restaurante.com.br` | Origem pública exata, sem barra final, usada na validação de solicitações  |
| `ADMIN_PASSWORD`                                      | Senha exclusiva de 12 a 256 caracteres, definida como segredo no provedor  |
| `DATA_DIR`                                            | Diretório persistente e privado, fora de `dist`                            |
| `HOST=0.0.0.0`                                        | Escuta no endereço fornecido pela hospedagem                               |
| `PORT`                                                | Porta da aplicação; padrão local 4173                                      |
| `TRUST_PROXY=1`                                       | Usar somente quando houver exatamente um proxy confiável antes do servidor |

O servidor recusa iniciar em produção sem origem HTTPS. Sem senha no ambiente, ele aceita um hash previamente provisionado em `DATA_DIR/admin-password.json`; não gera acesso aleatório automaticamente em produção.

## Processo de publicação

```sh
npm ci
npm run build
npm start
```

Encaminhe o domínio HTTPS para a aplicação. O mesmo processo atende `/`, `/admin`, os arquivos estáticos e `/api`. Uma rota isolada servindo somente `dist` não fornece o painel nem os pratos publicados.

Depois da implantação, entre no painel, cadastre o cardápio real e publique. Alterar pratos não exige um novo build ou commit no Git.

## Dados e backups

Execute uma única instância por diretório de dados. A persistência usa JSON com gravação em arquivo temporário, sincronização e troca atômica. Uma revisão protege contra sobrescrita por janelas antigas dentro dessa instância.

Monte `DATA_DIR` em um disco/volume persistente para que uma atualização da aplicação não apague os cardápios. Defina backups periódicos dos dados. Não monte esse diretório como pasta pública, não o inclua na imagem Docker e não o envie ao repositório.

Para backup consistente com a aplicação em uso, copie `menus.json` já gravado; ele é trocado atomicamente. Também guarde o hash de acesso quando a senha for provisionada por arquivo. A perda das sessões após um reinício é esperada e pede apenas novo login.

Esta configuração não atende um filesystem descartável de funções serverless. Caso a escolha seja Vercel ou uma plataforma semelhante, será necessário adaptar a persistência e a autenticação a um serviço compartilhado antes da publicação. Não use `localStorage` como substituto para compartilhar o cardápio entre visitantes.

## Docker opcional

O Dockerfile inclui o site compilado, a API e os módulos compartilhados e executa com usuário sem privilégios. O diretório `/app/data` deve ser um volume persistente gravável pelo usuário `node`. Forneça as variáveis de produção pelo ambiente do provedor, sem gravar segredos no Dockerfile.

O Dockerfile foi preparado para implantação, mas não foi construído nesta sessão porque o Docker não está instalado no ambiente disponível. O build Vite e os testes da API foram executados diretamente no Node.js.
