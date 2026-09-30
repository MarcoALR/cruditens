import * as clientRepository from '../repositories/client.repository';
import { Client, ClientFilters, CreateClientDTO } from '../types/client';
import { HttpError } from '../errors/http-error';

function validar(data: CreateClientDTO): void {
  if (!data.nome_cliente || data.nome_cliente.trim() === '') {
    throw new HttpError(400, 'nome_cliente é obrigatório');
  }
}

export async function listClients(filters: ClientFilters): Promise<Client[]> {
  return clientRepository.findAll(filters);
}

export async function getClient(id: number): Promise<Client> {
  const client = await clientRepository.findById(id);
  if (!client) {
    throw new HttpError(404, 'Cliente não encontrado');
  }
  return client;
}

export async function createClient(data: CreateClientDTO): Promise<Client> {
  validar(data);
  return clientRepository.create({ nome_cliente: data.nome_cliente.trim() });
}

export async function updateClient(id: number, data: CreateClientDTO): Promise<Client> {
  validar(data);
  await getClient(id);
  return clientRepository.update(id, { nome_cliente: data.nome_cliente.trim() });
}

export async function deleteClient(id: number): Promise<void> {
  await getClient(id);
  await clientRepository.remove(id);
}