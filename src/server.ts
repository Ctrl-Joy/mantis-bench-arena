import express from "express";
import { renderPage } from "./ssr/render";

const app = express();

app.get(["/", "/pricing", "/about", "/blog/:slug"], async (req, res, next) => {
  try {
    res.type("html").send(await renderPage(req.path, req.query));
  } catch (err) {
    next(err);
  }
});

app.listen(Number(process.env.PORT ?? 3000));
