require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const targets = [
  { table: 'public.clientes', column: 'codigo_cliente' },
  { table: 'public.itens_venda', column: 'id' }
];

async function syncSequence({ table, column }) {
  const [schema, tableName] = table.split('.');
  const tableIdentifier = `"${schema}"."${tableName}"`;
  const columnIdentifier = `"${column}"`;
  const result = await pool.query(
    `SELECT pg_get_serial_sequence($1, $2) AS sequence_name, MAX(${columnIdentifier}) AS max_id,
            (SELECT column_default FROM information_schema.columns
             WHERE table_schema = $3 AND table_name = $4 AND column_name = $2) AS column_default,
            (SELECT is_identity FROM information_schema.columns
             WHERE table_schema = $3 AND table_name = $4 AND column_name = $2) AS is_identity
     FROM ${tableIdentifier}`,
    [table, column, schema, tableName]
  );
  const { sequence_name: sequenceName, max_id: maxId, column_default: columnDefault, is_identity: isIdentity } = result.rows[0];

  if (!sequenceName) {
    throw new Error(`Nenhuma sequência encontrada para ${table}.${column}`);
  }

  console.log(`${table}.${column}: default=${columnDefault}, identity=${isIdentity}, max=${maxId}, sequence=${sequenceName}`);

  const state = await pool.query(`SELECT last_value, is_called FROM ${sequenceName}`);
  const lastValue = BigInt(state.rows[0].last_value);
  const [sequenceSchema, sequenceTable] = sequenceName.replace(/"/g, '').split('.');
  const sequenceSettings = await pool.query(
    'SELECT increment_by FROM pg_sequences WHERE schemaname = $1 AND sequencename = $2',
    [sequenceSchema, sequenceTable]
  );
  const incrementBy = sequenceSettings.rows[0]?.increment_by;
  console.log(`${table}.${column}: sequence_value=${lastValue}, is_called=${state.rows[0].is_called}, increment_by=${incrementBy}`);

  if (BigInt(incrementBy) !== 1n) {
    await pool.query(`ALTER SEQUENCE ${sequenceName} INCREMENT BY 1`);
    console.log(`${table}.${column}: incremento corrigido para 1`);
  }

  if (maxId === null) {
    if (lastValue !== 1n || state.rows[0].is_called) {
      await pool.query('SELECT setval($1::regclass, 1, false)', [sequenceName]);
      console.log(`${table}.${column}: sequência reiniciada em 1 para tabela vazia`);
      return;
    }

    console.log(`${table}.${column}: tabela vazia, sequence_value=${lastValue}, is_called=${state.rows[0].is_called}`);
    return;
  }

  const currentMax = BigInt(maxId);
  const isBehind = lastValue < currentMax || (lastValue === currentMax && !state.rows[0].is_called);
  if (isBehind) {
    await pool.query('SELECT setval($1::regclass, $2::bigint, true)', [sequenceName, maxId]);
    console.log(`${table}.${column}: sequência corrigida para ${maxId}`);
    return;
  }

  console.log(`${table}.${column}: sequência já alinhada`);
}

async function main() {
  for (const target of targets) {
    await syncSequence(target);
  }
}

main()
  .catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());