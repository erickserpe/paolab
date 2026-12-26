# PaoLab

Diário de fornadas para padeiros que trabalham com fermentação natural. O PaoLab registra cada fornada com as medidas da massa, o clima da bancada e a avaliação do pão, para que dê para repetir a fornada boa e entender a ruim. Funciona totalmente offline, direto na cozinha.

> **Em desenvolvimento: versão 2.** A base atual é a versão 1, feita como projeto da disciplina de desenvolvimento mobile da UTFPR. A versão 2 transforma o app num produto completo, pronto para outras pessoas usarem. O plano está em [docs/plano-v2.md](docs/plano-v2.md).

## O que o app já faz

- Cadastro de fornadas com categoria, farinha, quantidade, hidratação, fermentação e levain
- Clima da bancada (temperatura e umidade) salvo automaticamente em cada fornada
- Avaliação de geral, miolo e crosta com estrelas
- Despensa de farinhas com marca e teor de proteína
- Histórico com busca, filtros por categoria e favoritos
- Edição e exclusão com confirmação, e validação de todos os campos
- Tudo guardado no próprio celular, sem precisar de internet

## O que vem na versão 2

- Receitas reutilizáveis em porcentagem de padeiro, com calculadora para escalar
- Fornadas com etapas e timers que avisam a hora da dobra ou do forno
- Fotos do miolo e da crosta
- Registro das alimentações do fermento natural
- Gráficos de evolução e comparação entre fornadas
- Tema escuro, unidades configuráveis e primeiro uso guiado
- Conta opcional, com backup e sincronização na nuvem

O roteiro completo, em fases, está no [plano da versão 2](docs/plano-v2.md).

## Tecnologias

- [Expo](https://expo.dev) e React Native, com [Expo Router](https://docs.expo.dev/router/introduction/)
- TypeScript
- SQLite local com `expo-sqlite` e [Drizzle ORM](https://orm.drizzle.team)
- Clima pela API [Open-Meteo](https://open-meteo.com)
- Builds com EAS Build

## Como rodar

Pré-requisitos: Node.js LTS e o app Expo Go no celular (ou um emulador Android).

```bash
npm install
npx expo start
```

Leia o QR code com o Expo Go ou pressione `a` para abrir no emulador Android.

Outros comandos:

```bash
npm run lint         # padrão de código
npm run typecheck    # tipos do TypeScript
npm test             # testes
npm run db:generate  # gera uma migração depois de mudar src/db/schema.ts
```

## Como gerar o APK

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

O perfil `preview` do `eas.json` gera um `.apk` instalável. Os APKs publicados ficam nas [Releases](https://github.com/erickserpe/paolab/releases).

## Estrutura

```
app/            telas e rotas (Expo Router)
components/     componentes reutilizáveis
src/theme/      design system: cores (claro e escuro), fontes e espaçamentos
src/db/         banco local: esquema, repositórios e importação da v1
drizzle/        migrações do banco (geradas com npm run db:generate)
src/services/   API de clima
src/types/      tipos do domínio
src/mocks/      dados de exemplo (só em desenvolvimento)
docs/           plano da versão 2 e protótipos
```

## Histórico

A versão 1, entregue na disciplina em dezembro de 2026, está marcada com a tag [`v1.0.0`](https://github.com/erickserpe/paolab/releases/tag/v1.0.0). O repositório original da disciplina, com o README acadêmico, continua em [erickserpe/pao-lab-mobile](https://github.com/erickserpe/pao-lab-mobile).

## Autor

Erick Luan Serpe Taborda — [github.com/erickserpe](https://github.com/erickserpe)
