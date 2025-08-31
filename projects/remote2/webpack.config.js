const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'remote2',
  filename: 'remoteEntry.js',
  exposes: {
      './routes': './src/app/app.routes.ts', // Expose routes instead of component
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

});
