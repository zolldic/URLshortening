import { DatabaseSync } from 'node:sqlite';

const database = new DatabaseSync(`./main.db`);

const init = `
  CREATE TABLE IF NOT EXISTS codes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT NOT NULL UNIQUE,
    code TEXT UNIQUE
  );
`

database.exec(init);


export default database;


