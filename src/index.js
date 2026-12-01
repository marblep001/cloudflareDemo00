/**
 * Cloudflare Workers 入门 Demo
 * - /api/hello : 返回 JSON（含访问者地理信息、访问计数）
 * - /api/time  : 返回服务器时间
 * - 其它路径   : 交给静态资源（public/ 目录）
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/hello") {
      // KV 是可选的：没有绑定时计数器显示为 null
      let visits = null;
      if (env.KV) {
        visits = Number((await env.KV.get("count")) || 0) + 1;
        await env.KV.put("count", String(visits));
      }
      return Response.json({
        msg: "Hello from the edge! 👋",
        visits,
        city: request.cf?.city ?? "unknown",
        country: request.cf?.country ?? "unknown",
        colo: request.cf?.colo ?? "local", // 处理本次请求的 Cloudflare 数据中心
      });
    }

    if (url.pathname === "/api/time") {
      return Response.json({ now: new Date().toISOString() });
    }

    return env.ASSETS.fetch(request);
  },
};
