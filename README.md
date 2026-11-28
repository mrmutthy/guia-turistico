# Explora Paris

[![CI](https://github.com/mrmutthy/guia-turistico/actions/workflows/ci.yml/badge.svg)](https://github.com/mrmutthy/guia-turistico/actions/workflows/ci.yml)

Guia turístico de Paris, França, desenvolvido como uma Single Page Application (SPA) para o trabalho de Integração Contínua. A aplicação tem interface simples, dados locais, testes e um pipeline de CI. Sem TypeScript, backend ou Docker.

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
- ESLint para análise estática e regras de React Hooks.

Instale o Node.js 24 LTS com npm. Na pasta do projeto:

```powershell
cd C:\sistem\guia-turistico
npm ci
npm run dev
```

Abra a URL indicada no terminal (normalmente `http://127.0.0.1:5173`). Para encerrar, pressione `Ctrl+C`. Se o PowerShell bloquear o script `npm.ps1`, use `npm.cmd` nos mesmos comandos.

## 5. Arquitetura

```text
src/
  App.jsx                       # Estado, filtros e composição da página
  main.jsx                      # Inicialização do React
  styles.css                    # Estilos e regras responsivas
  components/AttractionCard.jsx # Cartão e detalhes de uma atração
  data/attractions.json         # Conteúdo local do guia
  utils/attractions.js          # Busca e filtros
  utils/favorites.js            # Persistência dos favoritos
  test/setup.js                 # Preparação do ambiente de testes
```

Para adicionar um lugar, inclua um objeto em `src/data/attractions.json` com um `id` exclusivo. As categorias e contagens são calculadas a partir dos dados.

## 6. Estratégia de branches e versionamento

Repositório: [mrmutthy/guia-turistico](https://github.com/mrmutthy/guia-turistico). O acesso é privado nesta etapa; conceder acesso ao professor quando necessário.

`main` concentra versões estáveis; mudanças são desenvolvidas em branches curtas (`feat/busca`, `ci/github-actions`, `fix/favoritos`) e integradas por Pull Requests. O CI valida todo PR destinado à `main` e executa novamente após um push na `main`. Usar versões `0.x.y` durante o desenvolvimento e uma tag `v1.0.0` na entrega final.

Exemplo de início de uma mudança:

```powershell
git switch main
git pull --ff-only
git switch -c feat/nova-atracao
```

Após editar e validar, criar um commit e enviar a branch com `git push -u origin feat/nova-atracao`; abrir o PR no GitHub e conferir o check **Qualidade, testes e build**. O workflow reprova versões inválidas, mas a exigência de aprovação no merge depende de uma regra de proteção da branch configurada separadamente no GitHub. Não confundir a falha do CI com proteção automática da `main`.

Nesta configuração, o repositório é privado e a conta usa GitHub Free. A [documentação do GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) limita a proteção de branches em repositórios privados aos planos compatíveis; por isso, não foi ativada uma regra obrigatória de merge. O CI continua reprovando falhas e impedindo a geração do artefato aprovado. No fluxo de trabalho, integrar somente PRs com o check aprovado.

## 7. Pipeline CI/CD

Workflow: [`.github/workflows/ci.yml`](.github/workflows/ci.yml). Executa em `ubuntu-latest`, com Node.js 24 definido em `.nvmrc`, nos eventos de push em `main`, Pull Request para `main` e execução manual (**Actions → CI → Run workflow**, após o workflow estar na branch padrão).

Fluxo implementado:

```text
Commit/PR → npm ci → ESLint → Testes + cobertura ≥ 80% → Build → Artefatos
```

- `npm ci` instala exatamente as versões do lockfile e falha se ele estiver incompatível com `package.json`.
- `npm run lint -- --max-warnings=0` reprova erros e avisos de lint.
- `npm run test:coverage` reprova testes com falha ou cobertura abaixo do limite.
- `npm run build` gera `dist/` somente após as validações anteriores.
- O build aprovado e o relatório de cobertura são armazenados por 14 dias na execução do Actions. Quando disponível, o relatório de cobertura também é preservado após uma falha, para diagnóstico; isso não aprova o job.
- O workflow tem timeout de 15 minutos e cancela uma execução antiga quando uma nova atualização chega à mesma branch/PR.

As actions oficiais estão fixadas por SHA de commit, com a versão documentada ao lado. O token do job tem apenas `contents: read`; não são necessários secrets pessoais para este CI. O checkout não mantém credenciais de escrita.

**Ainda pendentes:** verificações específicas de segurança, deploy na Vercel e monitoramento. O deploy de produção deverá depender do sucesso das validações; este workflow ainda não publica a aplicação.

## 8. Testes automatizados

```powershell
npm test
npm run test:watch
npm run test:coverage
```

Os testes verificam busca, filtros combinados, detalhes, links, favoritos após remontagem, dados salvos inválidos e armazenamento bloqueado. O relatório HTML de cobertura é gerado em `coverage/index.html`. O limite mínimo é **80% para linhas, funções, instruções e branches**, definido em `vite.config.js` e aplicado localmente e no CI. Estes testes usam um DOM simulado; testes em navegador real serão acrescentados conforme a etapa de entrega exigir.

## 9. Qualidade de código

```powershell
npm run lint
npm run lint -- --max-warnings=0
```

ESLint verifica problemas de JavaScript e uso de Hooks. Não há verificação de tipos TypeScript porque o projeto utiliza JavaScript.

## 10. Segurança

Esta base não exige credenciais ou variáveis de ambiente. `.env`, `.vercel` e arquivos gerados estão no `.gitignore`. O lockfile registra as versões instaladas para permitir `npm ci`.

**Pendente:** análise automatizada de dependências, SAST, secret scanning e práticas de segurança da cadeia de suprimentos no pipeline. Tokens futuros devem ficar nos secrets do GitHub, nunca no código. Variáveis `VITE_*` são públicas no frontend e não devem conter segredos.

## 11. Build e artefatos

```powershell
npm run build
npm run preview
```

`npm run build` produz `dist/`, com `index.html` e arquivos JavaScript/CSS em `assets/`. `npm run preview` permite verificar esse build localmente. `dist/` não é versionado; o CI o produz e armazena como artefato `guia-turistico-<SHA>`, associado ao commit validado. O relatório é salvo como `cobertura-<SHA>`.

Para baixar: abrir **Actions → CI → execução → Artifacts** e selecionar o arquivo desejado. O download exige login e acesso ao repositório privado. A integração com a Vercel também deverá documentar a saída de deploy gerada pela CLI, se usado o fluxo de publicação prebuilt.

## 12. Deploy

Destino escolhido: **Vercel**, com preset Vite, comando de build `npm run build` e diretório de saída `dist`.

**Pendente:** configurar a Vercel e publicar pelo fluxo controlado pelo CI. Não existe URL pública nesta etapa. A aplicação usa uma página com âncoras, sem rotas que exijam regras adicionais de reescrita.

## 13. Monitoramento e observabilidade

**Pendente:** workflow agendado que acessa a URL pública e registra sucesso/falha no GitHub Actions. Como a aplicação depende de JavaScript, validar apenas HTTP 200 não comprova que o React renderizou: o monitor deverá também abrir a página em navegador e verificar um conteúdo ou fluxo esperado. Demonstrar ao menos uma execução no README e no vídeo.

## 14. Docker

Não utilizado, conforme o escopo escolhido. É bônus opcional no enunciado.

## 15. Evidências e próximos passos

Consultar o histórico em [Pull Requests](https://github.com/mrmutthy/guia-turistico/pulls?q=is%3Apr) e as execuções em [GitHub Actions](https://github.com/mrmutthy/guia-turistico/actions/workflows/ci.yml). Acesso restrito aos colaboradores do repositório.

- [PR #1: configuração do CI](https://github.com/mrmutthy/guia-turistico/pull/1).
- [Primeira execução aprovada, com build e relatório de cobertura](https://github.com/mrmutthy/guia-turistico/actions/runs/46149379380).
- [Falha controlada: teste reprovado e build ignorado](https://github.com/mrmutthy/guia-turistico/actions/runs/46149458416).

Na branch do PR, uma alteração temporária fez o teste esperar sete atrações, quando o guia contém seis. A execução falhou na etapa de testes e ignorou tanto o build quanto o upload do build. O teste foi restaurado antes da integração à `main`; o histórico das execuções permite comparar a falha com a correção.

Ainda faltam segurança, publicação na Vercel, monitoramento e vídeo final. Adicionar links de execuções e capturas reais à medida que essas etapas forem concluídas.
