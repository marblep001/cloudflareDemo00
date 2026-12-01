# Cloudflare Demo 00

一个最小的 Cloudflare Workers 示例：静态页面 + JSON API +（可选）KV 计数器。

## 结构
```
public/index.html   静态页面（由 Workers Static Assets 托管）
src/index.js        Worker：/api/hello、/api/time，其余交给静态资源
wrangler.jsonc      Worker 配置
```

## 本地运行
```bash
npm install
npm run dev        # http://localhost:8787
```

## 通过 GitHub 部署（Workers Builds）
1. Cloudflare 控制台 → **Workers & Pages** → **Create** → **Import a repository**
2. 授权 GitHub，选择本仓库
3. 构建设置保持默认（Deploy command: `npx wrangler deploy`）→ **Deploy**
4. 完成后访问 `https://cloudflare-demo00.<你的子域>.workers.dev`

之后每次 push 到 `main` 都会自动重新部署。

## 第 4 步：启用 KV 计数器
1. 控制台 → **Storage & Databases** → **KV** → 创建一个 namespace，复制它的 ID
2. 在 `wrangler.jsonc` 里取消注释 `kv_namespaces`，填入 ID
3. push，自动部署后 `/api/hello` 里的 `visits` 就会开始计数
