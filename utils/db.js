import * as SQLite from 'expo-sqlite';

let db = null;

async function getDb() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('cookbook.db');
  }
  return db;
}

export async function initDB() {
  try {
    const database = await getDb();
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        ingredients TEXT,
        instructions TEXT,
        image TEXT
      );
    `);
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

export async function insertRecipe({ name, ingredients, instructions, image }) {
  try {
    const database = await getDb();
    const result = await database.runAsync(
      'INSERT INTO recipes (name, ingredients, instructions, image) VALUES (?, ?, ?, ?);',
      [name, ingredients, instructions, image]
    );
    return result;
  } catch (error) {
    console.error('Insert recipe error:', error);
    throw error;
  }
}

export async function fetchAllRecipes() {
  try {
    const database = await getDb();
    const rows = await database.getAllAsync('SELECT * FROM recipes;');
    return rows || [];
  } catch (error) {
    console.error('Fetch all recipes error:', error);
    return [];
  }
}

export async function fetchRecipeById(id) {
  try {
    const database = await getDb();
    const rows = await database.getAllAsync('SELECT * FROM recipes WHERE id = ?;', [id]);
    return rows[0] ?? null;
  } catch (error) {
    console.error('Fetch recipe by id error:', error);
    return null;
  }
}

export async function deleteRecipe(id) {
  try {
    const database = await getDb();
    await database.runAsync('DELETE FROM recipes WHERE id = ?;', [id]);
  } catch (error) {
    console.error('Delete recipe error:', error);
    throw error;
  }
}

export async function updateRecipe({ id, name, ingredients, instructions, image }) {
  try {
    const database = await getDb();
    await database.runAsync(
      'UPDATE recipes SET name = ?, ingredients = ?, instructions = ?, image = ? WHERE id = ?;',
      [name, ingredients, instructions, image, id]
    );
  } catch (error) {
    console.error('Update recipe error:', error);
    throw error;
  }
}
