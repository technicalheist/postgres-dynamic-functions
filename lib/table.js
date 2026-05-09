const db = require('./db');

async function createTable(tableName, columns) {
    const columnDefinitions = columns.map(col => `${col.name} ${col.type}`).join(', ');
    await db.query(`CREATE TABLE ${tableName} (
        id SERIAL PRIMARY KEY, 
        ${columnDefinitions}
    )`);
}

async function deleteTable(tableName) {
    await db.query(`DROP TABLE IF EXISTS ${tableName}`);
}

async function listTables() {
    const res = await db.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
  `);
    return res.rows.map(row => row.table_name);
}

async function renameTable(oldName, newName) {
    await db.query(`ALTER TABLE ${oldName} RENAME TO ${newName}`);
}

async function truncateTable(tableName) {
    await db.query(`TRUNCATE TABLE ${tableName}`);
}

async function addColumn(tableName, columnDef) {
    await db.query(`ALTER TABLE ${tableName} ADD COLUMN ${columnDef}`);
}

async function removeColumn(tableName, columnName) {
    await db.query(`ALTER TABLE ${tableName} DROP COLUMN ${columnName}`);
}

async function tableDetails(tableName) {
    const res = await db.query(`
    SELECT column_name, data_type
    FROM information_schema.columns
    WHERE table_name = $1
  `, [tableName]);
    return res.rows;
}

module.exports = {
    createTable,
    deleteTable,
    listTables,
    renameTable,
    truncateTable,
    addColumn,
    removeColumn,
    tableDetails
};
