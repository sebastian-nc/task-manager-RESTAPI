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

export const updateTaskById = (req: Request, res: Response) => {
    const { id } = req.params;
    const task = TaskService.updateTaskById(id, req.body);
    if (task === null) {
        return res.status(404).json({ message: 'Task not found' });
    }
    return res.json(task);
}

export const deleteTask = (req: Request, res: Response) => {
    const { id } = req.params;
    const task = TaskService.deleteTask(id);
    if (task === null) {
        return res.status(404).json({ message: 'Task not found' });
    }
    return res.json(task);
}
