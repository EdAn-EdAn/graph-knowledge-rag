<p align="center">
  <img src="hero_banner.svg" alt="Graph Knowledge RAG Hero Banner" width="100%" />
</p>

# Graph Knowledge RAG

> **Navigate deep Markdown & Google Drive knowledge hierarchies one focused radial subpage at a time.**

Instead of rendering an overwhelming full-graph hairball, **Graph Knowledge RAG** renders only the active node and its immediate children—complete with radial SVG edge connections, domain-themed cards, `Ctrl + K` instant search, breadcrumb trails, and direct Google Drive links.

---

## Architecture Explainer

Watch the 4:3 Ligne-Claire architecture walkthrough ([explainer_demo.mp4](explainer_demo.mp4)):

<p align="center"><a href="explainer_demo.mp4"><img src="explainer_preview.gif" alt="Watch 4:3 Architecture Explainer (click for full MP4 with audio)" width="85%" /></a></p>

---

## System Architecture

<p align="center">
  <img src="architecture_diagram.svg" alt="Graph Knowledge RAG System Architecture" width="100%" />
</p>

### Dual-Source Ingestion Pipeline
1. **Local Markdown (`parse-knowledge.js`)**: Compiles `#`–`######` headings, `Drive:` URLs, and `- ` bullet takeaways into a normalized adjacency map (`nodes.json`).
2. **Google Drive API v3 (`sync-google-drive.js`)**: Recursively crawls a configured `rootFolderId` via `googleapis`, mapping folders and files into the identical node schema.

### Uncluttered Subpage UI (React 19 + Vite 8 + Tailwind CSS v4)
- **`GraphCanvas.jsx`**: Renders the central active node, radial SVG edges, and a responsive 1–3 column grid of immediate child subpages only.
- **`NodeCard.jsx`**: Displays parent navigation, domain badge, Google Drive deep-link button, summary bullet points, and nested subpage quick links.
- **`SearchBar.jsx`**: `Ctrl + K` / `Cmd + K` modal filtering across node titles, IDs, and summary bullets.
- **`Breadcrumbs.jsx` & `domainColors.js`**: Root-to-active trail navigation and consistent domain color themes.

---

## Observed Graph Metrics

<p align="center">
  <img src="domain_breakdown.svg" alt="Observed Domain and Depth Distribution" width="100%" />
</p>

Measured directly from the compiled knowledge graph (`benchmark_summary.json`):

| Metric | Observed Value |
| :--- | :--- |
| **Total Nodes** | `19` (`9` branch nodes, `10` terminal leaf nodes) |
| **Total Edges** | `18` |
| **Domains** | `english` (`7`), `psychology` (`7`), `movies` (`4`), `knowledge` root (`1`) |
| **Hierarchy Depth** | Depth 1 (`1`), Depth 2 (`3`), Depth 3 (`4`), Depth 4 (`9`), Depth 5 (`2`) |
| **Max Nodes per View** | `4` (`1` active + max `3` immediate children → **78.9%** clutter reduction) |

---

## Quick Start

```bash
# Install dependencies
npm install

# Compile Markdown hierarchy into nodes.json
npm run parse

# (Optional) Sync live Google Drive folders
cp drive-config.example.json drive-config.json
npm run sync-drive

# Start local development server
npm run dev
```

---

## Repository Files

| File | Purpose |
| :--- | :--- |
| [`graph_interface.js`](graph_interface.js) | Sanitized core parser, subgraph resolver, breadcrumb builder, search filter, and domain themes |
| [`package.json`](package.json) | React 19, Vite 8, Tailwind CSS v4, React Router v7, and `googleapis` dependencies |
| [`vite.config.js`](vite.config.js) | Vite + React + Tailwind CSS plugin configuration |
| [`drive-config.example.json`](drive-config.example.json) | Sanitized Google Drive API v3 configuration template |
| [`knowledge_schema.md`](knowledge_schema.md) | Node object schema, Markdown ingestion rules, and sample hierarchy |
| [`benchmark_summary.json`](benchmark_summary.json) | Real observed node, domain, depth, and clutter-reduction metrics |
| [`explainer_demo.mp4`](explainer_demo.mp4) | 4:3 (`1280×960` @ 30 fps) Ligne-Claire architecture explainer video |
| [`explainer_preview.gif`](explainer_preview.gif) | Animated 4:3 (`640×480`) README preview of the architecture explainer |
| [`LICENSE`](LICENSE) | MIT License |
