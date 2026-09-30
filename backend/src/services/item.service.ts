import * as itemRepository from '../repositories/item.repository';
import { ItemVenda, ItemFilters, CreateItemDTO } from '../types/item';
import { HttpError } from '../errors/http-error';

function validar(data: CreateItemDTO): void {
  if (!data.nome_item || data.nome_item.trim() === '') {
    throw new HttpError(400, 'nome_item é obrigatório');
  }
}

export async function listItens(filters: ItemFilters): Promise<ItemVenda[]> {
  return itemRepository.findAll(filters);
}

export async function getItem(id: number): Promise<ItemVenda> {
  const item = await itemRepository.findById(id);
  if (!item) {
    throw new HttpError(404, 'Item não encontrado');
  }
  return item;
}

export async function createItem(data: CreateItemDTO): Promise<ItemVenda> {
  validar(data);
  return itemRepository.create(data);
}

export async function updateItem(id: number, data: CreateItemDTO): Promise<ItemVenda> {
  validar(data);
  await getItem(id);
  return itemRepository.update(id, data);
}

export async function deleteItem(id: number): Promise<void> {
  await getItem(id);
  await itemRepository.remove(id);
}