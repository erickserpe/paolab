// Babel: preset do Expo + importação dos arquivos .sql das migrações do Drizzle como texto.
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [['inline-import', { extensions: ['.sql'] }]],
  };
};
