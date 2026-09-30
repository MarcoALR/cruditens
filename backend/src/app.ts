import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import userRoutes from './routes/user.routes';
import itemRoutes from './routes/item.routes';
import clientRoutes from './routes/client.routes';
import { HttpError } from './errors/http-error';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', userRoutes);
app.use('/api', itemRoutes);
app.use('/api', clientRoutes);

app.use((err: Error & { code?: string }, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  if (err.code === '23503') {
    res.status(400).json({ error: 'Cliente não existe ou está vinculado a itens de venda' });
    return;
  }
  console.error(err);
  res.status(500).json({ error: 'Erro interno no servidor' });
});

export default app;