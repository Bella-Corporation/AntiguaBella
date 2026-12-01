// ENG-005 containment (2026-12-01): online payment initiation is suspended server-side.
// Do not restore the previous handler: it lacked authentication and trusted client-supplied pricing.
export default function handler(_req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");
  res.status(503).json({ error: "unavailable" });
}
