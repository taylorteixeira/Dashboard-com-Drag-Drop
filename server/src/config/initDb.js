const { db } = require('./database');
const fs = require('fs');
const path = require('path');

const initializeDatabase = () => {
    return new Promise((resolve, reject) => {
        const schemaPath = path.join(__dirname, '../../database_schema.sql');
                
        fs.readFile(schemaPath, 'utf8', (err, sql) => {
            if (err) {
                console.error(' Erro ao ler arquivo de schema:', err);
                reject(err);
                return;
            }
            
            db.exec(sql, (err) => {
                if (err) {
                    console.error(' Erro ao criar tabelas:', err);
                    reject(err);
                } else {
                    console.log('Banco de dados inicializado com sucesso!');
                    resolve();
                }
            });
        });
    });
};

if (require.main === module) {
    initializeDatabase()
        .then(() => {
            console.log(' Inicialização concluída!');
            process.exit(0);
        })
        .catch((err) => {
            console.error(' Erro durante a inicialização:', err);
            process.exit(1);
        });
}

module.exports = { initializeDatabase };
