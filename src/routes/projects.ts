import { Router, type Request, type Response, type NextFunction } from "express";
import { projects } from "../db/projects";
import { requireUser } from "../middleware/auth";

export const router = Router();
router.use(requireUser);

router.get("/projects/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const project = await projects.findById(req.params.id);
    if (!project || project.ownerId !== req.user!.id) return res.sendStatus(404);
    return res.json(project);
  } catch (err) {
    return next(err);
  }
});

router.patch("/projects/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, description } = req.body ?? {};
    if (typeof name !== "string" || name.trim().length === 0 || name.length > 120) {
      return res.status(400).json({ error: "name must be 1-120 characters" });
    }
    if (description !== undefined && typeof description !== "string") {
      return res.status(400).json({ error: "description must be a string" });
    }
    const project = await projects.findById(req.params.id);
    if (!project) return res.sendStatus(404);
    const updated = await projects.update(project.id, { name: name.trim(), description });
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
});

router.delete("/projects/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const project = await projects.findById(req.params.id);
    if (!project || project.ownerId !== req.user!.id) return res.sendStatus(404);
    await projects.remove(project.id);
    return res.sendStatus(204);
  } catch (err) {
    return next(err);
  }
});
