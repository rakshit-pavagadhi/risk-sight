import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

export let db: Database;

export const initDb = async () => {
  db = await open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS QuoteRequest (
      id TEXT PRIMARY KEY,
      customer TEXT NOT NULL,
      project TEXT NOT NULL,
      status TEXT NOT NULL,
      estimated_value REAL NOT NULL,
      created_date TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS AnalysisResult (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quote_id TEXT NOT NULL,
      risk TEXT NOT NULL,
      confidence REAL NOT NULL,
      missing_items TEXT NOT NULL,
      analyzed_at TEXT NOT NULL,
      FOREIGN KEY(quote_id) REFERENCES QuoteRequest(id)
    );
  `);
};