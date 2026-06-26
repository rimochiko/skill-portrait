# Skill Portrait Gallery

这是「SKILL画像」的档案馆基础项目。它把展示模板和画像内容分开维护：React/Vite 负责档案列表、档案详情和视觉样式；每个 Skill 的画像内容则放在独立 JSON 文件里。

## 目录结构

- `src/`：档案馆应用源码。
- `content/dossiers/`：每个画像一份 JSON，文件名建议使用画像 `id`。
- `content/index.json`：当前内容索引。

## 内容接入方式

新增一份画像时，优先只新增内容资产：

```text
content/dossiers/example-skill.json
public/portraits/example-skill.png
```

JSON 需要符合 `src/types.ts` 里的 `MasterDossier` 结构。`portraitImage` 是可选字段，建议后续图片生成器填成本地公开路径，例如：

```json
{
  "id": "example-skill",
  "imageSeed": "example-skill",
  "portraitImage": "/portraits/example-skill.png",
  "accentColor": "#C5A880"
}
```

如果没有 `portraitImage`，页面会暂时用 `imageSeed` 生成占位图。

## 本地开发

```bash
npm install
npm run dev
```

默认访问：

```text
http://localhost:3000
```

## 验证

```bash
npm run lint
npm run build
```
