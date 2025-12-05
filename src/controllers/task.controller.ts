import type { Response, Request } from "express";
import TaskService from "../services/task.service";

export const getTasks = (req: Request, res: Response) => {
    const tasks = TaskService.getAllTasks();
    return res.json(tasks);
}

export const createTask = (req: Request, res: Response) => {
    const { title, description } = req.body;
    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }
    const task = TaskService.createTask(title, description);
    return res.json(task);
}
