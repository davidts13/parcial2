const sql = require('mssql');
require('dotenv').config();

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: true, // Para Azure SQL
        trustServerCertificate: true, // Permitir certificados auto-firmados
        enableArithAbort: true,
        requestTimeout: 30000,
        connectionTimeout: 30000
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};

let pool;

const connectDB = async () => {
    try {
        if (!pool) {
            pool = await sql.connect(config);
            console.log('✅ Conexión exitosa a SQL Server');
        }
        return pool;
    } catch (error) {
        console.error('❌ Error conectando a la base de datos:', error);
        throw error;
    }
};

const getPool = () => {
    return pool; // Retorna null si no está conectado
};

const isConnected = () => {
    return pool !== null && pool !== undefined;
};

module.exports = {
    connectDB,
    getPool,
    isConnected,
    sql
};