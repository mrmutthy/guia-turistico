# Explora Paris

Guia turístico de Paris, França, desenvolvido como uma Single Page Application (SPA) para o trabalho de Integração Contínua. Esta é a primeira etapa: uma base funcional com interface simples, dados locais e testes. Sem TypeScript, backend ou Docker.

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

Estratégia proposta: `main` concentra versões estáveis; mudanças são desenvolvidas em branches curtas (`feat/busca`, `ci/pipeline`, `fix/favoritos`) e integradas por Pull Requests. Na etapa do GitHub, configurar os checks obrigatórios antes do merge. Usar versões `0.x.y` durante o desenvolvimento e uma tag `v1.0.0` na entrega final. Este repositório começa local, sem remoto configurado.

## 7. Pipeline CI/CD

**Pendente para a próxima etapa.** Fluxo previsto:

```text
Commit/PR → Dependências → Lint → Testes → Segurança → Build → Artefato → Deploy
```

O deploy de produção deverá ocorrer somente após o sucesso das validações. A primeira etapa fornece os comandos locais, sem afirmar que já existe automação no GitHub.

## 8. Testes automatizados

```powershell
npm test
npm run test:watch
npm run test:coverage
```

Os testes verificam busca, filtros combinados, detalhes, links, favoritos após remontagem, dados salvos inválidos e armazenamento bloqueado. O relatório HTML de cobertura é gerado em `coverage/index.html`. O limite mínimo de cobertura será definido na etapa de critérios do pipeline. Estes testes usam um DOM simulado; testes em navegador real serão acrescentados conforme a etapa de entrega exigir.

## 9. Qualidade de código

```powershell
npm run lint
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

`npm run build` produz `dist/`, com `index.html` e arquivos JavaScript/CSS em `assets/`. `npm run preview` permite verificar esse build localmente. `dist/` não é versionado; futuramente o pipeline o produzirá e armazenará como artefato. A integração com a Vercel também deverá documentar a saída de deploy gerada pela CLI, se usado o fluxo de publicação prebuilt.

## 12. Deploy

Destino escolhido: **Vercel**, com preset Vite, comando de build `npm run build` e diretório de saída `dist`.

**Pendente:** criar o remoto no GitHub, configurar a Vercel e publicar pelo fluxo controlado pelo CI. Não existe URL pública nesta etapa. A aplicação usa uma página com âncoras, sem rotas que exijam regras adicionais de reescrita.

## 13. Monitoramento e observabilidade

**Pendente:** workflow agendado que acessa a URL pública e registra sucesso/falha no GitHub Actions. Como a aplicação depende de JavaScript, validar apenas HTTP 200 não comprova que o React renderizou: o monitor deverá também abrir a página em navegador e verificar um conteúdo ou fluxo esperado. Demonstrar ao menos uma execução no README e no vídeo.

## 14. Docker

Não utilizado, conforme o escopo escolhido. É bônus opcional no enunciado.

## 15. Evidências e próximos passos

Esta etapa entrega código local, testes, lint e build. Ainda faltam evidências públicas de Pull Requests, pipeline, bloqueio de falhas, segurança, deploy e monitoramento. Adicionar os links e capturas reais à medida que essas etapas forem concluídas.

Ordem sugerida: GitHub e CI → segurança e critérios de qualidade → Vercel → monitoramento → melhoria visual e vídeo final.
