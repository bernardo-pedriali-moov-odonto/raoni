import express from "express";
import path from "node:path";

// Serve only the real export: no Vite, backend, or SPA fallback that could hide
// a missing translated HTML. Match the canonical, slashless Apache URLs.
const app = express();
const root = path.resolve("dist/hostinger");
app.get(/^\/(pt|es|in)(\/(clinico-geral|lentes|implantes))?$/, (req, res) => {
  res.sendFile(path.join(root, req.path, "index.html"));
});
app.use(express.static(root, { redirect: false }));
app.listen(4179, "127.0.0.1", () => console.log("Static SEO test server ready"));
