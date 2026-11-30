# API Hotel - Final Taller de Programación 2

Alumno: **Juan Cruz Onorato Estrada**

API RESTful en Node.js + Express para gestionar las habitaciones de un hotel. Usa autenticación JWT en las rutas de edición y eliminación, y genera un CSV con datos de la PokeAPI.

## Requisitos

- Node.js 18 o superior (usa `fetch` nativo).
- Opcional: un cluster de MongoDB Atlas (solo si se usa `DB_PROVIDER=mongo`).

## Instalación

```bash
npm install
cp .env.example .env    # en Windows: copy .env.example .env
```

## Variables de entorno

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto del servidor | `3000` |
| `JWT_SECRET` | Clave para firmar y verificar los JWT | `supersecret` |
| `DB_PROVIDER` | Persistencia: `json` o `mongo` | `json` |
| `MONGO_URI` | Cadena de conexión (solo con `DB_PROVIDER=mongo`) | `mongodb+srv://usuario:password@cluster.mongodb.net/hotel` |

## Ejecución

### Con archivo JSON (`database/database.json`)

```env
PORT=3000
JWT_SECRET=supersecret
DB_PROVIDER=json
```

```bash
npm start
```

Los datos se guardan en `database/database.json`.

### Con MongoDB Atlas

```env
PORT=3000
JWT_SECRET=supersecret
DB_PROVIDER=mongo
MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/hotel
```

```bash
npm start
```

Los datos se guardan en la colección `habitaciones`.

## Autenticación (JWT)

Las rutas `PUT` y `DELETE` requieren el header:

```
Authorization: Bearer <token>
```

Para generar un token de prueba (válido por 1 hora, firmado con `JWT_SECRET`):

```bash
npm run token
```

- Sin token o con un formato incorrecto: **401**.
- Token inválido o vencido: **403**.

## Endpoints

| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| POST | `/api/v1/habitaciones` | Crear habitación (201) | No |
| GET | `/api/v1/habitaciones` | Listar habitaciones | No |
| GET | `/api/v1/habitaciones/:id` | Obtener habitación (200 / 404) | No |
| PUT | `/api/v1/habitaciones/:id` | Editar habitación | Sí |
| DELETE | `/api/v1/habitaciones/:id` | Eliminar habitación | Sí |
| GET | `/api/v1/pokemon/csv` | Generar CSV de Pokémon 1 al 15 | No |

### Habitación

| Campo | Tipo | Requerido |
|---|---|---|
| `id` | UUID (JSON) u ObjectId (Mongo) | Generado automáticamente |
| `nombre` | string | Sí |
| `plazasDisponibles` | integer | Sí |
| `fechaAlta` | date ISO 8601 (`YYYY-MM-DD`) | No (por defecto: fecha actual) |

### Reglas de negocio

- `nombre` no puede estar vacío.
- `plazasDisponibles` debe ser un entero mayor o igual a 0.
- En el `PUT` (se envían `nombre` y `plazasDisponibles`; `fechaAlta` es opcional), `plazasDisponibles` solo puede quedar igual o aumentar exactamente en 1 respecto del valor guardado. Por ejemplo, si hoy vale 2, los valores válidos son 2 y 3; 1, 4 o 10 dan 400.

### Formato de errores

Todas las respuestas de error tienen este formato:

```json
{
  "statusCode": 400,
  "error": "Mensaje descriptivo"
}
```

### CSV de Pokémon

`GET /api/v1/pokemon/csv` consulta en secuencia `https://pokeapi.co/api/v2/pokemon/{id}` para los ids 1 a 15. Arma un CSV con las columnas `id,name,height,weight,base_experience`, lo guarda en `database/pokemon_15.csv` y lo devuelve con `Content-Type: text/csv` como descarga.

## Pruebas

Las pruebas manuales están en `tests/test.endpoints.http`. Se ejecutan con la extensión REST Client de VS Code, y el archivo incluye las instrucciones para generar el JWT.

## Estructura

```
app.js                 Configuración de Express, rutas y manejo de errores
index.js               Punto de entrada (conexión a Mongo si corresponde + listen)
config/                Variables de entorno
controllers/           Capa HTTP
services/              Reglas de negocio y consumo de la PokeAPI
repository/            Acceso a datos (Mongo y JSON, misma interfaz)
models/                Schema de Mongoose
routes/                Definición de rutas
middlewares/           JWT y manejo centralizado de errores
utils/                 Clase AppError
scripts/               Generador de JWT de prueba
database/              database.json y pokemon_15.csv
tests/                 test.endpoints.http
```
