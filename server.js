const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const { connectDB } = require('./config/database');
const carteleraRoutes = require('./routes/cartelera');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de seguridad
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Configuración de Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API REST Cartelera de Películas',
            version: '1.0.0',
            description: 'API para gestión de cartelera de películas con operaciones CRUD',
            contact: {
                name: 'Desarrollador',
                email: 'developer@example.com'
            }
        },
        servers: [
            {
                url: `http://localhost:${PORT}`,
                description: 'Servidor de desarrollo'
            }
        ],
        tags: [
            {
                name: 'Cartelera',
                description: 'Operaciones relacionadas con la cartelera de películas'
            }
        ]
    },
    apis: ['./routes/*.js'], // Rutas donde están las definiciones de Swagger
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Ruta para la documentación de Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'API Cartelera - Documentación'
}));

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({
        message: '🎬 API REST Cartelera de Películas',
        version: '1.0.0',
        endpoints: {
            'POST /api/cartelera': 'Insertar nueva película',
            'PUT /api/cartelera/:imdbID': 'Actualizar película por imdbID',
            'GET /api/cartelera': 'Obtener todas las películas'
        },
        documentation: `/api-docs`,
        status: 'Servidor funcionando correctamente ✅'
    });
});

// Rutas de la API
app.use('/api/cartelera', carteleraRoutes);

// Middleware para rutas no encontradas
app.use('*', (req, res) => {
    res.status(404).json({
        codError: "404",
        msgRespuesta: "Endpoint no encontrado"
    });
});

// Middleware global de manejo de errores
app.use((error, req, res, next) => {
    console.error('Error no manejado:', error);
    res.status(500).json({
        codError: "500",
        msgRespuesta: "Error interno del servidor"
    });
});

// Función para iniciar el servidor
const startServer = async () => {
    try {
        console.log('🔄 Iniciando servidor...');
        console.log('🔄 Intentando conectar a la base de datos...');
        
        // Conectar a la base de datos
        await connectDB();
        
        // Iniciar el servidor
        app.listen(PORT, () => {
            console.log(`
🚀 ========================================
   Servidor iniciado exitosamente
🚀 ========================================
📍 URL: http://localhost:${PORT}
📚 Documentación: http://localhost:${PORT}/api-docs
🎬 API Cartelera: http://localhost:${PORT}/api/cartelera
⚡ Entorno: ${process.env.NODE_ENV || 'development'}
🕐 Fecha: ${new Date().toLocaleString()}
========================================
            `);
        });
    } catch (error) {
        console.error('❌ Error al iniciar el servidor:', error);
        console.error('❌ Detalles del error:', error.message);
        
        // Iniciar servidor sin conexión a BD para pruebas
        console.log('⚠️  Iniciando servidor sin conexión a base de datos para pruebas...');
        app.listen(PORT, () => {
            console.log(`
⚠️  ========================================
   Servidor iniciado SIN base de datos
⚠️  ========================================
📍 URL: http://localhost:${PORT}
📚 Documentación: http://localhost:${PORT}/api-docs
🎬 API Cartelera: http://localhost:${PORT}/api/cartelera
⚠️  NOTA: Funciones de BD no disponibles
========================================
            `);
        });
    }
};

// Manejo de cierre graceful
process.on('SIGINT', () => {
    console.log('\n🛑 Cerrando servidor...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n🛑 Cerrando servidor...');
    process.exit(0);
});

// Iniciar el servidor
startServer();

module.exports = app;