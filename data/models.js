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

const updateURL = database.prepare(`
  UPDATE codes
  SET url = ?
  WHERE id = ?
  RETURNING id, url, code
`, { returnArrays: true });


const deleteURL = database.prepare(`
  DELETE FROM codes
  WHERE id = ?
`);

export {
  insertData,
  urlLookUp,
  shortCodeLookUp,
  updateURL,
  deleteURL
}
