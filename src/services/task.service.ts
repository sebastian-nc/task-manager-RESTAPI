import { Task } from "../models/task.model"

const tasks: Task[] = [];

const getAllTasks = () => {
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

const updateTaskById = (id: string, task: Partial<Task>): Task | null => {
    const taskDb = tasks.find((t) => t.id == id);
    if (!taskDb) return null;

    const updatedTask: Task = {
        ...taskDb,
        ...task
    };

    return updatedTask;
};

const deleteTask = (id: string): Task | null => {
    const task = tasks.find((t) => t.id === id);
    if (!task) {
        return null;
    }
    tasks.splice(tasks.indexOf(task), 1);
    return task;
};


export default {
    getAllTasks,
    createTask,
    deleteTask,
    updateTaskById
}