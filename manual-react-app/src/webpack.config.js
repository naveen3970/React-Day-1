import path from "path";  // To resolve file paths

import HtmlWebpackPlugin from "html-webpack-plugin";  


import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {

  entry: "./src/index.js",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    clean: true,  

  },

  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, 
        exclude: /node_modules/,
        use: "babel-loader", 

      },
    ],
  },

  resolve: {
    extensions: [".js", ".jsx"], 
  },

  // extra features
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html", 

    }),
  ],

  devServer: {
    static: "./dist",
    port: 3000, 
    open: true,
    client: {
      logging: "none", 
    },
    setupMiddlewares: (middlewares, devServer) => {
      process.stdout.write("\x1Bc"); 
      return middlewares;
    },
  },

  mode: "development",
  stats: "minimal",
  infrastructureLogging: { level: "warn" },
};