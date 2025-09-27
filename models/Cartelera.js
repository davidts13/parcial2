const { getPool, isConnected, sql } = require('../config/database');

class Cartelera {
    constructor(data) {
        this.imdbID = data.imdbID;
        this.Title = data.Title;
        this.Year = data.Year;
        this.Type = data.Type;
        this.Poster = data.Poster;
        this.Estado = data.Estado !== undefined ? data.Estado : true;
        this.Description = data.Description;
        this.Ubication = data.Ubication;
    }

    // Crear nueva película
    static async create(peliculaData) {
        try {
            if (!isConnected()) {
                return {
                    success: false,
                    error: 'Base de datos no conectada',
                    code: 503
                };
            }
            
            const pool = getPool();
            const request = pool.request();
            
            const result = await request
                .input('imdbID', sql.Int, peliculaData.imdbID)
                .input('Title', sql.NVarChar(200), peliculaData.Title)
                .input('Year', sql.Char(4), peliculaData.Year)
                .input('Type', sql.NVarChar(50), peliculaData.Type)
                .input('Poster', sql.NVarChar(500), peliculaData.Poster)
                .input('Estado', sql.Bit, peliculaData.Estado !== undefined ? peliculaData.Estado : true)
                .input('Description', sql.NVarChar(sql.MAX), peliculaData.Description)
                .input('Ubication', sql.NVarChar(100), peliculaData.Ubication)
                .query(`
                    INSERT INTO dbo.Cartelera_1890_22_6717 
                    (imdbID, Title, Year, Type, Poster, Estado, Description, Ubication)
                    VALUES (@imdbID, @Title, @Year, @Type, @Poster, @Estado, @Description, @Ubication);
                    SELECT SCOPE_IDENTITY() as Id;
                `);

            return {
                success: true,
                id: result.recordset[0].Id,
                message: 'Película insertada correctamente'
            };
        } catch (error) {
            if (error.number === 2627) { // Violación de clave única
                return {
                    success: false,
                    error: 'El imdbID ya existe',
                    code: 400
                };
            }
            throw error;
        }
    }

    // Actualizar película por imdbID
    static async updateByImdbID(imdbID, peliculaData) {
        try {
            if (!isConnected()) {
                return {
                    success: false,
                    error: 'Base de datos no conectada',
                    code: 503
                };
            }
            
            const pool = getPool();
            const request = pool.request();
            
            const result = await request
                .input('imdbID', sql.Int, imdbID)
                .input('Title', sql.NVarChar(200), peliculaData.Title)
                .input('Year', sql.Char(4), peliculaData.Year)
                .input('Type', sql.NVarChar(50), peliculaData.Type)
                .input('Poster', sql.NVarChar(500), peliculaData.Poster)
                .input('Estado', sql.Bit, peliculaData.Estado)
                .input('Description', sql.NVarChar(sql.MAX), peliculaData.Description)
                .input('Ubication', sql.NVarChar(100), peliculaData.Ubication)
                .query(`
                    UPDATE dbo.Cartelera_1890_22_6717 
                    SET Title = @Title,
                        Year = @Year,
                        Type = @Type,
                        Poster = @Poster,
                        Estado = @Estado,
                        Description = @Description,
                        Ubication = @Ubication
                    WHERE imdbID = @imdbID
                `);

            if (result.rowsAffected[0] === 0) {
                return {
                    success: false,
                    error: 'Registro no encontrado',
                    code: 404
                };
            }

            return {
                success: true,
                message: 'Registro actualizado correctamente'
            };
        } catch (error) {
            throw error;
        }
    }

    // Obtener todas las películas
    static async getAll() {
        try {
            if (!isConnected()) {
                return {
                    success: false,
                    error: 'Base de datos no conectada',
                    code: 503
                };
            }
            
            const pool = getPool();
            const request = pool.request();
            
            const result = await request.query(`
                SELECT Id, imdbID, Title, Year, Type, Poster, Estado, Description, Ubication
                FROM dbo.Cartelera_1890_22_6717
                ORDER BY Id
            `);

            return {
                success: true,
                data: result.recordset
            };
        } catch (error) {
            throw error;
        }
    }

    // Obtener película por imdbID
    static async getByImdbID(imdbID) {
        try {
            if (!isConnected()) {
                return {
                    success: false,
                    error: 'Base de datos no conectada',
                    code: 503
                };
            }
            
            const pool = getPool();
            const request = pool.request();
            
            const result = await request
                .input('imdbID', sql.Int, imdbID)
                .query(`
                    SELECT Id, imdbID, Title, Year, Type, Poster, Estado, Description, Ubication
                    FROM dbo.Cartelera_1890_22_6717
                    WHERE imdbID = @imdbID
                `);

            return {
                success: true,
                data: result.recordset[0] || null
            };
        } catch (error) {
            throw error;
        }
    }
}

module.exports = Cartelera;