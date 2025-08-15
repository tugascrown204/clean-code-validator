const fs = require('fs');
const path = require('path');
const { analyzeCode } = require('./analyzer');

const main = (dir) => {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stats = fs.statSync(filePath);
        if (stats.isDirectory()) {
            main(filePath);
        } else if (/\