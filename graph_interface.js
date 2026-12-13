/**
 * Sanitized core interfaces and utilities for Graph Knowledge RAG.
 * Extracted from scripts/parse-knowledge.js, src/utils/domainColors.js,
 * src/components/Breadcrumbs.jsx, and src/components/SearchBar.jsx.
 */

export const DOMAIN_COLORS = {
  english: {
    hex: '#06b6d4',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/40',
    text: 'text-cyan-400',
    glow: 'rgba(6, 182, 212, 0.4)',
    badge: 'bg-cyan-950/80 text-cyan-300 border-cyan-700/50',
    button: 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-500/25',
  },
  psychology: {
    hex: '#a855f7',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/40',
    text: 'text-purple-400',
    glow: 'rgba(168, 85, 247, 0.4)',
    badge: 'bg-purple-950/80 text-purple-300 border-purple-700/50',
    button: 'bg-purple-600 hover:bg-purple-500 text-white shadow-purple-500/25',
  },
  movies: {
    hex: '#10b981',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/40',
    text: 'text-emerald-400',
    glow: 'rgba(16, 185, 129, 0.4)',
    badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-700/50',
    button: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/25',
  },
  knowledge: {
    hex: '#f59e0b',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/40',
    text: 'text-amber-400',
    glow: 'rgba(245, 158, 11, 0.4)',
    badge: 'bg-amber-950/80 text-amber-300 border-amber-700/50',
    button: 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-500/25',
  },
  default: {
    hex: '#3b82f6',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/40',
    text: 'text-blue-400',
    glow: 'rgba(59, 130, 246, 0.4)',
    badge: 'bg-blue-950/80 text-blue-300 border-blue-700/50',
    button: 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/25',
  },
};

export function getDomainTheme(domainId) {
  return DOMAIN_COLORS[domainId] || DOMAIN_COLORS.default;
}

export function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Parses hierarchical Markdown (headings #..######, Drive: links, and - bullets)
 * into a flat adjacency-list map keyed by node ID.
 */
export function parseMarkdownKnowledge(mdContent) {
  const lines = mdContent.split(/\r?\n/);
  const nodesMap = {};
  const depthStack = [];
  let currentNode = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const depth = headingMatch[1].length;
      const title = headingMatch[2].trim();
      const rawId = slugify(title);

      let id = rawId;
      let counter = 1;
      while (nodesMap[id]) {
        id = `${rawId}-${counter}`;
        counter++;
      }

      const parentId = depth > 1 ? depthStack[depth - 1] || 'root' : null;
      const domainId = depth <= 2 ? id : depthStack[2] || 'default';

      currentNode = {
        id,
        title,
        depth,
        parentId,
        domainId,
        driveUrl: null,
        summary: [],
        children: [],
      };

      nodesMap[id] = currentNode;
      depthStack[depth] = id;
      depthStack.length = depth + 1;

      if (parentId && nodesMap[parentId]) {
        nodesMap[parentId].children.push(id);
      }
      continue;
    }

    if (!currentNode) continue;

    const driveMatch = trimmed.match(/^Drive:\s*(https?:\/\/[^\s]+)$/i);
    if (driveMatch) {
      currentNode.driveUrl = driveMatch[1].trim();
      continue;
    }

    if (trimmed.startsWith('- ')) {
      currentNode.summary.push(trimmed.replace(/^- \s*/, '').trim());
    }
  }

  return nodesMap;
}

/**
 * Resolves the immediate uncluttered subgraph (active node, parent, and direct children).
 */
export function getUnclutteredSubgraph(nodesMap, activeId = 'knowledge') {
  const activeNode = nodesMap[activeId] || nodesMap.knowledge || null;
  if (!activeNode) return { activeNode: null, parentNode: null, childNodes: [] };

  const parentNode = activeNode.parentId ? nodesMap[activeNode.parentId] || null : null;
  const childNodes = (activeNode.children || []).map((id) => nodesMap[id]).filter(Boolean);
  return { activeNode, parentNode, childNodes };
}

/**
 * Builds the root-to-active breadcrumb trail.
 */
export function buildBreadcrumbTrail(activeNode, nodesMap) {
  const trail = [];
  let current = activeNode;
  while (current) {
    trail.unshift(current);
    current = current.parentId ? nodesMap[current.parentId] : null;
  }
  return trail;
}

/**
 * Filters nodes by title, ID, or summary text (used by Ctrl+K SearchBar).
 */
export function filterKnowledgeNodes(nodesMap, query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];
  return Object.values(nodesMap).filter(
    (node) =>
      node.title.toLowerCase().includes(q) ||
      node.id.toLowerCase().includes(q) ||
      (node.summary && node.summary.some((s) => s.toLowerCase().includes(q)))
  );
}
