# 分隔词组数据简化工具

一个基于 Vue 3 + Vite 的静态网页工具，用于批量清洗使用固定分隔符组织的文本词条。页面分为两个标签页：

- `单组内部去除`：移除同一组中包含其他词的长词，同时去掉重复项。
- `按第一组排除第二组`：用第一组词条作为参考，从第二组中移除所有命中的词。

项目满足 `docs/requirements.md` 中提出的静态 HTML、Vue、详尽注释、日志输出和美观界面要求。

## 功能特性

- 支持换行、逗号、分号、竖线、制表符和自定义分隔符。
- 处理结果直接输出到只读文本框，便于复制到下游流程。
- 页面底部显示详细日志，记录每个被移除的词以及命中的依据。
- 同时统计输入数、唯一词数、保留数、移除数等关键指标。
- 自动去除重复项，保留首个出现的词条顺序。
- 采用适合桌面和移动端的响应式布局，并使用偏 Apple 风格的轻盈玻璃质感视觉。

## 技术栈

- Vue 3
- Vite
- TypeScript
- Vitest

## 本地开发

```bash
npm install
npm run dev
```

开发服务器启动后，默认由 Vite 提供本地访问地址。

## 构建与测试

```bash
npm run test
npm run build
```

- `npm run test`：运行单元测试并输出覆盖率报告。
- `npm run build`：先做类型检查，再生成静态产物到 `dist/`。

## 使用说明

### 1. 单组内部去除

1. 选择分隔符。
2. 在“待处理词组”中粘贴词条。
3. 点击“执行内部去除”。
4. 在右侧输出框中复制结果，并在下方日志区核对每一个被移除的词。

处理规则：

- 重复词只保留第一次出现的项。
- 如果词条 A 包含同组中的词条 B，那么 A 会被移除。
- 如果同时命中多个更短词条，日志会优先显示最长的命中词，便于定位具体关系。

### 2. 按第一组排除第二组

1. 选择分隔符。
2. 在“第一组：参考词”中填入基准词表。
3. 在“第二组：待清洗词”中填入需要过滤的词表。
4. 点击“执行跨组去除”。
5. 在输出框中获取保留结果，并在日志中查看被移除原因。

处理规则：

- 第二组中的重复项会自动去除。
- 只要第二组某个词条包含第一组中的任意词条，就会被移除。
- 如果第二组某个词与第一组完全相同，也会被视为命中并移除。

## 项目结构

```text
.
├─ docs/
│  └─ requirements.md
├─ src/
│  ├─ components/
│  │  ├─ CrossGroupTab.vue
│  │  ├─ DelimiterSelector.vue
│  │  ├─ FilterLogPanel.vue
│  │  ├─ ResultStats.vue
│  │  └─ SingleGroupTab.vue
│  ├─ utils/
│  │  ├─ __tests__/
│  │  │  ├─ delimiters.spec.ts
│  │  │  └─ textFilters.spec.ts
│  │  ├─ delimiters.ts
│  │  └─ textFilters.ts
│  ├─ App.vue
│  ├─ env.d.ts
│  ├─ main.ts
│  └─ style.css
├─ CHANGELOG.md
├─ index.html
├─ package.json
├─ tsconfig.app.json
├─ tsconfig.json
├─ vite.config.ts
└─ vitest.config.ts
```

## 测试策略

当前测试覆盖核心公共函数，重点覆盖以下场景：

- 自定义分隔符转义解析。
- 空分隔符异常处理。
- 文本拆分时的空值过滤与空白裁剪。
- 单组内部包含关系去除。
- 跨组命中去除。
- 重复项处理与日志顺序。

如果后续继续扩展功能，建议补充以下测试：

- 极长词表性能测试。
- 组件层交互测试。
- 不同分隔符混合输入下的边界校验。

## 部署说明

执行 `npm run build` 后，将 `dist/` 目录内容部署到任意静态站点服务即可，例如 Nginx、GitHub Pages 或内网静态资源服务器。

## Changelog 约定

仓库要求提交代码时同步记录变更。当前项目已提供 `CHANGELOG.md`，后续提交建议按以下格式追加：

```md
## [版本号] - YYYY-MM-DD

### Added
- 新增内容

### Changed
- 修改内容

### Fixed
- 修复内容
```
