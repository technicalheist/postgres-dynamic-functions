# pg-flex

`pg-flex` is a Node.js package that provides a set of helper functions to perform common operations on a PostgreSQL database. It allows you to create, read, update, and delete data, as well as manage tables and databases dynamically.

## Features

- Create, read, update, and delete data in tables.
- Create, rename, and delete tables.
- Create, rename, and delete databases.
- Add and remove columns from tables.
- Execute raw SQL queries.

## Installation

To install `pg-flex`, run the following command:

```bash
npm install pg-flex
```

## Usage

First, require the `pg-flex` package in your Node.js application:

```javascript
const pgHelper = require('pg-flex');
```

### Environment Variables

Make sure to set up your environment variables for the database connection in a `.env` file:

```
DB_USER=your_db_user
DB_HOST=your_db_host
DB_NAME=your_db_name
DB_PASSWORD=your_db_password
DB_PORT=your_db_port
```

### Functions

#### Database Operations

- **createDatabase(dbName)**

  Creates a new database.

  ```javascript
  await pgHelper.createDatabase('new_database');
  ```

- **deleteDatabase(dbName)**

  Deletes an existing database.

  ```javascript
  await pgHelper.deleteDatabase('old_database');
  ```

- **listDatabases()**

  Lists all databases.

  ```javascript
  const databases = await pgHelper.listDatabases();
  console.log(databases);
  ```

- **renameDatabase(oldName, newName)**

  Renames an existing database.

  ```javascript
  await pgHelper.renameDatabase('old_database', 'new_database');
  ```

#### Table Operations

- **createTable(tableName, columns)**

  Creates a new table with the specified columns.

  ```javascript
  const columns = [
    { name: 'id', type: 'SERIAL PRIMARY KEY' },
    { name: 'name', type: 'VARCHAR(100)' }
  ];
  await pgHelper.createTable('new_table', columns);
  ```

- **deleteTable(tableName)**

  Deletes an existing table.

  ```javascript
  await pgHelper.deleteTable('old_table');
  ```

- **listTables()**

  Lists all tables in the current database.

  ```javascript
  const tables = await pgHelper.listTables();
  console.log(tables);
  ```

- **renameTable(oldName, newName)**

  Renames an existing table.

  ```javascript
  await pgHelper.renameTable('old_table', 'new_table');
  ```

- **truncateTable(tableName)**

  Truncates an existing table, removing all rows.

  ```javascript
  await pgHelper.truncateTable('table_name');
  ```

- **addColumn(tableName, columnDef)**

  Adds a new column to an existing table.

  ```javascript
  await pgHelper.addColumn('table_name', 'new_column TEXT NULL');
  ```

- **removeColumn(tableName, columnName)**

  Removes a column from an existing table.

  ```javascript
  await pgHelper.removeColumn('table_name', 'column_name');
  ```

- **tableDetails(tableName)**

  Retrieves details about the columns in a table.

  ```javascript
  const details = await pgHelper.tableDetails('table_name');
  console.log(details);
  ```

#### Data Operations

- **insertData(tableName, data)**

  Inserts a new row into a table. If the table or columns do not exist, they will be created automatically.

  ```javascript
  const data = { name: 'John Doe', email: 'john.doe@example.com' };
  await pgHelper.insertData('users', data);
  ```

- **readData(tableName, condition)**

  Reads data from a table based on a condition.

  ```javascript
  const users = await pgHelper.readData('users', 'name = \'John Doe\'');
  console.log(users);
  ```

- **updateData(tableName, condition, newValues)**

  Updates data in a table based on a condition. If the columns do not exist, they will be created automatically.

  ```javascript
  const newValues = { email: 'john.newemail@example.com' };
  await pgHelper.updateData('users', 'name = \'John Doe\'', newValues);
  ```

- **deleteData(tableName, condition)**

  Deletes data from a table based on a condition.

  ```javascript
  await pgHelper.deleteData('users', 'name = \'John Doe\'');
  ```

- **executeSQL(sqlStatement)**

  Executes a raw SQL statement.

  ```javascript
  const result = await pgHelper.executeSQL('SELECT * FROM users');
  console.log(result);
  ```

#### Utility Functions

- **databaseExists(dbName)**

  Checks if a database exists.

  ```javascript
  const exists = await pgHelper.databaseExists('database_name');
  console.log(exists);
  ```

- **tableExists(tableName)**

  Checks if a table exists.

  ```javascript
  const exists = await pgHelper.tableExists('table_name');
  console.log(exists);
  ```

- **columnExists(tableName, columnName)**

  Checks if a column exists in a table.

  ```javascript
  const exists = await pgHelper.columnExists('table_name', 'column_name');
  console.log(exists);
  ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

This project is licensed under the MIT License.


### Notes

- **Environment Variables**: Ensure that your `.env` file is configured correctly with your database credentials.

- **Error Handling**: The examples provided do not include error handling for brevity. Make sure to handle errors appropriately in your application.

- **Security**: Always validate and sanitize user inputs to prevent SQL injection attacks.

This `README.md` file provides a comprehensive overview of your package and includes usage examples for each function. This will help users understand how to use your package effectively.