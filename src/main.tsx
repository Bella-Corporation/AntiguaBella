// The marketing site is the default. The earlier full application (accounts,
// booking requests and payments) loads only when VITE_SITE_MODE is exactly "full".
// Restoring it also requires removing the redirects in vercel.json, enabling the
// server functions, and a separate reviewed release.
if (import.meta.env.VITE_SITE_MODE === "full") {
  void import("./fullEntry");
} else {
  void import("./marketing/entry");
}
