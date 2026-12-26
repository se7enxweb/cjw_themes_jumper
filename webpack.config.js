// Builds the starter design's app.css and app.js from assets/starter/ (npm ci && npm run build). Encore writes into
// var/build/; assets/starter/install-build.mjs then copies the two files to design/starter/stylesheets/ and
// design/starter/javascript/, which are committed: installations do not run Node.
const Encore = require('@symfony/webpack-encore');

Encore
    .setOutputPath('var/build/')
    .setPublicPath('/')
    .addEntry('app', './assets/starter/app.js')
    .disableSingleRuntimeChunk()
    .cleanupOutputBeforeBuild()
    // sass-loader without resolve-url-loader: url() values are not rewritten either
    .enableSassLoader((options) => {
        options.sassOptions = { quietDeps: true, silenceDeprecations: ['mixed-decls', 'import', 'global-builtin', 'color-functions', 'slash-div'] };
    }, { resolveUrlLoader: false })
    .enablePostCssLoader()
    // url() values stay as written: they point into design/starter/ (images, fonts) from stylesheets/
    .configureCssLoader((options) => { options.url = false; })
    .configureFilenames({ js: '[name].js', css: '[name].css' })
    .enableSourceMaps(false)
    .configureBabelPresetEnv((config) => {
        config.useBuiltIns = false;
    })
    // the page's jQuery (ezjscore) for the jQuery plugins still in use
    .addExternals({ jquery: 'jQuery' })
    .configureTerserPlugin((options) => {
        options.extractComments = false;
    });

module.exports = Encore.getWebpackConfig();
