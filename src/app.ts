import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';
dotenv.config();

export const app = express();

app.use(express.json());
app.use(morgan(process.env.NODE_ENV == 'development' ? 'dev' : 'combined'));
app.disable('x-powered-by');

app.get('/', (req, res) => {
    res.json({
        status: 'success',
        message: 'Api is running'
    })
});

import taskRoute from './routes/task.route';

app.use('/api/tasks', taskRoute);