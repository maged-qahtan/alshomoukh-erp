/** Protect spreadsheet exports from formula injection while retaining numeric cells. */
export function csvCell(value: unknown): string {
  let text = String(value ?? "");
  if (typeof value !== "number" && (/^[\s\uFEFF]*[=+\-@＝＋－＠]/u.test(text) || /^[\t\r\n]/u.test(text))) {
    text = "'" + text;
  }
  return '"' + text.replaceAll('"', '""') + '"';
}
