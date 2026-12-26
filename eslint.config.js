// Configuração do ESLint: regras recomendadas do Expo + desliga as regras de estilo que o Prettier já cuida.
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    ignores: ['dist/*', '.expo/*', 'node_modules/*', 'drizzle/*'],
  },
]);
