/**
 * Export Mermaid Diagrams to Images
 * 
 * Prerequisites:
 * 1. Install Node.js (https://nodejs.org/)
 * 2. Run: npm install
 * 3. Run: node export-diagrams.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('📊 Exporting Architecture Diagrams...\n');

// Check if mermaid-cli is installed
try {
    execSync('mmdc --version', { stdio: 'ignore' });
    console.log('✅ Mermaid CLI is installed\n');
} catch (error) {
    console.log('❌ Mermaid CLI not found. Installing...\n');
    try {
        execSync('npm install -g @mermaid-js/mermaid-cli', { stdio: 'inherit' });
        console.log('✅ Mermaid CLI installed successfully\n');
    } catch (installError) {
        console.error('❌ Failed to install Mermaid CLI. Please run manually:');
        console.error('   npm install -g @mermaid-js/mermaid-cli\n');
        process.exit(1);
    }
}

// Create output directory
const outputDir = path.join(__dirname, 'exported-diagrams');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
    console.log('📁 Created output directory: exported-diagrams\n');
}

// Export formats
const formats = ['png', 'svg', 'pdf'];

console.log('🔄 Exporting diagrams...\n');

formats.forEach(format => {
    try {
        const outputFile = path.join(outputDir, `architecture-diagrams.${format}`);
        console.log(`   Exporting to ${format.toUpperCase()}...`);
        
        execSync(`mmdc -i architecture-diagrams.md -o "${outputFile}" -f ${format}`, {
            stdio: 'inherit',
            cwd: __dirname
        });
        
        console.log(`   ✅ ${format.toUpperCase()} exported: ${outputFile}\n`);
    } catch (error) {
        console.error(`   ❌ Failed to export ${format.toUpperCase()}\n`);
    }
});

console.log('✨ Export complete!');
console.log(`📂 Files saved in: ${outputDir}\n`);










