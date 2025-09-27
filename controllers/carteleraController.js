const Cartelera = require('../models/Cartelera');

// POST - Insertar nueva película
const insertarPelicula = async (req, res) => {
    try {
        const { imdbID, Title, Year, Type, Poster, Estado, Description, Ubication } = req.body;

        // Validaciones básicas
        if (!imdbID || !Title || !Year || !Type || !Description || !Ubication) {
            return res.status(400).json({
                codError: "400",
                msgRespuesta: "Solicitud inválida o mal formada (Bad Request)"
            });
        }

        const peliculaData = {
            imdbID: parseInt(imdbID),
            Title,
            Year,
            Type,
            Poster,
            Estado,
            Description,
            Ubication
        };

        const result = await Cartelera.create(peliculaData);

        if (!result.success) {
            return res.status(result.code || 400).json({
                codError: (result.code || 400).toString(),
                msgRespuesta: result.error
            });
        }

        res.status(200).json({
            codError: "200",
            msgRespuesta: "Registro Insertado"
        });

    } catch (error) {
        console.error('Error en insertarPelicula:', error);
        res.status(500).json({
            codError: "500",
            msgRespuesta: "Error interno del servidor"
        });
    }
};

// PUT - Actualizar película existente por imdbID
const actualizarPelicula = async (req, res) => {
    try {
        const { imdbID } = req.params;
        const { Title, Year, Type, Poster, Estado, Description, Ubication } = req.body;

        // Validaciones básicas
        if (!Title || !Year || !Type || !Description || !Ubication || Estado === undefined) {
            return res.status(400).json({
                codError: "400",
                msgRespuesta: "Solicitud inválida o mal formada (Bad Request)"
            });
        }

        const peliculaData = {
            Title,
            Year,
            Type,
            Poster,
            Estado,
            Description,
            Ubication
        };

        const result = await Cartelera.updateByImdbID(parseInt(imdbID), peliculaData);

        if (!result.success) {
            return res.status(result.code || 400).json({
                codError: (result.code || 400).toString(),
                msgRespuesta: result.error
            });
        }

        res.status(200).json({
            codError: "200",
            msgRespuesta: "Registro Insertado"
        });

    } catch (error) {
        console.error('Error en actualizarPelicula:', error);
        res.status(500).json({
            codError: "500",
            msgRespuesta: "Error interno del servidor"
        });
    }
};

// GET - Obtener todas las películas
const obtenerPeliculas = async (req, res) => {
    try {
        const result = await Cartelera.getAll();

        if (!result.success) {
            return res.status(500).json({
                codError: "500",
                msgRespuesta: "Error interno del servidor"
            });
        }

        // Formatear la respuesta según el ejemplo proporcionado
        const peliculasFormateadas = result.data.map(pelicula => ({
            imdbID: pelicula.imdbID.toString(),
            Title: pelicula.Title,
            Year: pelicula.Year,
            Type: pelicula.Type,
            Poster: pelicula.Poster,
            Estado: pelicula.Estado,
            Description: pelicula.Description,
            Ubication: pelicula.Ubication
        }));

        res.status(200).json(peliculasFormateadas);

    } catch (error) {
        console.error('Error en obtenerPeliculas:', error);
        res.status(500).json({
            codError: "500",
            msgRespuesta: "Error interno del servidor"
        });
    }
};

// GET - Obtener película por imdbID
const obtenerPeliculaPorId = async (req, res) => {
    try {
        const { imdbID } = req.params;

        if (!imdbID) {
            return res.status(400).json({
                codError: "400",
                msgRespuesta: "ID de película requerido"
            });
        }

        const result = await Cartelera.getByImdbID(parseInt(imdbID));

        if (!result.success) {
            return res.status(result.code || 500).json({
                codError: (result.code || 500).toString(),
                msgRespuesta: result.error
            });
        }

        if (!result.data) {
            return res.status(404).json({
                codError: "404",
                msgRespuesta: "Película no encontrada"
            });
        }

        res.status(200).json(result.data);

    } catch (error) {
        console.error('Error en obtenerPeliculaPorId:', error);
        res.status(500).json({
            codError: "500",
            msgRespuesta: "Error interno del servidor"
        });
    }
};

module.exports = {
    insertarPelicula,
    actualizarPelicula,
    obtenerPeliculas,
    obtenerPeliculaPorId
};