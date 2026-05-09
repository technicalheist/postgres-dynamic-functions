const database = require('./lib/database');
const table = require('./lib/table');
const data = require('./lib/data');
const utils = require('./lib/utils');
const config = require('./lib/db'); 
module.exports = {
    ...database,
    ...table,
    ...data,
    ...utils,
    ...config
};
