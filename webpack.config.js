const path = require('path');
const { VueLoaderPlugin } = require('vue-loader');

module.exports = (env, argv) => ({
  mode: argv.mode || 'production',
  entry: {
    entry: './src/index.js'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true
  },
  devServer: {
    static: {
      directory: __dirname,
      watch: true
    },
    devMiddleware: {
      publicPath: '/dist/'
    },
    hot: true
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader'
        ]
      },
      {
        test: /\.less$/,
        use: [
          'style-loader',
          'css-loader',
          'less-loader'
        ]
      },
      {
        test: /\.vue$/,
        loader: 'vue-loader'
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        loader: 'babel-loader'
      }
    ]
  },
  plugins: [
    new VueLoaderPlugin()
  ],
  ignoreWarnings: [
    // vue-loader@15 pitcher.js emits `export * from` for non-module <style> blocks,
    // which omits `default` under Webpack 5 ESM checks; styles still inject normally.
    /export 'default' \(imported as 'style\d+'\) was not found in '.*\?vue&type=style/
  ]
});
