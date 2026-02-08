export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    // 🔒 SECRET STATS ENDPOINT
    if (url.pathname === "/__stats__") {
      if (url.searchParams.get("key") !== "YOUR_SECRET_KEY") {
        return new Response("Forbidden", { status: 403 });
      }

      const count = await env.VISITS_KV.get("visits") || 0;
      return new Response(
        JSON.stringify({ visits: Number(count) }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    // 🔢 COUNT VISIT
    const current = Number(await env.VISITS_KV.get("visits")) || 0;
    await env.VISITS_KV.put("visits", current + 1);

    return new Response("ok");
  }
};