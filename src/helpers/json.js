/**
 * Parse JSON text that may start with a UTF-8 byte order mark.
 * @param {string} text - JSON document text
 * @returns {*} parsed JSON value
 */
export function parseJsonText(text) {

  return JSON.parse(text.replace(/^\uFEFF/, ''));

}
