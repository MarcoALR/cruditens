import pool from '../config/database';
import { ItemVenda, ItemFilters, CreateItemDTO } from '../types/item';

export async function findAll(filters: ItemFilters = {}): Promise<ItemVenda[]> {
  let query = `
    SELECT i.id, i.nome_item, i.cod_cliente, c.nome_cliente
    FROM itens_venda i
    LEFT JOIN clientes c ON c.codigo_cliente = i.cod_cliente
    WHERE 1=1`;
  const values: unknown[] = [];

  if (filters.nome_item) {
    values.push(`%${filters.nome_item}%`);
    query += ` AND i.nome_item ILIKE $${values.length}`;
  }

  query += ' ORDER BY i.id';
  const result = await pool.query(query, values);
  return result.rows;
}

export async function findById(id: number): Promise<ItemVenda | undefined> {
  const result = await pool.query('SELECT * FROM itens_venda WHERE id = $1', [id]);
  return result.rows[0];
}

export async function create(data: CreateItemDTO): Promise<ItemVenda> {
  const { nome_item, cod_cliente } = data;
  const result = await pool.query(
    `INSERT INTO itens_venda (nome_item, cod_cliente)
     VALUES ($1, $2) RETURNING *`,
    [nome_item, cod_cliente ?? null]
  );
  return result.rows[0];
}

export async function update(id: number, data: CreateItemDTO): Promise<ItemVenda> {
  const { nome_item, cod_cliente } = data;
  const result = await pool.query(
    `UPDATE itens_venda SET nome_item = $1, cod_cliente = $2
     WHERE id = $3 RETURNING *`,
    [nome_item, cod_cliente ?? null, id]
  );
  return result.rows[0];
}

export async function remove(id: number): Promise<void> {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    await client.query('LOCK TABLE public.itens_venda IN SHARE ROW EXCLUSIVE MODE');
    const deleted = await client.query(
      'DELETE FROM public.itens_venda WHERE id = $1',
      [id]
    );

    if (deleted.rowCount) {
      const result = await client.query(
        'SELECT COALESCE(MAX(id), 0) AS max_id FROM public.itens_venda'
      );
      const nextId = BigInt(result.rows[0].max_id) + 1n;
      await client.query(
        `ALTER TABLE public.itens_venda ALTER COLUMN id RESTART WITH ${nextId}`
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