// Application Express : middlewares, fichiers statiques, routes et gestion d'erreurs.
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import itemRoutes from './routes/itemRoutes.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/sante', (_req, res) => res.json({ success: true, projet: 'Gestion de factures' }));
app.use('/api/facturation', itemRoutes);
app.use(errorMiddleware);
