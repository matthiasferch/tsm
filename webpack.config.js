const fs = require('node:fs')
const path = require('node:path')
const webpack = require('webpack')

module.exports = {
  mode: 'production',
  entry: './src/tsm.ts',
  module: {
    rules: [
      {
        test: /\.ts$/,
        loader: 'ts-loader',
        options: { transpileOnly: true },
        exclude: /node_modules/
      }
    ]
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  plugins: [
    new webpack.BannerPlugin({
      banner: fs.readFileSync(path.join(__dirname, 'LICENSE.md'), 'utf8'),
      stage: webpack.Compilation.PROCESS_ASSETS_STAGE_REPORT
    })
  ],
  output: {
    library: 'tsm',
    filename: 'tsm.js',
    path: path.resolve(__dirname, 'dist')
  }
}
