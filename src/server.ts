import express from "express";
import { cachedPage } from "./ssr/pageCache";

const app = express();

app.use("/assets", express.static("dist/assets", { maxAge: "1y", immutable: true }));
app.get("/healthz", (_req, res) => {
  res.send("ok");
});
app.get(["/", "/pricing", "/about", "/blog/:slug"], cachedPage);

app.listen(Number(process.env.PORT ?? 3000));
