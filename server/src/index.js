const express = require('express');
const cors = require('cors');
const { initializeDatabase } = require('./config/initDb');
const cardRoutes = require('./routes/cards');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});


app.get('/', (req, res) => {
    res.json({
        message: 'API de Cards - Dashboard com Drag & Drop',
        version: '1.0.0',
        endpoints: {
            cards: {
                getAll: 'GET /api/cards',
                getById: 'GET /api/cards/:id',
                create: 'POST /api/cards',
                update: 'PUT /api/cards/:id',
                delete: 'DELETE /api/cards/:id',
                getBySize: 'GET /api/cards/size/:size'
            }
        },
        documentation: 'Consulte o README.md para mais informações'
    });
});

app.use('/api/cards', cardRoutes);


app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Rota não encontrada',
        path: req.url
    });
});

app.use((err, req, res, next) => {
    console.error('Erro não tratado:', err);
    res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});


const startServer = async () => {
    try {
        // Inicializar banco de dados
        console.log(' Inicializando banco de dados...');
        await initializeDatabase();

        app.listen(PORT, () => {
            console.log(` Servidor rodando na porta ${PORT}`);
            console.log(` http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Erro ao iniciar servidor:', error);
        process.exit(1);
    }
};

// Iniciar o servidor
startServer();

// Tratamento de sinais de encerramento
process.on('SIGINT', () => {
    console.log('\n Encerrando servidor...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n Encerrando servidor...');
    process.exit(0);
});

module.exports = app;
