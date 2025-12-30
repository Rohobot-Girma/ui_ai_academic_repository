# How to View the Architecture Diagrams

The diagrams in `architecture-diagrams.md` are written in Mermaid syntax. Here are several ways to view them visually:

## Option 1: VS Code Extension (Recommended - Easiest)

1. **Install the Mermaid Preview Extension:**
   - Open VS Code Extensions (Ctrl+Shift+X)
   - Search for "Markdown Preview Mermaid Support" by Matt Bierner
   - Or search for "Mermaid Preview" by vstirbu
   - Click Install

2. **View the Diagrams:**
   - Open `architecture-diagrams.md`
   - Press `Ctrl+Shift+V` (or `Cmd+Shift+V` on Mac) to open Markdown Preview
   - The diagrams will render automatically in the preview pane

## Option 2: Online Mermaid Editor (Quick Preview)

1. Go to **https://mermaid.live/** or **https://mermaid-js.github.io/mermaid-live-editor/**
2. Copy any diagram code block (the content between ` ```mermaid` and ` ``` `)
3. Paste it into the online editor
4. The diagram will render instantly on the right side

**Example:** Copy lines 5-50 from the file and paste into the editor.

## Option 3: GitHub/GitLab Preview

1. Push the `architecture-diagrams.md` file to a GitHub or GitLab repository
2. Open the file in the web interface
3. GitHub and GitLab automatically render Mermaid diagrams in markdown files

## Option 4: VS Code with Markdown Preview Enhanced

1. Install "Markdown Preview Enhanced" extension by Yiyi Wang
2. Open `architecture-diagrams.md`
3. Right-click and select "Markdown Preview Enhanced: Open Preview to the Side"
4. Diagrams will render with enhanced features

## Option 5: Standalone Mermaid CLI (For Export to Images)

If you want to export diagrams as PNG/SVG:

1. Install Node.js
2. Install Mermaid CLI:
   ```bash
   npm install -g @mermaid-js/mermaid-cli
   ```
3. Export a diagram:
   ```bash
   mmdc -i architecture-diagrams.md -o output.png
   ```

## Option 6: Browser Extensions

- **Mermaid Diagrams** extension for Chrome/Edge
- Allows viewing `.md` files with Mermaid syntax directly in the browser

## Quick Test

To quickly verify if Mermaid is working:
1. Go to https://mermaid.live/
2. Copy this test diagram:
   ```mermaid
   graph LR
       A[Start] --> B[End]
   ```
3. Paste it - you should see a simple diagram render

---

**Recommended:** Use Option 1 (VS Code Extension) for the best integrated experience while editing!





LA





