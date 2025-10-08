const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../../database.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error(' Erro ao conectar com o banco de dados:', err.message);
        throw err;
    }
    console.log('Conectado ao banco de dados SQLite');
});

// Habilitar foreign keys
db.run('PRAGMA foreign_keys = ON');

// Função auxiliar para executar queries com promises
const runQuery = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function(err) {
            if (err) {
                reject(err);
            } else {
                resolve({ id: this.lastID, changes: this.changes });
            }
        });
    });
};

const getAllQuery = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
};

const getQuery = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) {
                reject(err);
            } else {
                resolve(row);
            }
        });
    });
};

module.exports = {
    db,
    runQuery,
    getAllQuery,
    getQuery
};
