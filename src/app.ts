import express from 'express';
import router from './routes/routes';
import cors from 'cors';

function createApp() {
    const app = express();

    app.use(express.json());
    app.use('/api', router);
    
    const corsOptions = {
        origin: ['http://localhost:3333', 'https://champions-api.vercel.app'],
        methods: ['GET', 'POST', 'DELETE', 'PATCH'],
    };
    app.use(cors());

    return app;
}

export default createApp; 
