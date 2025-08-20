# TravCoding API v1.0

API REST completa con Express, Node.js, TypeScript y MongoDB para autenticación y gestión de usuarios.

## 🚀 Características

- **Autenticación JWT** con refresh tokens
- **Gestión de usuarios** completa (CRUD)
- **Sistema de roles** (admin, moderator, user)
- **Validación de datos** con express-validator
- **Seguridad** con helmet, rate limiting y CORS
- **Base de datos MongoDB** con Mongoose
- **TypeScript** para mejor desarrollo
- **Logging** con Morgan
- **Manejo de errores** centralizado

## 📋 Prerrequisitos

- Node.js (v16 o superior)
- MongoDB (local o Atlas)
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd api2
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp env.example .env
```

Editar el archivo `.env` con tus configuraciones:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/travcoding_api

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_REFRESH_EXPIRES_IN=30d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Security
BCRYPT_ROUNDS=12
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
```

5. **Construir para producción**
```bash
npm run build
npm start
```

## 📚 Endpoints de la API

### Base URL
```
http://localhost:3000/api
```

### Autenticación

#### POST `/auth/register`
Registrar un nuevo usuario.

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user_id",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "role": "user",
      "isEmailVerified": false,
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "tokens": {
      "accessToken": "jwt_token",
      "refreshToken": "refresh_token",
      "expiresIn": "7d"
    }
  }
}
```

#### POST `/auth/login`
Iniciar sesión.

**Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

#### POST `/auth/logout`
Cerrar sesión.

**Body:**
```json
{
  "refreshToken": "refresh_token"
}
```

#### POST `/auth/refresh`
Renovar token de acceso.

**Body:**
```json
{
  "refreshToken": "refresh_token"
}
```

#### GET `/auth/profile`
Obtener perfil del usuario actual.

**Headers:**
```
Authorization: Bearer access_token
```

#### POST `/auth/change-password`
Cambiar contraseña.

**Headers:**
```
Authorization: Bearer access_token
```

**Body:**
```json
{
  "currentPassword": "OldPass123!",
  "newPassword": "NewPass123!"
}
```

### Gestión de Usuarios (Admin)

#### GET `/users`
Obtener todos los usuarios (con paginación y filtros).

**Headers:**
```
Authorization: Bearer admin_access_token
```

**Query Parameters:**
- `page`: Número de página (default: 1)
- `limit`: Elementos por página (default: 10)
- `search`: Búsqueda por nombre, apellido o email
- `role`: Filtrar por rol (admin, moderator, user)
- `isActive`: Filtrar por estado activo (true/false)

#### GET `/users/stats`
Obtener estadísticas de usuarios.

**Headers:**
```
Authorization: Bearer admin_access_token
```

#### GET `/users/:id`
Obtener usuario por ID.

**Headers:**
```
Authorization: Bearer admin_access_token
```

#### PUT `/users/:id`
Actualizar usuario.

**Headers:**
```
Authorization: Bearer admin_access_token
```

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "role": "moderator",
  "isActive": true,
  "isEmailVerified": true,
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01",
  "avatar": "https://example.com/avatar.jpg"
}
```

#### DELETE `/users/:id`
Eliminar usuario.

**Headers:**
```
Authorization: Bearer admin_access_token
```

#### PATCH `/users/:id/deactivate`
Desactivar usuario.

**Headers:**
```
Authorization: Bearer admin_access_token
```

#### PATCH `/users/:id/activate`
Activar usuario.

**Headers:**
```
Authorization: Bearer admin_access_token
```

### Gestión de Perfil

#### GET `/users/profile`
Obtener perfil del usuario actual.

**Headers:**
```
Authorization: Bearer access_token
```

#### PUT `/users/profile`
Actualizar perfil del usuario actual.

**Headers:**
```
Authorization: Bearer access_token
```

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01",
  "avatar": "https://example.com/avatar.jpg"
}
```

## 🔐 Autenticación

La API utiliza JWT (JSON Web Tokens) para la autenticación:

1. **Access Token**: Token de corta duración (7 días por defecto)
2. **Refresh Token**: Token de larga duración (30 días por defecto)

### Headers requeridos
```
Authorization: Bearer <access_token>
```

### Manejo de tokens
- Los access tokens expiran y deben renovarse usando el refresh token
- Los refresh tokens se invalidan al hacer logout
- Cada usuario puede tener hasta 5 refresh tokens activos

## 🛡️ Seguridad

- **Rate Limiting**: 100 requests por 15 minutos por IP
- **CORS**: Configurado para permitir requests desde el frontend
- **Helmet**: Headers de seguridad
- **Validación**: Todos los inputs son validados
- **Encriptación**: Contraseñas encriptadas con bcrypt
- **JWT**: Tokens firmados y verificados

## 📊 Estructura de la Base de Datos

### Usuario (User)
```typescript
{
  firstName: string;           // Requerido, 2-50 caracteres
  lastName: string;           // Requerido, 2-50 caracteres
  email: string;              // Requerido, único, validado
  password: string;           // Requerido, encriptado, 8+ caracteres
  role: 'admin' | 'user' | 'moderator'; // Default: 'user'
  isActive: boolean;          // Default: true
  isEmailVerified: boolean;   // Default: false
  avatar?: string;            // URL opcional
  phone?: string;             // Opcional, validado
  dateOfBirth?: Date;         // Opcional, edad mínima 13 años
  lastLogin?: Date;           // Actualizado automáticamente
  refreshTokens: string[];    // Array de refresh tokens
  createdAt: Date;            // Timestamp automático
  updatedAt: Date;            // Timestamp automático
}
```

## 🚨 Códigos de Error

- `400`: Bad Request - Datos inválidos
- `401`: Unauthorized - Token inválido o expirado
- `403`: Forbidden - Permisos insuficientes
- `404`: Not Found - Recurso no encontrado
- `429`: Too Many Requests - Rate limit excedido
- `500`: Internal Server Error - Error del servidor

## 🧪 Testing

Para probar la API, puedes usar:

1. **Postman** o **Insomnia**
2. **cURL** desde la terminal
3. **Thunder Client** (extensión de VS Code)

### Ejemplo con cURL

```bash
# Registrar usuario
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'

# Obtener perfil (con token)
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 📝 Scripts Disponibles

- `npm run dev`: Ejecutar en modo desarrollo con nodemon
- `npm run build`: Compilar TypeScript a JavaScript
- `npm start`: Ejecutar en modo producción
- `npm run lint`: Ejecutar linter (si está configurado)

## 🔧 Configuración de Desarrollo

### Variables de Entorno

| Variable | Descripción | Default |
|----------|-------------|---------|
| `PORT` | Puerto del servidor | 3000 |
| `NODE_ENV` | Entorno de ejecución | development |
| `MONGODB_URI` | URI de conexión a MongoDB | mongodb://localhost:27017/travcoding_api |
| `JWT_SECRET` | Clave secreta para JWT | - |
| `JWT_EXPIRES_IN` | Duración del access token | 7d |
| `JWT_REFRESH_SECRET` | Clave secreta para refresh token | - |
| `JWT_REFRESH_EXPIRES_IN` | Duración del refresh token | 30d |
| `RATE_LIMIT_WINDOW_MS` | Ventana de rate limiting | 900000 (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Máximo de requests por ventana | 100 |
| `CORS_ORIGIN` | Origen permitido para CORS | http://localhost:5173 |
| `BCRYPT_ROUNDS` | Rondas de encriptación bcrypt | 12 |

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la documentación
2. Verifica las variables de entorno
3. Revisa los logs del servidor
4. Abre un issue en el repositorio

---

**Desarrollado con ❤️ para TravCoding**
