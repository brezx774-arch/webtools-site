import db from "./db";

export function getPosts() {
  const stmt = db.prepare("SELECT id, slug, title, excerpt, created_at FROM posts ORDER BY created_at DESC");
  return stmt.all();
}