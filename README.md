# 🎬 API REST Cartelera de Películas

API REST desarrollada con Node.js y Express para gestionar una cartelera de películas con operaciones CRUD completas.

## 🚀 Características

- ✅ **POST** `/api/cartelera` - Insertar nueva película
- ✅ **PUT** `/api/cartelera/:imdbID` - Actualizar película existente
- ✅ **GET** `/api/cartelera` - Obtener lista completa de películas
- 📚 **Documentación Swagger** integrada
- 🔒 **Seguridad** con Helmet y CORS
- 🗄️ **Base de datos** SQL Server (Azure)

## 📋 Requisitos

- Node.js 16+ 
- SQL Server (Azure)
- NPM o Yarn

## 🛠️ Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
El archivo `.env` ya está configurado con:
```
PORT=3000
DB_USER=usr_DesaWebDevUMG
DB_PASSWORD=!ngGuast@360
DB_SERVER=svr-sql-ctezo.southcentralus.cloudapp.azure.com
DB_DATABASE=db_DesaWebDevUMG
```

3. **Iniciar el servidor:**
```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```

## 📖 Documentación

Una vez iniciado el servidor, accede a la documentación interactiva:
- **Swagger UI:** http://localhost:3000/api-docs

## 🎯 Endpoints

### 1. POST - Insertar Nueva Película
**URL:** `POST http://localhost:3000/api/cartelera`

**Body (JSON):**
```json
{
    "imdbID": "80000",
    "Title": "Titanes del Atlántico",
    "Year": "2013",
    "Type": "Ciencia Ficcion",
    "Poster": "https://demo/demoimages.png",
    "Estado": true,
    "Description": "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar.",
    "Ubication": "POPCINEMA"
}
```

**Respuesta exitosa:**
```json
{
    "codError": "200",
    "msgRespuesta": "Registro Insertado"
}
```

### 2. PUT - Actualizar Película
**URL:** `PUT http://localhost:3000/api/cartelera/80000`

**Body (JSON):**
```json
{
    "Title": "Titanes del Atlántico",
    "Year": "2013",
    "Type": "Ciencia Ficcion",
    "Poster": "https://demo/demoimages.png",
    "Estado": true,
    "Description": "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar.",
    "Ubication": "POPCINEMA"
}
```

### 3. GET - Obtener Todas las Películas
**URL:** `GET http://localhost:3000/api/cartelera`

**Respuesta:**
```json
[
    {
        "imdbID": "80000",
        "Title": "Titanes del Atlántico",
        "Year": "2013",
        "Type": "Ciencia Ficcion",
        "Poster": "https://demo/demoimages.png",
        "Estado": true,
        "Description": "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar.",
        "Ubication": "POPCINEMA"
    }
]
```

## 🗄️ Estructura de la Base de Datos

```sql
CREATE TABLE dbo.Cartelera_1890_22_6717 (
    Id           INT IDENTITY(1,1) PRIMARY KEY,
    imdbID       INT            NOT NULL UNIQUE,
    Title        NVARCHAR(200)  NOT NULL,
    Year         CHAR(4)        NOT NULL,
    Type         NVARCHAR(50)   NOT NULL,
    Poster       NVARCHAR(500)  NULL,
    Estado       BIT            NOT NULL DEFAULT 1,
    Description  NVARCHAR(MAX)  NOT NULL,
    Ubication    NVARCHAR(100)  NOT NULL
);
```

## 📁 Estructura del Proyecto

```
DAVID/
├── config/
│   └── database.js          # Configuración de base de datos
├── controllers/
│   └── carteleraController.js # Controladores de la API
├── models/
│   └── Cartelera.js         # Modelo de datos
├── routes/
│   └── cartelera.js         # Rutas de la API
├── .env                     # Variables de entorno
├── package.json             # Dependencias del proyecto
├── server.js                # Servidor principal
└── README.md                # Documentación
```

## 🔧 Scripts Disponibles

- `npm start` - Iniciar servidor en producción
- `npm run dev` - Iniciar servidor en desarrollo con nodemon

## 🛡️ Códigos de Respuesta

- **200** - Operación exitosa
- **400** - Solicitud inválida o mal formada
- **404** - Registro no encontrado
- **500** - Error interno del servidor

## 🎯 Pruebas

Puedes probar la API usando:
- **Swagger UI:** http://localhost:3000/api-docs
- **Postman** o **Insomnia**
- **curl** desde la terminal

### Ejemplo con curl:

```bash
# POST - Insertar película
curl -X POST http://localhost:3000/api/cartelera \
  -H "Content-Type: application/json" \
  -d '{
    "imdbID": "80000",
    "Title": "Titanes del Atlántico",
    "Year": "2013",
    "Type": "Ciencia Ficcion",
    "Poster": "https://demo/demoimages.png",
    "Estado": true,
    "Description": "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar.",
    "Ubication": "POPCINEMA"
  }'

# GET - Obtener todas las películas
curl http://localhost:3000/api/cartelera
```

## 🚀 Despliegue

Para desplegar en producción, asegúrate de:
1. Configurar las variables de entorno correctas
2. Usar HTTPS en producción
3. Configurar un proxy reverso (nginx)
4. Implementar logging adecuado

---

**¡API lista para usar! 🎉**