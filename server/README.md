# API REST - Gestión de Usuarios

API REST completa construida con Node.js y Express para gestionar usuarios en memoria.

## 🚀 Características

- ✅ CRUD completo de usuarios (Crear, Leer, Eliminar)
- ✅ Almacenamiento en memoria (reinicia con cada servidor)
- ✅ Validación de datos
- ✅ Emails únicos
- ✅ Usuarios de ejemplo precargados
- ✅ CORS habilitado para el frontend
- ✅ Manejo de errores

## 📋 Endpoints Disponibles

### Usuarios
- `GET /users` - Obtener todos los usuarios
- `GET /users/:id` - Obtener usuario por ID
- `POST /users` - Crear nuevo usuario
- `DELETE /users/:id` - Eliminar usuario

### Otros
- `GET /health` - Estado del servidor
- `GET /users/stats` - Estadísticas de usuarios

## 📦 Instalación

```bash
# Instalar dependencias del servidor
cd server
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start
```

## 🔧 Uso

### Crear Usuario
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Juan Pérez", "email": "juan@example.com"}'
```

### Obtener Usuarios
```bash
curl http://localhost:3000/users
```

### Eliminar Usuario
```bash
curl -X DELETE http://localhost:3000/users/1
```

## 📁 Estructura

```
server/
├── app.js              # Servidor principal
├── models/
│   └── User.js         # Modelo de usuario
├── services/
│   └── userService.js  # Lógica de negocio
├── routes/
│   └── users.js        # Rutas de usuarios
└── package.json        # Dependencias del servidor
```

## 🔄 Datos de Ejemplo

El servidor se inicia con 3 usuarios de ejemplo:
- Ana García (ana@example.com)
- Carlos López (carlos@example.com)  
- María Rodríguez (maria@example.com)

## ⚠️ Nota Importante

Los datos se almacenan en memoria, por lo que se reinician cada vez que se reinicia el servidor. Para persistencia real, conecta una base de datos como MongoDB, PostgreSQL, etc.





