const db = require('./db');

async function databaseExists(dbName) {
    const res = await db.query('SELECT datname FROM pg_database WHERE datname = $1', [dbName]);
    return res.rows.length > 0;
}

async function tableExists(tableName) {
    const res = await db.query(`
    SELECT EXISTS (
      SELECT FROM information_schema.tables
      WHERE table_name = $1
    )`, [tableName]);
    return res.rows[0].exists;
}

async function columnExists(tableName, columnName) {
    const res = await db.query(`
    SELECT EXISTS (
      SELECT FROM information_schema.columns
      WHERE table_name = $1 AND column_name = $2
    )`, [tableName, columnName]);
    return res.rows[0].exists;
}

module.exports = {
    databaseExists,
    tableExists,
    columnExists
};
