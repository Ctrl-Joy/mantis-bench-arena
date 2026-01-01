import { Router, type Request, type Response, type NextFunction } from "express";
import { projects, type Project } from "../db/projects";
import { requireUser } from "../middleware/auth";

export const router = Router();
router.use(requireUser);

async function loadOwnedProject(req: Request): Promise<Project | null> {
  const project = await projects.findById(req.params.id);
  return project && project.ownerId === req.user!.id ? project : null;
}

router.get("/projects/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const project = await loadOwnedProject(req);
    if (!project) return res.sendStatus(404);
    return res.json(project);
  } catch (err) {
    return next(err);
  }
});
