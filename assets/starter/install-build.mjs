// Copies the built app.css and app.js from var/build/ into the design, where the ezjscore packer serves them.
import { copyFileSync } from 'node:fs';

copyFileSync('var/build/app.css', 'design/starter/stylesheets/app.css');
copyFileSync('var/build/app.js', 'design/starter/javascript/app.js');
console.log('design/starter/stylesheets/app.css and design/starter/javascript/app.js written');
