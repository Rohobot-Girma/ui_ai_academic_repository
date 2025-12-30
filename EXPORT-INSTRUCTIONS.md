# How to Download/Export the Architecture Diagrams

## Option 1: Download the HTML File (Easiest)

The file `architecture-diagrams-viewer.html` is already created and ready to use:

1. **Right-click** on `architecture-diagrams-viewer.html` in your file explorer
2. Select **"Open with"** → Choose your web browser (Chrome, Edge, Firefox)
3. All diagrams will render automatically
4. To save as PDF:
   - Press `Ctrl+P` (or `Cmd+P` on Mac)
   - Choose "Save as PDF" as the destination
   - Click "Save"

## Option 2: Export Individual Diagrams as Images

### Using Online Mermaid Editor:
1. Go to https://mermaid.live/
2. Copy each diagram code from `architecture-diagrams.md`
3. Paste into the editor
4. Click the "Actions" menu → "Download PNG" or "Download SVG"

### Using Mermaid CLI (Advanced):
If you have Node.js installed:

```bash
npm install -g @mermaid-js/mermaid-cli
mmdc -i architecture-diagrams.md -o diagrams.pdf -f pdf
mmdc -i architecture-diagrams.md -o diagrams.png -f png
```

## Option 3: Screenshot from Browser

1. Open `architecture-diagrams-viewer.html` in your browser
2. Use browser screenshot tools or extensions
3. Or use Windows Snipping Tool (Win+Shift+S)

## Option 4: Print to PDF

1. Open `architecture-diagrams-viewer.html` in your browser
2. Press `Ctrl+P`
3. Select "Microsoft Print to PDF" or "Save as PDF"
4. Choose "Save" and select location

---

**Recommended:** Use Option 1 - the HTML file is already ready and contains all diagrams!










