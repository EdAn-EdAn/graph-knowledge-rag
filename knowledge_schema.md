# Knowledge Graph Schema & Markdown Specification

`Graph Knowledge RAG` compiles either a structured Markdown outline (`knowledge.md`) or a live Google Drive folder hierarchy into a normalized JSON adjacency map (`nodes.json`).

## 1. Node Object Schema

Each entry in `nodes.json` is keyed by its unique slug `id`:

```json
{
  "id": "parenting",
  "title": "Parenting",
  "depth": 4,
  "parentId": "conversations",
  "domainId": "english",
  "driveUrl": "https://drive.google.com/drive/folders/1_PlaceholderFolderID",
  "summary": [
    "Family communication models, developmental psychology, and relational patterns."
  ],
  "children": ["neglectful", "authoritative"]
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | URL-safe slug derived from heading title (auto-deduplicated with `-1`, `-2` suffix). |
| `title` | `string` | Display title of the topic, folder, or document. |
| `depth` | `number` | Hierarchy depth (`1` = root hub, `2` = top-level domain, `3..6` = nested subpages). |
| `parentId` | `string \| null` | Parent node `id`, or `null` for the root `knowledge` node. |
| `domainId` | `string` | Inherited depth-2 domain `id` (`english`, `psychology`, `movies`, or `knowledge`). |
| `driveUrl` | `string \| null` | Attached Google Drive folder or file URL (`webViewLink`). |
| `summary` | `string[]` | Bullet-point takeaways or Drive file `description` strings. |
| `children` | `string[]` | Ordered list of immediate child node `id`s. |

## 2. Markdown Ingestion Rules (`parse-knowledge.js`)

1. **Headings (`#` to `######`)**: Define node depth (`1`–`6`) and parent-child stack relationships.
2. **Drive Links (`Drive: https://...`)**: Attach an external Google Drive folder/document URL to the active node.
3. **Bullet Summaries (`- ...`)**: Append concise takeaway lines to `node.summary`.

## 3. Sample Hierarchy Excerpt

```markdown
# Knowledge
- Central graph hub connecting all knowledge domains.
Drive: https://drive.google.com/drive/folders/1_RootKnowledgeFolderID

## English
- Language acquisition, vocabulary building, and professional communication patterns.
Drive: https://drive.google.com/drive/folders/1_EnglishFolderID

### Conversations
- Real-world dialogue patterns, scenarios, and tone adjustments.
Drive: https://drive.google.com/drive/folders/1_ConversationsFolderID
```
