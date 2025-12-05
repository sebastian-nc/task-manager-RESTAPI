import { Task } from "../models/task.model"


let tasks: Task[] = [];

const getAllTasks = (): Task[] => {
    return tasks;
};

const createTask = (title: string, description?: string): Task => {
    const newTask: Task = {
        id: new Date().getTime().toString(),
        title,
        description,
        completed: false,
        createdAt: new Date()
    };
    tasks.push(newTask);
    return newTask;
};

export default {
    getAllTasks,
    createTask
}