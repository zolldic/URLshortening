import { database } from "./db.js";

const insertData = database.prepare(`
  INSERT INTO codes (url, code)
  VALUES (?, ?)
  RETURNING id, url, code
`, { returnArrays: true });


const urlLookUp = database.prepare(`
  SELECT * FROM codes
  WHERE url = ?
`, { returnArrays: true });

const shortCodeLookUp = database.prepare(`
  SELECT * FROM codes
  WHERE code = ?
`, { returnArrays: true });

export {
  insertData,
  urlLookUp,
  shortCodeLookUp
}
