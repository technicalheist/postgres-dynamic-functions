const db = require('./db');
const utils = require('./utils');

async function insertData(tableName, data) {
    const client = await db.getClient();
    try {
        await client.query('BEGIN');

        // Check if table exists, if not create it
        const tableExists = await utils.tableExists(tableName);
        if (!tableExists) {
            const columns = Object.keys(data).map(key => `${key} TEXT NULL`).join(', ');
            await client.query(`CREATE TABLE ${tableName} (
                id SERIAL PRIMARY KEY, 
                ${columns}
            )`);
        } else {
            // Check if each column exists, if not create it
            for (const key of Object.keys(data)) {
                const columnExists = await utils.columnExists(tableName, key);
                if (!columnExists) {
                    await client.query(`ALTER TABLE ${tableName} ADD COLUMN ${key} TEXT NULL`);
                }
            }
        }

        // Insert data into the table
        const keys = Object.keys(data).join(', ');
        const values = Object.values(data).map((_, i) => `$${i + 1}`).join(', ');
        await client.query(`INSERT INTO ${tableName} (${keys}) VALUES (${values})`, Object.values(data));

        await client.query('COMMIT');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}

async function readData(tableName, conditions = {}) {
    const whereClause = Object.keys(conditions)
        .map((key, index) => `${key} = $${index + 1}`)
        .join(' AND ');
    const values = Object.values(conditions);
    const res = await db.query(`SELECT * FROM ${tableName} WHERE ${whereClause}`, values);
    return res.rows;
}

async function updateData(tableName, conditions = {}, newValues) {
    const client = await db.getClient();
    try {
        await client.query('BEGIN');

        // Check if table exists
        const tableExists = await utils.tableExists(tableName);
        if (!tableExists) {
            throw new Error(`Table ${tableName} does not exist.`);
        }

        // Check if each column exists, if not create it
        for (const key of Object.keys(newValues)) {
            const columnExists = await utils.columnExists(tableName, key);
            if (!columnExists) {
                await client.query(`ALTER TABLE ${tableName} ADD COLUMN ${key} TEXT NULL`);
            }
        }

        // Update data in the table
        const setClause = Object.keys(newValues)
            .map((key, i) => `${key} = $${Object.keys(conditions).length + i + 1}`)
            .join(', ');
        const values = [...Object.values(conditions), ...Object.values(newValues)];
        const whereClause = Object.keys(conditions)
            .map((key, index) => `${key} = $${index + 1}`)
            .join(' AND ');
        await client.query(`UPDATE ${tableName} SET ${setClause} WHERE ${whereClause}`, values);

        await client.query('COMMIT');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}

async function deleteData(tableName, conditions = {}) {
    const whereClause = Object.keys(conditions)
        .map((key, index) => `${key} = $${index + 1}`)
        .join(' AND ');
    const values = Object.values(conditions);
    await db.query(`DELETE FROM ${tableName} WHERE ${whereClause}`, values);
}

async function executeSQL(sqlStatement) {
    return await db.query(sqlStatement);
}

module.exports = {
    insertData,
    readData,
    updateData,
    deleteData,
    executeSQL
};
