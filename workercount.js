export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    // 🔐 PRIVATE STATS (ONLY YOU)
    if (url.pathname === "/stats") {
      if (url.searchParams.get("key") !== "CHANGE_THIS_SECRET") {
        return new Response("Forbidden", { status: 403 });
      }

      const visits = await env.VISITS_KV.get("visits") || "0";
      return new Response(
        JSON.stringify({ visits: Number(visits) }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    // 🔢 COUNT VISIT
    const current = Number(await env.VISITS_KV.get("visits")) || 0;
    await env.VISITS_KV.put("visits", current + 1);

    return new Response("ok");
  }
};