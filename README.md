# Explora Paris

[![CI](https://github.com/mrmutthy/guia-turistico/actions/workflows/ci.yml/badge.svg)](https://github.com/mrmutthy/guia-turistico/actions/workflows/ci.yml)
[![Monitoramento](https://github.com/mrmutthy/guia-turistico/actions/workflows/monitor.yml/badge.svg)](https://github.com/mrmutthy/guia-turistico/actions/workflows/monitor.yml)

**Aplicação publicada:** [Explora Paris](https://guia-turistico-ecru.vercel.app/).

Guia turístico de Paris, França, desenvolvido como uma Single Page Application (SPA) para o trabalho de Integração Contínua. A aplicação utiliza React com JavaScript, interface responsiva, dados locais e um processo automatizado de segurança, qualidade, testes, build, deploy e monitoramento. Sem TypeScript, backend ou Docker.

## 1. Sobre o projeto

O objetivo é evoluir uma aplicação pequena junto com um processo de qualidade, segurança, build, entrega e monitoramento. A cidade inicial é Paris; o conteúdo pode ser substituído ou ampliado no arquivo de dados.

## 2. Serviço proposto

Um guia em português para descobrir atrações e guardar lugares de interesse. A área de parceiros demonstra uma possibilidade de monetização, sem anúncios reais.

## 3. Funcionalidades

- Seis atrações de Paris com descrição, bairro e categoria.
- Busca por nome, bairro ou descrição, sem diferenciar acentos e maiúsculas.
- Filtro por categoria combinado com busca e favoritos.
- Detalhes expansíveis com endereço, dica e links externos.
- Favoritos persistidos no `localStorage` do navegador, sem cadastro.
- Estado vazio, limpeza de filtros e aviso quando o armazenamento estiver bloqueado.
- Layout responsivo, rótulos nos campos e foco visível para navegação por teclado.

O conteúdo é demonstrativo, com texto editorial. Não há preços ou horários atualizados nem integração com uma API de turismo. Confira as fontes oficiais antes de viajar. Os favoritos são específicos deste navegador e podem ser apagados ao limpar seus dados.

## 4. Tecnologias e execução local

- React com JavaScript e JSX.
- Vite para desenvolvimento e build.
- CSS sem framework visual.
- Vitest, React Testing Library e jsdom para testes.
- Runner nativo do Node.js para testes de empacotamento do deploy e configuração do monitor.
- ESLint e eslint-plugin-security para qualidade e SAST.
- Playwright com Chromium para monitorar a aplicação publicada em navegador real.
- GitHub Actions para CI/CD e monitoramento; Vercel para hospedagem.

Instale o Node.js 24 LTS com npm. Na pasta do projeto:

```powershell
cd C:\sistem\guia-turistico
npm ci
npm run dev
```

Abra a URL indicada no terminal (normalmente `http://127.0.0.1:5173`). Para encerrar, pressione `Ctrl+C`. Se o PowerShell bloquear o script `npm.ps1`, use `npm.cmd` nos mesmos comandos.

## 5. Arquitetura

```text
.github/workflows/
  ci.yml                         # Segurança, qualidade, testes, build e deploy
  monitor.yml                    # Verificação periódica da aplicação publicada
public/images/                   # Fotografias servidas pela aplicação
scripts/
  deploy-vercel.mjs               # Publicação do artefato aprovado pela API da Vercel
  deploy-vercel.check.mjs         # Testes do empacotamento do deploy
  monitor.mjs                    # Health check funcional com Playwright
  monitor.check.mjs              # Testes de configuração e restrição da URL
src/
  App.jsx                        # Estado da busca, filtros e favoritos
  main.jsx                       # Inicialização do React
  styles.css                     # Estilos e regras responsivas
  components/GuidePage.jsx        # Composição visual da página
  components/AttractionCard.jsx   # Cartão e detalhes de uma atração
  components/Icon.jsx             # Ícones em SVG
  data/attractions.json           # Conteúdo local do guia
  data/photo-credits.json         # Fontes, autores e licenças das fotografias
  utils/attractions.js            # Busca e filtros
  utils/favorites.js              # Persistência dos favoritos
  test/setup.js                  # Preparação dos testes da aplicação
```

Para adicionar um lugar, inclua um objeto em `src/data/attractions.json` com um `id` exclusivo. As categorias e contagens são calculadas a partir dos dados.

### Interface e fotografias

O visual usa azul profundo e coral, títulos com fonte serifada do sistema, capa fotográfica e cartões com imagens locais. `App.jsx` gerencia os filtros/favoritos; `components/GuidePage.jsx` compõe a página, `AttractionCard.jsx` apresenta cada atração e `Icon.jsx` reúne os ícones em SVG. O CSS possui layouts para computador, tablet e celular, foco visível e respeito à preferência de movimento reduzido.

As imagens são servidas por `public/images/`, sem depender de carregamento em um domínio externo. A capa é de Chris Karidis / Unsplash, sob a licença Unsplash; as fotos das atrações são do Wikimedia Commons, com autores, fontes e licenças em `src/data/photo-credits.json`. Os créditos também podem ser consultados no rodapé da aplicação. As imagens são apresentadas com recorte de enquadramento por CSS, e as licenças individuais permanecem indicadas.

Busca, categorias, detalhes, mapas e favoritos mantêm o mesmo funcionamento; os elementos consultados pelo monitor de produção foram preservados. O build com as fotografias também é verificado contra o limite de 4 MiB do payload inline de deploy.

## 6. Estratégia de branches e versionamento

Repositório: [mrmutthy/guia-turistico](https://github.com/mrmutthy/guia-turistico). O acesso é privado nesta etapa; conceder acesso ao professor quando necessário.

`main` concentra versões estáveis; mudanças são desenvolvidas em branches curtas (`feat/busca`, `ci/github-actions`, `fix/favoritos`) e integradas por Pull Requests. O CI valida todo PR destinado à `main` e executa novamente após um push na `main`. Usar versões `0.x.y` durante o desenvolvimento e uma tag `v1.0.0` na entrega final.

A versão declarada atualmente em `package.json` é `0.1.0`. A tag `v1.0.0` é uma recomendação de fechamento para quando as alterações finais forem concluídas; ela ainda não foi criada.

Exemplo de início de uma mudança:

```powershell
git switch main
git pull --ff-only
git switch -c feat/nova-atracao
```

Após editar e validar, criar um commit e enviar a branch com `git push -u origin feat/nova-atracao`; abrir o PR no GitHub e conferir os checks **Segurança das dependências, código e secrets** e **Qualidade, testes e build**. O workflow reprova versões inválidas, mas a exigência de aprovação no merge depende de uma regra de proteção da branch configurada separadamente no GitHub. Não confundir a falha do CI com proteção automática da `main`.

Nesta configuração, o repositório é privado e a conta usa GitHub Free. A [documentação do GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) limita a proteção de branches em repositórios privados aos planos compatíveis; por isso, não foi ativada uma regra obrigatória de merge. O CI continua reprovando falhas e impedindo a geração do artefato aprovado. No fluxo de trabalho, integrar somente PRs com o check aprovado.

## 7. Pipeline CI/CD

Workflow: [`.github/workflows/ci.yml`](.github/workflows/ci.yml). Executa em `ubuntu-latest`, com Node.js 24 definido em `.nvmrc`, nos eventos de push em `main`, Pull Request para `main` e execução manual (**Actions → CI → Run workflow**, após o workflow estar na branch padrão).

Fluxo implementado:

```text
Commit/PR → Dependências + SAST + Secrets → Lint → Testes + cobertura ≥ 80% → Build → Artefatos
Push na main → etapas acima aprovadas → Deploy do artefato na Vercel
```

- O job `security` instala as dependências com `npm ci --ignore-scripts`, verifica dependências, executa SAST e procura secrets no histórico Git.
- O job `quality-and-build` depende de `security` com `needs: security`. Uma falha de segurança impede o início do job de qualidade e build.
- `npm ci --ignore-scripts` instala as versões do lockfile, falha se ele estiver incompatível com `package.json` e não executa scripts de instalação das dependências.
- `npm run lint -- --max-warnings=0` reprova erros e avisos de lint.
- `npm run test:coverage` reprova testes com falha ou cobertura abaixo do limite.
- `npm run test:deploy` verifica o empacotamento e a preservação dos bytes do build.
- `npm run test:monitor` verifica a URL padrão e as restrições de configuração do monitor.
- `npm run build` gera `dist/` somente após as validações anteriores.
- O build aprovado e o relatório de cobertura são armazenados por 14 dias na execução do Actions. Quando disponível, o relatório de cobertura também é preservado após uma falha, para diagnóstico; isso não aprova o job.
- Os jobs de validação têm timeout de 15 minutos. Execuções antigas de PR são canceladas quando o PR muda. Na `main`, uma execução em andamento não é cancelada por um novo push, evitando interromper uma publicação iniciada.

As actions oficiais estão fixadas por SHA de commit, com a versão documentada ao lado. O `GITHUB_TOKEN` dos jobs tem apenas `contents: read`, e o checkout não mantém credenciais de escrita. Os jobs de segurança, qualidade e testes não precisam de tokens pessoais; a etapa de deploy utiliza separadamente o secret `VERCEL_TOKEN` para publicar na Vercel.

O job `deploy` depende de `quality-and-build`, que depende de `security`. Executa somente em push na `main` ou execução manual na `main`; Pull Requests validam o código e não publicam. Baixa o artefato `guia-turistico-<SHA>` desta execução e envia os arquivos à API da Vercel, sem outro build. A credencial de publicação só é disponibilizada à etapa de deploy.

**Configuração externa concluída:** equipe da Vercel identificada por `VERCEL_TEAM_SLUG` e credencial cadastrada como secret `VERCEL_TOKEN` no GitHub. Sem essa credencial, o deploy falha com uma mensagem explícita. O monitoramento periódico é um workflow separado, descrito na seção 13.

## 8. Testes automatizados

```powershell
npm test
npm run test:watch
npm run test:coverage
npm run test:deploy
npm run test:monitor
```

O CI executa **17 testes automatizados**, organizados em três grupos:

| Grupo | Quantidade | Comando | O que verifica |
| --- | --- | --- | --- |
| Aplicação | 11 | `npm test` ou `npm run test:coverage` | Busca, filtros combinados, detalhes, links, persistência dos favoritos, dados inválidos e armazenamento bloqueado |
| Empacotamento do deploy | 3 | `npm run test:deploy` | Arquivos e bytes do build, ausência de arquivos externos e falhas de configuração |
| Configuração do monitor | 3 | `npm run test:monitor` | URL padrão, restrição ao domínio do guia e rejeição de credenciais/parâmetros |

Os testes da aplicação usam React Testing Library com jsdom. O relatório HTML fica em `coverage/index.html`; o limite mínimo é **80% para linhas, funções, instruções e branches**, aplicado aos arquivos da aplicação selecionados em `vite.config.js`. Os seis testes dos scripts usam o runner nativo do Node.js e não integram esse relatório de cobertura.

A verificação em navegador real já existe no workflow **Monitoramento**: o Chromium acessa a versão publicada e verifica HTTP, renderização, busca e limpeza dos filtros. Ela é executada após o deploy, pelo agendamento ou manualmente, conforme a seção 13; não é necessária para rodar os três grupos de testes de código/configuração acima.

## 9. Qualidade de código

```powershell
npm run lint
npm run lint -- --max-warnings=0
```

ESLint verifica problemas de JavaScript e uso de Hooks. Não há verificação de tipos TypeScript porque o projeto utiliza JavaScript.

## 10. Segurança

O frontend e sua execução local não exigem credenciais ou variáveis de ambiente. A publicação pelo GitHub Actions utiliza o secret `VERCEL_TOKEN` e a variável `VERCEL_TEAM_SLUG`, conforme a seção 12. O monitoramento não recebe esse secret. `.env`, `.vercel` e arquivos gerados estão no `.gitignore`. O lockfile registra as versões instaladas para permitir `npm ci`.

O job de segurança usa três ferramentas gratuitas, executadas no runner, sem serviços de assinatura, conta adicional ou Docker:

| Verificação | Ferramenta e justificativa | Critério de reprovação |
| --- | --- | --- |
| Dependências (SCA) | [`npm audit`](https://docs.npmjs.com/cli/commands/npm-audit/), integrado ao gerenciador já utilizado; inclui dependências de desenvolvimento | Vulnerabilidade alta/crítica ou erro na consulta ao registro |
| Código (SAST) | ESLint com [`eslint-plugin-security`](https://github.com/eslint-community/eslint-plugin-security) e regras adicionais para JavaScript/React; analisa a árvore sintática sem executar a aplicação | Qualquer aviso ou erro nas regras de segurança |
| Secrets | CLI do [`Gitleaks`](https://github.com/gitleaks/gitleaks), executada diretamente para analisar o histórico Git completo | Qualquer possível secret detectado ou erro de execução |

**Dependências:** `npm audit --audit-level=high --include=dev` consulta os avisos conhecidos no registro npm. Achados baixos/moderados permanecem no relatório para avaliação; altos/críticos reprovam o job. A consulta precisa de acesso à Internet e envia ao registro informações das dependências. O comando não aplica correções automaticamente.

**SAST:** a configuração `eslint.security.config.js` analisa os arquivos JavaScript/JSX em `src/`, incluindo os testes, e os scripts `.mjs` em `scripts/`. Aplica as regras recomendadas do plugin e bloqueia `eval`, execução dinâmica de strings, `new Function`, URLs `javascript:`, `dangerouslySetInnerHTML` e inserção direta de HTML no DOM. A escolha reaproveita o ESLint e permite executar a mesma análise no Windows e no CI. É uma análise sintática com regras delimitadas; possíveis falsos positivos precisam de avaliação, e uma aprovação não comprova ausência de todas as vulnerabilidades.

**Secrets:** o checkout usa `fetch-depth: 0`, e `gitleaks git . --log-opts="--all"` examina os commits de todas as referências baixadas. O binário está fixado na versão `8.30.1`; o CI verifica o SHA-256 esperado antes de executá-lo. `--redact=100` oculta valores detectados em logs e relatórios. Não foram adicionadas credenciais reais ou tokens de demonstração ao histórico.

**Relatórios:** o artefato `seguranca-<SHA>` guarda `npm-audit.json`, `sast.json` e `gitleaks.json` por 14 dias. Em caso de falha, são armazenados os relatórios que chegaram a ser gerados; as etapas seguintes não executam. Os detalhes podem ser consultados em **Actions → execução → Artifacts**. A detecção reprova o CI e bloqueia o build aprovado, respeitando a limitação de proteção de merge explicada na seção 6.

Para reproduzir as verificações de dependências e código no Windows:

```powershell
npm.cmd run security:dependencies
npm.cmd run security:code
```

O Gitleaks é uma CLI separada, instalada automaticamente pelo workflow; não precisa ser instalado no PC para o CI funcionar. Se instalado localmente na mesma versão:

```powershell
gitleaks git . --log-opts="--all" --redact=100 --exit-code=1
```

**Cadeia de suprimentos:** lockfile versionado, instalação sem lifecycle scripts no CI, actions oficiais fixadas por SHA, checksum fixo do scanner, token somente de leitura e credenciais não persistidas no checkout. Atualizações das ferramentas devem passar por PR e repetir os checks.

O token de publicação já está cadastrado nos secrets do GitHub e deve permanecer fora do código e dos artefatos. Variáveis `VITE_*` são públicas no frontend e não devem conter segredos. Caso um secret real seja detectado, revogá-lo no serviço de origem; removê-lo somente do arquivo atual não o remove do histórico.

## 11. Build e artefatos

```powershell
npm run build
npm run preview
```

`npm run build` executa o Vite e produz `dist/`:

```text
dist/
  index.html             # Documento de entrada da SPA
  assets/
    index-<hash>.js       # Código compilado da aplicação
    index-<hash>.css      # Estilos compilados
  images/                # Fotografias copiadas de public/images/
```

Os nomes com hash variam conforme o conteúdo do build. `npm run preview` permite verificar a saída localmente. `dist/` não é versionado: é produzido na etapa **Gerar build de produção**, após segurança, lint e testes aprovados, e armazenado como artefato `guia-turistico-<SHA>`, associado ao commit validado. Os relatórios de cobertura e segurança são artefatos separados, `cobertura-<SHA>` e `seguranca-<SHA>`.

Para baixar: abrir **Actions → CI → execução → Artifacts** e selecionar o arquivo desejado. O download exige login e acesso ao repositório privado. O deploy baixa esse mesmo artefato em `dist/`; não utiliza uma segunda compilação ou a saída de outro workflow.

## 12. Deploy

Destino escolhido: **Vercel**. O Vite compila a aplicação no CI; a Vercel recebe somente os arquivos estáticos aprovados de `dist/`.

O script `scripts/deploy-vercel.mjs` utiliza a [API oficial de deployments](https://vercel.com/docs/rest-api/deployments/create-a-new-deployment) com o Node.js 24, sem bibliotecas adicionais. O primeiro deploy cria o projeto `guia-turistico` na equipe configurada se ele ainda não existir; os seguintes usam o mesmo projeto. O projeto publica arquivos estáticos com comandos de instalação/build vazios, porque a compilação já ocorreu no GitHub Actions.

Configuração em **GitHub → Settings → Secrets and variables → Actions**:

| Tipo | Nome | Valor |
| --- | --- | --- |
| Repository secret | `VERCEL_TOKEN` | Token criado na Vercel com acesso à equipe do projeto. Nunca colocar o valor no README ou no chat. |
| Repository variable | `VERCEL_TEAM_SLUG` | `mrmutthys-projects`, correspondente à equipe confirmada no dashboard. |
| Repository variable opcional | `VERCEL_ORG_ID` | ID da equipe; se definido, dispensa a busca pelo slug. |
| Repository variable opcional | `VERCEL_PROJECT_ID` | ID de um projeto já existente; se definido, o script exige encontrá-lo nessa equipe e não cria outro. |

Criar o token em [Vercel → Account settings → Tokens](https://vercel.com/account/tokens), escolher a equipe correspondente e uma expiração adequada. Copiar diretamente para o secret do GitHub. O token fica somente no secret e é passado por variável de ambiente à etapa de publicação; não é colocado nos arquivos enviados à Vercel. O nome da equipe e os IDs não são credenciais.

O arquivo `vercel.json` desativa os deployments automáticos por integração Git para evitar uma publicação paralela antes dos checks. Este fluxo não exige conectar o repositório à integração Git da Vercel. A publicação é feita pelo GitHub Actions após a integração do PR à `main`. A URL aparece nos logs da etapa e no resumo da execução quando a API confirma o estado `READY`.

O script só envia arquivos dentro de `dist/`, rejeita links simbólicos e limita o payload inline a 4 MiB, suficiente para a versão inicial. Se o projeto crescer, adaptar o envio para a API de upload por arquivo. `npm run test:deploy` executa três testes locais que conferem a preservação do build, a ausência de arquivos externos e as falhas de configuração. Esses testes não publicam nem usam tokens.

O SAST também cobre `scripts/*.mjs`. Há exceções pontuais documentadas para operações de arquivos cujos caminhos são gerados pelo build, pelo runner ou pelos próprios testes; as demais regras permanecem ativas.

**Publicado em 28/11/2026:** [guia-turistico-ecru.vercel.app](https://guia-turistico-ecru.vercel.app/). A [primeira execução completa de CI/CD](https://github.com/mrmutthy/guia-turistico/actions/runs/46151666228) aprovou segurança, qualidade/testes/build e publicação. Foram verificados acesso HTTP 200 sem autenticação, carregamento dos arquivos JavaScript/CSS e funcionamento da busca no navegador. A aplicação usa uma página com âncoras, sem rotas que exijam regras adicionais de reescrita.

## 13. Monitoramento e observabilidade

Workflow: [`.github/workflows/monitor.yml`](.github/workflows/monitor.yml), disponível em [Actions → Monitoramento](https://github.com/mrmutthy/guia-turistico/actions/workflows/monitor.yml).

Evidências verificadas em 28/11/2026:

- [Execução automática após o deploy: aplicação disponível e busca funcional](https://github.com/mrmutthy/guia-turistico/actions/runs/46152541294).
- [Execução aprovada após a atualização visual do guia](https://github.com/mrmutthy/guia-turistico/actions/runs/46154004497).
- [Demonstração de indisponibilidade: HTTP 404 nas três tentativas e job reprovado](https://github.com/mrmutthy/guia-turistico/actions/runs/46152452763). A falha foi provocada somente pelo caminho inexistente; a página principal continuou publicada.

As execuções armazenaram o artefato de diagnóstico. O agendamento está ativo; as verificações automáticas acima foram disparadas por `workflow_run` após o CI/deploy, e a demonstração de falha por `workflow_dispatch`.

Na conferência de 28/11/2026, ainda não havia execução com o evento `schedule` no histórico. Antes da entrega, confirmar o primeiro disparo pelo cron e registrar seu link; as evidências acima já comprovam as verificações após deploy e a identificação de falha, mas não devem ser apresentadas como execuções disparadas pelo cron.

O monitor acessa a aplicação já publicada; ele não gera build nem publica outra versão. Utiliza Playwright com Chromium em um contexto novo, sem login, cookies salvos ou token da Vercel. A URL padrão é [guia-turistico-ecru.vercel.app](https://guia-turistico-ecru.vercel.app/).

Execuções automáticas:

- A cada seis horas: **00h17, 06h17, 12h17 e 18h17 no horário de Brasília**. O cron `17 3,9,15,21 * * *` usa UTC.
- Após um CI bem-sucedido na `main`, iniciado por push ou execução manual, quando o deploy já foi concluído.
- Manualmente em **Actions → Monitoramento → Run workflow**, usando a branch `main`.

O [agendamento do GitHub](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) usa a branch padrão e pode sofrer atrasos em períodos de carga. Este é um monitor periódico para o projeto acadêmico; o horário de execução não é uma garantia de detecção imediata. As execuções usam os minutos de Actions disponíveis no plano da conta.

Em cada verificação, `scripts/monitor.mjs`:

1. Abre a URL pública e exige HTTP 200.
2. Confere o título, a seção de atrações e o Louvre renderizados pelo React.
3. Pesquisa `louvre`, exige exatamente um resultado e verifica a atração esperada.
4. Limpa os filtros e exige o retorno da lista inicial.
5. Confere se ocorreram erros de JavaScript na página.

Em caso de falha, tenta novamente até **três tentativas**, com cinco segundos entre elas. Se alguma tentativa passar, o job termina aprovado e o relatório mantém o histórico das anteriores. Se todas falharem, o script encerra com código diferente de zero e o workflow fica vermelho. Falhas de configuração/instalação também reprovam a execução.

Como consultar o resultado:

- **Histórico do Actions:** cada execução tem status aprovado/reprovado e logs das tentativas.
- **Resumo da execução:** disponibilidade/funcionamento, URL, data/hora em UTC e número de tentativas.
- **Artefato `monitoramento-<ID da execução>`**, guardado por 14 dias: `result.json` com diagnóstico e capturas de tela das falhas, quando o navegador conseguir produzi-las. Uma falha na instalação do navegador pode ocorrer antes de haver relatório; nesse caso, consultar o log da etapa reprovada.

O workflow possui `contents: read`, não recebe secrets e tem timeout de oito minutos. O gatilho `workflow_run` utiliza o código da `main`, ignora CI de PRs e não executa código ou artefatos fornecidos por outra execução. Os três testes de `npm run test:monitor` verificam a URL padrão, a restrição ao domínio do guia e a rejeição de credenciais/parâmetros. O CI também executa esses testes antes do build.

Para demonstrar indisponibilidade sem tirar a aplicação do ar, executar manualmente com a URL `https://guia-turistico-ecru.vercel.app/monitoramento-indisponivel`. O caminho não existe e deve reprovar o monitor. Depois executar com a URL padrão e comparar os resultados. A opção de URL aceita somente o domínio HTTPS deste guia e não permite credenciais, parâmetros ou fragmentos.

Para reproduzir no PC, depois de instalar as dependências:

```powershell
npm.cmd exec -- playwright install chromium
npm.cmd run monitor
```

No Linux do Actions, `npm run monitor:install` instala também as dependências do sistema. Não é necessário instalar o navegador no PC para o monitor agendado funcionar. Não há criação automática de Issues ou serviço externo de notificações; consultar o Actions e as preferências de notificações da própria conta GitHub.

## 14. Docker

Não utilizado, conforme o escopo escolhido. É bônus opcional no enunciado.

## 15. Evidências e próximos passos

Consultar o histórico em [Pull Requests](https://github.com/mrmutthy/guia-turistico/pulls?q=is%3Apr) e as execuções em [GitHub Actions](https://github.com/mrmutthy/guia-turistico/actions/workflows/ci.yml). Acesso restrito aos colaboradores do repositório.

- [PR #1: configuração do CI](https://github.com/mrmutthy/guia-turistico/pull/1).
- [Primeira execução aprovada, com build e relatório de cobertura](https://github.com/mrmutthy/guia-turistico/actions/runs/46149379380).
- [Falha controlada: teste reprovado e build ignorado](https://github.com/mrmutthy/guia-turistico/actions/runs/46149458416).
- [PR #2: verificações de segurança](https://github.com/mrmutthy/guia-turistico/pull/2).
- [Falha controlada de SAST: job de build bloqueado](https://github.com/mrmutthy/guia-turistico/actions/runs/46150189288).
- [PR #3: integração do deploy na Vercel](https://github.com/mrmutthy/guia-turistico/pull/3).
- [Execução completa aprovada, incluindo o deploy na Vercel](https://github.com/mrmutthy/guia-turistico/actions/runs/46151666228).
- [PR #5: monitoramento periódico e funcional](https://github.com/mrmutthy/guia-turistico/pull/5).
- [Monitoramento automático aprovado após o deploy](https://github.com/mrmutthy/guia-turistico/actions/runs/46152541294).
- [Monitoramento reprovado na demonstração controlada de HTTP 404](https://github.com/mrmutthy/guia-turistico/actions/runs/46152452763).
- [PR #7: atualização visual do guia](https://github.com/mrmutthy/guia-turistico/pull/7).
- [CI/CD aprovado da versão com o novo visual](https://github.com/mrmutthy/guia-turistico/actions/runs/46153927150).
- [Monitoramento aprovado da versão com o novo visual](https://github.com/mrmutthy/guia-turistico/actions/runs/46154004497).

Na branch do PR, uma alteração temporária fez o teste esperar sete atrações, quando o guia contém seis. A execução falhou na etapa de testes e ignorou tanto o build quanto o upload do build. O teste foi restaurado antes da integração à `main`; o histórico das execuções permite comparar a falha com a correção.

Os detectores de SAST foram verificados localmente com amostras inseguras de execução dinâmica, HTML e regex; uma amostra React segura foi aprovada. O Gitleaks também reprovou uma amostra sintética criada fora do repositório, sem uso de credenciais reais.

No PR #2, uma função não importada contendo `new Function` provocou a reprovação do SAST. O job inteiro de qualidade e build foi ignorado, comprovando a dependência de segurança. O arquivo de demonstração foi removido antes da integração; nenhum secret foi usado nessa demonstração.

O monitoramento periódico está implementado no workflow separado. Para concluir a entrega:

- [ ] Preparar e gravar o vídeo, mostrando a aplicação, um PR, os checks aprovados, uma falha bloqueando o build, o artefato utilizado no deploy e o monitoramento disponível/indisponível.
- [ ] Explicar no vídeo as ferramentas escolhidas, os arquivos do build e a diferença entre validar uma versão nova (CI/CD) e verificar a versão já publicada (monitoramento).
- [ ] Garantir que o professor consiga consultar o repositório privado, os PRs, as execuções e os artefatos.
- [ ] Confirmar uma execução do evento `schedule` e acrescentar sua evidência à seção 13.

Como fechamento recomendado, definir a versão final e criar a tag `v1.0.0` quando as alterações forem encerradas. Salvar os relatórios e as capturas importantes antes de expirarem: os artefatos de build, cobertura, segurança e monitoramento têm retenção de 14 dias. A duração, o formato e o prazo do vídeo devem seguir as orientações do professor; não foram especificados no enunciado recebido para este projeto.
