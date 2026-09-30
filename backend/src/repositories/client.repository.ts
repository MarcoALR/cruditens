import pool from '../config/database';
import { Client, ClientFilters, CreateClientDTO } from '../types/client';

export async function findAll(filters: ClientFilters = {}): Promise<Client[]> {
  let query = 'SELECT codigo_cliente, nome_cliente FROM clientes WHERE 1=1';
  const values: unknown[] = [];

  if (filters.nome_cliente) {
    values.push(`%${filters.nome_cliente}%`);
    query += ` AND nome_cliente ILIKE $${values.length}`;
  }

  query += ' ORDER BY codigo_cliente';
  const result = await pool.query(query, values);
  return result.rows;
}

export async function findById(id: number): Promise<Client | undefined> {
  const result = await pool.query(
    'SELECT codigo_cliente, nome_cliente FROM clientes WHERE codigo_cliente = $1',
    [id]
  );
  return result.rows[0];
}

export async function create(data: CreateClientDTO): Promise<Client> {
  const result = await pool.query(
    'INSERT INTO clientes (nome_cliente) VALUES ($1) RETURNING codigo_cliente, nome_cliente',
    [data.nome_cliente]
  );
  return result.rows[0];
}

export async function update(id: number, data: CreateClientDTO): Promise<Client> {
  const result = await pool.query(
    'UPDATE clientes SET nome_cliente = $1 WHERE codigo_cliente = $2 RETURNING codigo_cliente, nome_cliente',
    [data.nome_cliente, id]
  );
  return result.rows[0];
}

export async function remove(id: number): Promise<void> {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    await client.query('LOCK TABLE public.clientes IN SHARE ROW EXCLUSIVE MODE');
    const deleted = await client.query(
      'DELETE FROM public.clientes WHERE codigo_cliente = $1',
      [id]
    );

    if (deleted.rowCount) {
      const result = await client.query(
        'SELECT COALESCE(MAX(codigo_cliente), 0) AS max_id FROM public.clientes'
      );
      const nextId = BigInt(result.rows[0].max_id) + 1n;
      await client.query(
        `ALTER TABLE public.clientes ALTER COLUMN codigo_cliente RESTART WITH ${nextId}`
      );
    }

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}