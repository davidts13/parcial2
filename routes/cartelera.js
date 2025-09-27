const express = require('express');
const router = express.Router();
const { insertarPelicula, actualizarPelicula, obtenerPeliculas, obtenerPeliculaPorId } = require('../controllers/carteleraController');

// Endpoint de prueba sin base de datos
router.get('/test', (req, res) => {
    res.json({
        success: true,
        message: 'API funcionando correctamente',
        timestamp: new Date().toISOString(),
        endpoints: [
            'GET /api/cartelera/test - Endpoint de prueba',
            'GET /api/cartelera/demo - Datos de demostración',
            'POST /api/cartelera - Crear película',
            'PUT /api/cartelera/:imdbID - Actualizar película',
            'GET /api/cartelera - Obtener todas las películas',
            'GET /api/cartelera/:imdbID - Obtener película por ID'
        ]
    });
});

// Endpoint con datos de demostración
router.get('/demo', (req, res) => {
    const demoData = [
        {
            "imdbID": "80000",
            "Title": "Titanic del Atlántico",
            "Year": "2017",
            "Type": "Ciencia Ficción",
            "Poster": "https://demo.demoimages.png",
            "Estado": true,
            "Description": "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar.",
            "Ubication": "POPCINEMA"
        },
        {
            "imdbID": "90000",
            "Title": "Aventura Espacial",
            "Year": "2020",
            "Type": "Aventura",
            "Poster": "https://demo.demoimages2.png",
            "Estado": true,
            "Description": "Una épica aventura en el espacio exterior",
            "Ubication": "CINEMARK"
        }
    ];
    
    res.json({
        success: true,
        data: demoData,
        message: 'Datos de demostración - API funcionando sin base de datos'
    });
});

/**
 * @swagger
 * components:
 *   schemas:
 *     Pelicula:
 *       type: object
 *       required:
 *         - imdbID
 *         - Title
 *         - Year
 *         - Type
 *         - Description
 *         - Ubication
 *       properties:
 *         imdbID:
 *           type: string
 *           description: ID único de la película en IMDB
 *           example: "80000"
 *         Title:
 *           type: string
 *           description: Título de la película
 *           example: "Titanes del Atlántico"
 *         Year:
 *           type: string
 *           description: Año de la película
 *           example: "2013"
 *         Type:
 *           type: string
 *           description: Género de la película
 *           example: "Ciencia Ficcion"
 *         Poster:
 *           type: string
 *           description: URL del póster
 *           example: "https://demo/demoimages.png"
 *         Estado:
 *           type: boolean
 *           description: Estado activo/inactivo
 *           example: true
 *         Description:
 *           type: string
 *           description: Descripción de la película
 *           example: "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar."
 *         Ubication:
 *           type: string
 *           description: Ubicación del cine
 *           example: "POPCINEMA"
 *     RespuestaExito:
 *       type: object
 *       properties:
 *         codError:
 *           type: string
 *           example: "200"
 *         msgRespuesta:
 *           type: string
 *           example: "Registro Insertado"
 *     RespuestaError:
 *       type: object
 *       properties:
 *         codError:
 *           type: string
 *           example: "400"
 *         msgRespuesta:
 *           type: string
 *           example: "Solicitud inválida o mal formada (Bad Request)"
 */

/**
 * @swagger
 * /api/cartelera:
 *   post:
 *     summary: Insertar nueva película
 *     tags: [Cartelera]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pelicula'
 *     responses:
 *       200:
 *         description: Película insertada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaExito'
 *       400:
 *         description: Error de solicitud inválida
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *       500:
 *         description: Error interno del servidor
 */
router.post('/', insertarPelicula);

/**
 * @swagger
 * /api/cartelera/{imdbID}:
 *   put:
 *     summary: Actualizar película existente por imdbID
 *     tags: [Cartelera]
 *     parameters:
 *       - in: path
 *         name: imdbID
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la película en IMDB
 *         example: "80000"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Title
 *               - Year
 *               - Type
 *               - Estado
 *               - Description
 *               - Ubication
 *             properties:
 *               Title:
 *                 type: string
 *                 example: "Titanes del Atlántico"
 *               Year:
 *                 type: string
 *                 example: "2013"
 *               Type:
 *                 type: string
 *                 example: "Ciencia Ficcion"
 *               Poster:
 *                 type: string
 *                 example: "https://demo/demoimages.png"
 *               Estado:
 *                 type: boolean
 *                 example: true
 *               Description:
 *                 type: string
 *                 example: "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar."
 *               Ubication:
 *                 type: string
 *                 example: "POPCINEMA"
 *     responses:
 *       200:
 *         description: Película actualizada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaExito'
 *       404:
 *         description: Registro no encontrado
 *       400:
 *         description: Solicitud inválida
 *       500:
 *         description: Error interno del servidor
 */
router.put('/:imdbID', actualizarPelicula);

/**
 * @swagger
 * /api/cartelera:
 *   get:
 *     summary: Obtener lista completa de películas
 *     tags: [Cartelera]
 *     responses:
 *       200:
 *         description: Lista de películas obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Pelicula'
 *       500:
 *         description: Error interno del servidor
 */
router.get('/', obtenerPeliculas);

/**
 * @swagger
 * /api/cartelera/{imdbID}:
 *   get:
 *     summary: Obtener película por ID
 *     tags: [Cartelera]
 *     parameters:
 *       - in: path
 *         name: imdbID
 *         schema:
 *           type: string
 *         required: true
 *         description: ID único de la película
 *         example: "80000"
 *     responses:
 *       200:
 *         description: Película encontrada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pelicula'
 *       404:
 *         description: Película no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 */
router.get('/:imdbID', obtenerPeliculaPorId);

module.exports = router;