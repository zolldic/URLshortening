import { insertData } from "./data/models.js";

/**
 *
 * the logic of generating unique short codes need to be replaced
 *  currently I'm converting the auto-generated ID by the database
 *  and converting it to base62
 *  this approch offer uniqueness but it also introduce a an un-wanted predictability
 *  beyond simple demonstration, this approch fails because of this predictability
 *  a proper approach best suited to real-world product/service should use hash funciton (SHA-256) for example
 *  this approach introduce the risk of collisions where two different URLs produce the same 5 first hash prefix.
 *  this can be solve in many ways that I'm not going to explore in this demo.
 */

/* convert Database ID to base62 */
function convertToBase62(n) {
  const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  let res = '';

  while (n > 0) {
    res = CHARS[n % 62] + res;
    n = Math.floor(n / 62);
  }
  return res;
}

/* generate a short code algorithem */
async function generateShortCode(url) {

  const n = Date.now();
  const code = convertToBase62(n);

  insertData.get(url, code);

  return code;
}

export default generateShortCode;
