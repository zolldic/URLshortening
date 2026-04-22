import { database } from "./db.js";

const insertData = database.prepare(`
  INSERT INTO codes (url, code)
  VALUES (?, ?)
  RETURNING id, url, code
`, { returnArrays: true });


export {
  insertData,
}
