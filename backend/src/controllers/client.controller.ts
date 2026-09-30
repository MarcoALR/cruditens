import { Request, Response, NextFunction } from 'express';
import * as clientService from '../services/client.service';

export async function index(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { nome_cliente } = req.query;
    const clients = await clientService.listClients({
      nome_cliente: nome_cliente ? String(nome_cliente) : undefined
    });
    res.json(clients);
  } catch (err) {
    next(err);
  }
}

export async function show(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const client = await clientService.getClient(Number(req.params.id));
    res.json(client);
  } catch (err) {
    next(err);
  }
}

export async function store(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const client = await clientService.createClient(req.body);
    res.status(201).json(client);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const client = await clientService.updateClient(Number(req.params.id), req.body);
    res.json(client);
  } catch (err) {
    next(err);
  }
}

export async function destroy(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await clientService.deleteClient(Number(req.params.id));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}