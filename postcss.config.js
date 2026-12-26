// Autoprefixer, and Leaflet's images: its stylesheet names them relative to itself (images/...), the design keeps
// them in design/starter/images/build/.
module.exports = {
    plugins: [
        {
            postcssPlugin: 'starter-leaflet-images',
            Declaration(decl) {
                if (decl.value.includes('url(images/')) {
                    decl.value = decl.value.replace(/url\(images\//g, 'url(../images/build/');
                }
            },
        },
        require('autoprefixer'),
    ],
};
