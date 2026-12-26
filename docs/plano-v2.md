# PaoLab 2.0 — plano para virar um app de verdade

Versão do plano: dezembro de 2026. O roteiro é revisado ao fim de cada fase.

O PaoLab 2.0 é o mesmo diário de fornadas, reconstruído como produto: receitas reutilizáveis com calculadora de padeiro, fornadas com etapas e timers, fotos, gráficos, conta opcional com backup na nuvem, e distribuição do APK por um site próprio, fora da Google Play. Não é para vender: o objetivo é viver o caminho completo de levar um app até pessoas reais. São 6 fases, de 15 a 18 semanas no ritmo de estudo. Segurança e privacidade têm uma fase própria antes de abrir o app para outras pessoas, mas alguns cuidados básicos entram já na fase de nuvem.

## Decisões em aberto

| Decisão          | Situação                                                                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Onde fica a v2   | ✅ Decidido: repositório novo, `paolab`. O `pao-lab-mobile` fica congelado como a entrega da disciplina                                  |
| Plataformas      | ✅ Decidido: só Android                                                                                                                  |
| Distribuição     | ✅ Decidido: fora da Google Play, com o APK num site próprio (ver “Sobre a distribuição”)                                                |
| Backend da nuvem | Em aberto. Recomendação: Supabase, com Postgres (o mesmo SQL que você já estuda), login pronto e regras de acesso no banco               |
| Quando começar   | Em aberto. Recomendação: fase 0 em março, depois do plano de estudos; os módulos 4 (back-end) e 5 (React Native) preparam as fases 1 e 3 |
| Como trabalhamos | Em aberto. Recomendação: você escreve, com eu explicando e revisando os PRs, no espírito do “IA é professora, não cola”                  |

## Separar a v1 acadêmica da v2

A v1 já está congelada: a tag `v1.0.0` marca exatamente o que foi entregue, e o repositório `pao-lab-mobile` não recebe mais mudanças. A v2 nasce num repositório novo, a partir dessa tag, levando o histórico junto para mostrar a evolução.

1. Criar no GitHub o repositório vazio `paolab`.
2. Copiar o código com todo o histórico e enviar para o novo:

```bash
git clone https://github.com/erickserpe/pao-lab-mobile.git paolab
cd paolab
git remote set-url origin https://github.com/erickserpe/paolab.git
git push -u origin main --tags
```

3. Primeiro PR da v2, `chore/sai-do-academico`: README novo de produto (sem checkpoints, sprints da disciplina nem mocks como padrão), pasta `docs/` com este plano e a licença.
4. No README do `pao-lab-mobile`, uma linha no topo: “Versão acadêmica, entregue em dez/2026. A evolução continua em erickserpe/paolab”.

### Regras da v2

- **Branches:** a `main` é sempre o que está publicado ou prestes a ser. Todo trabalho vai em branches curtas (`feat/`, `fix/`, `chore/`, `docs/`), com PR e CI verde antes do merge. A `main` fica protegida no GitHub para não aceitar push direto.
- **Versões:** SemVer a partir de `2.0.0`. As de teste ganham sufixo: `2.0.0-alpha.1` (só você), `2.0.0-beta.1` (testadores) e `2.0.0` (loja). Cada versão tem uma entrada no `CHANGELOG.md`.
- **Identidade do app:** o pacote Android continua `com.erickserpe.paolab`, então a v2 instala por cima da v1 no seu celular. O projeto do EAS também é o mesmo.

## Produto

**Para quem:** padeiros caseiros e artesanais que trabalham com fermentação natural. Duas pessoas para ter em mente: quem faz sourdough em casa uma ou duas vezes por semana e quer acertar o ponto, e o padeiro profissional que testa ajustes de receita no trabalho.

**O problema:** as anotações ficam soltas em papel ou no celular, é difícil repetir uma fornada que deu certo, e ninguém registra o clima, que muda a fermentação de um dia para o outro.

**A proposta, numa frase:** repetir a fornada boa e entender a ruim.

A maior mudança em relação à v1 é separar **receita** (o modelo, em porcentagem de padeiro) de **fornada** (uma execução real da receita, com horários, clima, fotos e avaliação). Na v1, cada fornada era uma receita escrita do zero.

| Funcionalidade         | O que faz                                                                                             | Prioridade |
| ---------------------- | ----------------------------------------------------------------------------------------------------- | ---------- |
| Receitas               | Ingredientes em porcentagem de padeiro; uma fornada nasce de uma receita                              | Essencial  |
| Calculadora de padeiro | Escala a receita pelo peso final ou pelo número de pães; calcula a hidratação total contando o levain | Essencial  |
| Fornadas com etapas    | Registro dos horários reais de autólise, mistura, dobras, fermentação, modelagem e forno              | Essencial  |
| Timers e lembretes     | Notificação na hora da próxima dobra ou do fim da fermentação, mesmo com o app fechado                | Essencial  |
| Fotos                  | Fotos do miolo e da crosta em cada fornada                                                            | Essencial  |
| Despensa               | Farinhas e outros ingredientes, com marca e proteína                                                  | Essencial  |
| Clima pela localização | O clima automático da v1, mas do lugar onde o usuário está, e não de Guarapuava fixo                  | Essencial  |
| Primeiro uso           | Apresentação do app, estados vazios que ensinam e uma receita de exemplo                              | Essencial  |
| Configurações          | Unidades (g/oz, °C/°F), tema claro e escuro, notificações, sobre e privacidade                        | Essencial  |
| Fermento natural       | Registro das alimentações do levain e de quando ele dobrou                                            | Importante |
| Gráficos e comparação  | Evolução das notas e comparação de duas fornadas lado a lado                                          | Importante |
| Compartilhar receita   | Exportar como imagem ou PDF para mandar a alguém                                                      | Importante |
| Conta e backup         | Login opcional; os dados vão para a nuvem e voltam num celular novo                                   | Importante |
| Sugestão de hidratação | Ajuste sugerido de acordo com a temperatura e a umidade do dia                                        | Depois     |
| iOS, inglês e widget   | Novas plataformas e idiomas                                                                           | Depois     |

O app continua funcionando 100% offline. A conta é opcional: quem não quiser criar uma usa tudo no próprio celular, como na v1.

## Arquitetura e tecnologias

A base continua a mesma (Expo, Expo Router, TypeScript e SQLite). O que muda é trocar as partes feitas “na mão” por ferramentas que um app profissional usa, e desenhar o banco já pensando na nuvem.

| Camada                     | Escolha                                                                                                      | Por quê                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| App                        | Expo (SDK atual), Expo Router, TypeScript em modo `strict`                                                   | Já é a base da v1; o modo estrito pega erros antes de rodar                                                     |
| Visual                     | Design system próprio: cores, tipografia e espaçamentos centralizados, componentes base, tema claro e escuro | As telas param de repetir estilos, e o tema escuro vira uma troca de cores                                      |
| Banco local                | `expo-sqlite` com **Drizzle ORM** e migrações versionadas                                                    | Substitui o SQL escrito à mão e o `CREATE TABLE IF NOT EXISTS`; mudar o banco não apaga os dados de quem já usa |
| Formulários                | `react-hook-form` com **zod**                                                                                | As regras de validação ficam num lugar só e servem também para o backend                                        |
| Estado e dados             | TanStack Query para os dados e Zustand para as preferências                                                  | Cache, recarregamento e telas atualizadas sem `useFocusEffect` em todo lugar                                    |
| Nuvem (fase 3)             | **Supabase**: Postgres, login, armazenamento de fotos e regras de acesso por usuário                         | Um serviço só, com plano gratuito, e SQL de verdade                                                             |
| Sincronização              | Offline primeiro: o app grava no SQLite e envia as mudanças quando tiver internet                            | O app nunca trava esperando a rede                                                                              |
| Notificações               | `expo-notifications` (notificações locais)                                                                   | Timers das etapas sem precisar de servidor                                                                      |
| Fotos                      | `expo-image-picker`, `expo-image` e `expo-file-system`                                                       | Tira ou escolhe a foto, guarda no aparelho e mostra rápido                                                      |
| Localização                | `expo-location`, com localização aproximada                                                                  | Clima do lugar certo pedindo o mínimo de permissão                                                              |
| Erros em produção (fase 5) | Sentry                                                                                                       | Saber quando o app quebra no celular de alguém                                                                  |
| Builds e atualizações      | EAS Build e EAS Update, com canais `preview` e `production`                                                  | APK de teste, versão da loja e correções sem passar pela loja                                                   |

### Banco da v2

Desde o primeiro dia, toda tabela usa `id` em **UUID** (gerado no próprio celular), `created_at`, `updated_at`, `deleted_at` (a exclusão marca a data em vez de apagar a linha) e `user_id` (vazio enquanto não houver conta). Isso é o que torna a sincronização da fase 3 possível sem refazer o banco. Os ids numéricos da v1 (`INTEGER AUTOINCREMENT`) não funcionam com dois aparelhos gravando ao mesmo tempo.

Tabelas previstas: `receitas`, `receita_ingredientes`, `ingredientes` (inclui as farinhas), `fornadas`, `fornada_etapas`, `avaliacoes`, `fotos`, `alimentacoes_levain` e `preferencias`. A avaliação ganha tabela própria, como estava previsto no Checkpoint 1, e a receita com vários ingredientes resolve os blends de farinha que ficaram de fora da v1.

## Qualidade e processo

Na v2, cada PR passa por verificações automáticas antes do merge, e cada versão sai por um processo repetível. É isso que mais separa um projeto de disciplina de um app que dá para manter.

- **Padrão de código:** ESLint, Prettier e TypeScript estrito. Um gancho de pré-commit (Husky com lint-staged) formata e verifica só os arquivos alterados.
- **Testes de unidade:** Jest com React Native Testing Library. A prioridade é o que, se errar, estraga o dado do usuário: a calculadora de padeiro, as validações e a sincronização.
- **Testes de ponta a ponta:** Maestro, rodando os fluxos principais no emulador (criar receita, iniciar fornada, avaliar).
- **CI no GitHub Actions:** em todo PR, roda lint, verificação de tipos e testes. Merge só com tudo verde.
- **Fluxo no Git:** commits no padrão Conventional Commits (`feat:`, `fix:`, `chore:`), modelo de PR com checklist, e PRs pequenos, de uma coisa só.
- **Backlog:** issues no GitHub, organizadas por fase num quadro do GitHub Projects (ou num banco do Notion, se preferir manter junto do plano de estudos).
- **Acessibilidade:** rótulos para leitores de tela, contraste das cores do tema, áreas de toque de pelo menos 44 pontos e respeito ao tamanho de fonte do sistema.
- **Lançamento de versão:** atualizar `CHANGELOG.md`, criar a tag, gerar o build pelo EAS e escrever as notas da versão.

## Roteiro em fases

São 6 fases, uma depois da outra, num total de 15 a 18 semanas a partir de março. As durações supõem umas 10 a 12 horas por semana. Cada fase termina com uma versão que dá para instalar e um critério claro de pronto.

| Fase                        | Duração       | O que entra                                                                                                                                                            | Pronto quando                                                               |
| --------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 0 · Fundação                | 2 semanas     | Repositório novo, ESLint/Prettier, CI, design system base com tema escuro, Drizzle com o banco novo em UUID, telas atuais migradas, conta no Android Developer Console | O app atual roda sobre a nova base e o CI está verde em todo PR             |
| 1 · Núcleo                  | 4 semanas     | Receitas e calculadora de padeiro, fornadas com etapas, despensa de ingredientes, fotos, clima pela localização                                                        | Você faz uma fornada real do início ao fim usando só o app                  |
| 2 · Experiência             | 3 semanas     | Timers e notificações, primeiro uso, configurações, gráficos e comparação, fermento natural, compartilhar receita, revisão de acessibilidade                           | Três pessoas usam por uma semana sem precisar de explicação (`2.0.0-alpha`) |
| 3 · Conta e nuvem           | 3 a 4 semanas | Supabase, login opcional (e-mail e Google), backup e sincronização, fotos na nuvem, excluir conta                                                                      | Trocar de celular sem perder nenhuma fornada                                |
| 4 · Segurança e privacidade | 2 semanas     | Tudo da seção de segurança                                                                                                                                             | A checklist de segurança está toda marcada                                  |
| 5 · Lançamento              | 2 semanas     | Verificação de desenvolvedor e registro do pacote, site de download, aviso de nova versão dentro do app, Sentry, versão `2.0.0`                                        | Uma pessoa de fora baixa pelo site e instala sem precisar de ajuda          |

### Sobre a distribuição fora da Google Play

Sem a Play, não há taxa nem teste fechado obrigatório. Mas o Android mudou neste ano: desde 30/09/2026, no Brasil, apps instalados em celulares Android certificados precisam estar registrados por um desenvolvedor verificado. Segundo o Google, a regra vale seja qual for a origem do download. Um app sem registro ainda instala, mas pelo “fluxo avançado”, com etapas extras no modo desenvolvedor e uma espera de 24 horas, o que afasta qualquer usuário comum.

1. **Na fase 0**, criar a conta no Android Developer Console. Durante os testes, usar a **distribuição limitada**: não pede documento e instala em até 20 aparelhos, por convite. Serve para os testadores da fase 2.
2. **Na fase 5**, fazer a verificação de identidade como desenvolvedor individual (**distribuição completa**) e registrar o pacote `com.erickserpe.paolab`. A partir daí, qualquer pessoa instala pelo site sem o fluxo avançado.
3. **Site de download**: uma página no GitHub Pages (grátis), com o botão para baixar o APK da última versão no GitHub Releases, capturas de tela, o passo a passo da instalação e a política de privacidade.
4. **Atualizações**: mudanças só de código vão pelo EAS Update, sem novo APK. Quando houver versão nova de verdade, o app consulta a última Release do GitHub e mostra “Nova versão disponível”.
5. **Chave de assinatura**: guardar com segurança a keystore criada pelo EAS. Sem ela, não dá para atualizar o app por cima da versão instalada.

Fontes: [Android developer verification (Android Developers)](https://developer.android.com/developer-verification/guides) · [Entendendo a verificação de desenvolvedor (Google)](https://support.google.com/android-developer-console/answer/16561738)

## Segurança e privacidade

A fase 4 é onde a segurança é revisada e fechada. Mas três cuidados não podem esperar por ela, porque entram junto com a nuvem na fase 3: as regras de acesso por usuário (RLS) ligadas em toda tabela do Supabase desde a primeira, só a chave pública (`anon`) dentro do app, e nenhum segredo no Git (`.env` no `.gitignore` e segredos no EAS). Sem isso, os dados de um usuário ficam visíveis para outro desde o primeiro login.

### Checklist da fase 4

- [ ] **Regras de acesso (RLS):** cada usuário só lê e altera as próprias linhas, com testes automáticos que tentam acessar dados de outra conta
- [ ] **Login:** confirmação de e-mail, recuperação de senha e sessão guardada no `expo-secure-store`, não no armazenamento comum
- [ ] **Excluir conta:** apaga a conta e todos os dados na nuvem, pelo app e por um link na web. A LGPD garante ao usuário o direito de pedir a exclusão dos seus dados
- [ ] **Permissões mínimas:** localização aproximada e só durante o uso; câmera e galeria pedidas na hora de usar, com explicação
- [ ] **Fotos:** limite de tamanho no envio, e o caminho de cada arquivo protegido por usuário no armazenamento
- [ ] **Segredos:** revisar o histórico do Git atrás de chaves esquecidas; segredos só no EAS e no Supabase
- [ ] **Dependências:** Dependabot ativo no GitHub, `npm audit` no CI e o SDK do Expo atualizado
- [ ] **LGPD:** política de privacidade e termos de uso publicados, explicando que dados são coletados (e-mail, fotos, localização aproximada), para quê, e como exportar ou apagar tudo
- [ ] **Download seguro:** site só em HTTPS, APK baixado direto do GitHub Releases e o pacote registrado no Android Developer Console
- [ ] **Revisão final:** passar pelos itens básicos do OWASP MASVS (o guia de segurança de apps móveis) e registrar o resultado no repositório
