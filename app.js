import express from 'express';
import habitacionRoutes from './routes/habitacionRoutes.js';
import pokemonRoutes from './routes/pokemonRoutes.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());

app.use('/api/v1/habitaciones', habitacionRoutes);
app.use('/api/v1/pokemon', pokemonRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
