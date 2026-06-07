const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'frontend/src/pages');
const componentsDir = path.join(__dirname, 'frontend/src/components');

function replaceInDir(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            replaceInDir(fullPath);
        } else if (fullPath.endsWith('.tsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = false;

            // Replace standard card class
            const regex1 = /rounded-xl border border-border bg-card (p-\d) shadow-sm/g;
            if (regex1.test(content)) {
                content = content.replace(regex1, 'glass-card rounded-xl $1 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group');
                modified = true;
            }

            // Replace standard card class with extra classes
            const regex2 = /rounded-xl border border-border bg-card/g;
            if (regex2.test(content)) {
                content = content.replace(regex2, 'glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group');
                modified = true;
            }

            // Replace specific buttons
            const regex3 = /rounded-lg bg-primary px-3\.5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary\/95 transition-all shadow-sm/g;
            if (regex3.test(content)) {
                content = content.replace(regex3, 'glossy-button rounded-lg px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-all');
                modified = true;
            }

            // Other bg-card replacements (for tabs, etc)
            const regex4 = /border border-border bg-card/g;
            if (regex4.test(content)) {
                content = content.replace(regex4, 'glass-card');
                modified = true;
            }
            
            const regex5 = /bg-card/g;
            if (regex5.test(content)) {
                // To avoid double replacement if glass-card is already used
                if (!fullPath.includes("DashboardView.tsx") && !fullPath.includes("MarketHeatmap.tsx")) {
                    content = content.replace(/bg-card/g, 'glass-card');
                    modified = true;
                }
            }

            if (modified) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log('Updated:', fullPath);
            }
        }
    }
}

replaceInDir(pagesDir);
replaceInDir(componentsDir);
console.log('Done.');
