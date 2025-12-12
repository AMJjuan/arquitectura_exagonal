const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const UserRepositoryPort = require('../../../ports/UserRepositoryPort');

// --- Configuración de la Base de Datos ---
const dbPath = path.resolve(__dirname, '../../../../database.sqlite');
let db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con la base de datos SQLite:', err.message);
    process.exit(1);
  }
  console.log('Conectado a la base de datos SQLite.');
  initializeDb();
});

// --- Inicialización de la Tabla ---
function initializeDb() {
  const sql = `
    CREATE TABLE IF NOT EXISTS Users (
      id TEXT PRIMARY KEY,
      name TEXT,
      email TEXT
    )
  `;
  db.run(sql, (err) => {
    if (err) {
      console.error('Error al crear la tabla Users:', err.message);
      process.exit(1);
    }
    console.log('Tabla "Users" asegurada.');
  });
}

// --- Implementación del Repositorio ---
class SqliteUserRepository extends UserRepositoryPort {
  
  async save(user) {
    const sql = `
      INSERT INTO Users (id, name, email)
      VALUES (?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        email = excluded.email;
    `;
    return new Promise((resolve, reject) => {
      db.run(sql, [user.id, user.name, user.email], function(err) {
        if (err) {
          console.error('Error en save:', err.message);
          return reject(err);
        }
        resolve(user);
      });
    });
  }

  async findById(id) {
    const sql = 'SELECT * FROM Users WHERE id = ?';
    return new Promise((resolve, reject) => {
      db.get(sql, [id], (err, row) => {
        if (err) {
          console.error('Error en findById:', err.message);
          return reject(err);
        }
        resolve(row || null);
      });
    });
  }

  async findAll() {
    const sql = 'SELECT * FROM Users';
    return new Promise((resolve, reject) => {
      db.all(sql, [], (err, rows) => {
        if (err) {
          console.error('Error en findAll:', err.message);
          return reject(err);
        }
        resolve(rows);
      });
    });
  }

  async remove(id) {
    const sql = 'DELETE FROM Users WHERE id = ?';
    return new Promise((resolve, reject) => {
      db.run(sql, [id], function(err) {
        if (err) {
          console.error('Error en remove:', err.message);
          return reject(err);
        }
        resolve(this.changes > 0);
      });
    });
  }
}

module.exports = SqliteUserRepository;
