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
