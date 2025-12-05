import { Router } from "express";
import { createTask, deleteTask, getTasks, updateTaskById } from "../controllers/task.controller";

const router = Router();

router.get('/', getTasks);
router.post('/', createTask);
router.put('/:id', updateTaskById);
router.delete('/:id', deleteTask);

export default router;