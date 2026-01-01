import type { Request, Response, NextFunction } from "express";
import { renderPage } from "./render";

interface CachedPage {
  html: string;
  renderedAt: number;
}

const pages = new Map<string, CachedPage>();

export async function cachedPage(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const key = req.originalUrl;
    let page = pages.get(key);
    if (!page) {
      const html = await renderPage(req.path, req.query);
      page = { html, renderedAt: Date.now() };
      pages.set(key, page);
    }
    res.set("X-Rendered-At", new Date(page.renderedAt).toISOString());
    res.type("html").send(page.html);
  } catch (err) {
    next(err);
  }
}

export function clearPageCache(): void {
  pages.clear();
}
