import sqlite3
from pathlib import Path
from datetime import datetime

db_path = Path(__file__).resolve().parents[2] / "data" / "site.db"

POSTS = [
    {
        "slug": "what-is-dns",
        "title": "What Is DNS and How Does It Work?",
        "excerpt": "A beginner-friendly guide to understanding DNS.",
        "content": "DNS translates domain names into IP addresses so browsers can find servers."
    },
    {
        "slug": "http-vs-https",
        "title": "HTTP vs HTTPS: What’s the Difference?",
        "excerpt": "Understand security, ports, and certificates.",
        "content": "HTTPS encrypts traffic using TLS, while HTTP is unencrypted."
    }
]

conn = sqlite3.connect(db_path)
cur = conn.cursor()

for post in POSTS:
    cur.execute("""
        INSERT OR IGNORE INTO posts (slug, title, excerpt, content, created_at)
        VALUES (?, ?, ?, ?, ?)
    """, (post["slug"], post["title"], post["excerpt"], post["content"], datetime.utcnow()))

conn.commit()
conn.close()

print("Blog posts generated.")