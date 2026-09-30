import { Request, Response, NextFunction } from 'express';
import * as itemService from '../services/item.service';

export async function index(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { nome_item } = req.query;
    const itens = await itemService.listItens({
      nome_item: nome_item ? String(nome_item) : undefined
    });
    res.json(itens);
  } catch (err) {
    next(err);
  }
}

export async function show(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const item = await itemService.getItem(Number(req.params.id));
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function store(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const item = await itemService.createItem(req.body);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const item = await itemService.updateItem(Number(req.params.id), req.body);
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function destroy(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await itemService.deleteItem(Number(req.params.id));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}