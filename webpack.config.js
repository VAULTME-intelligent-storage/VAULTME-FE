const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    entry: './src/client/index.tsx',
    output: {
        path: path.resolve(__dirname, 'dist/client'),
        filename: 'bundle.js',
        publicPath: '/'
    },
    resolve: {
        extensions: ['.ts', '.tsx', '.js', '.jsx']
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/
            },
            {
                test: /\.(mp4|webm|ogg)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'videos/[name][ext]'
                }
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/client/index.html'
        })
    ],
    devServer: {
        static: [
            {
                directory: path.join(__dirname, 'dist/client')
            },
            {
                directory: path.join(__dirname, 'public'),
                publicPath: '/'
            }
        ],
        port: 3000,
        historyApiFallback: true,
        proxy: [
            {
                context: ['/api'],
                target: 'http://localhost:5000'
            },
            {
                context: ['/videos'],
                target: 'http://localhost:5000',
                changeOrigin: true
            }
        ]
    }
};
