const db = require('./db');

async function createDatabase(dbName) {
    const client = await db.getClient();
    try {
        await client.query(`CREATE DATABASE ${dbName}`);
    } finally {
        client.release();
    }
}

async function deleteDatabase(dbName) {
    const client = await db.getClient();
    try {
        await client.query(`DROP DATABASE IF EXISTS ${dbName}`);
    } finally {
        client.release();
    }
}

async function listDatabases() {
    const res = await db.query('SELECT datname FROM pg_database WHERE datistemplate = false;');
    return res.rows.map(row => row.datname);
}

async function renameDatabase(oldName, newName) {
    const client = await db.getClient();
    try {
        await client.query(`ALTER DATABASE ${oldName} RENAME TO ${newName}`);
    } finally {
        client.release();
    }
}

module.exports = {
    createDatabase,
    deleteDatabase,
    listDatabases,
    renameDatabase
};
