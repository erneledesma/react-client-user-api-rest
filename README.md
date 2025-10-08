# 👥 React Users Client + API REST

Aplicación completa de gestión de usuarios con React frontend y Node.js API REST backend.

## 🌟 Características

### Frontend (React + Vite)
- ✅ Interfaz moderna con tema oscuro
- ✅ Formulario para crear usuarios
- ✅ Tabla responsive para ver usuarios
- ✅ Eliminación de usuarios
- ✅ Validación de formularios
- ✅ Feedback visual (loading, errores, éxito)

### Backend (Node.js + Express)
- ✅ API REST completa
- ✅ CRUD de usuarios en memoria
- ✅ Validación de datos
- ✅ Emails únicos
- ✅ CORS habilitado
- ✅ Usuarios de ejemplo precargados

## 🚀 Inicio Rápido

### Opción 1: Script Automático (Recomendado)
```bash
./start-dev.sh
```

### Opción 2: Manual

#### Backend (Puerto 3000)
```bash
cd server
npm install
npm run dev
```

#### Frontend (Puerto 5173)
```bash
npm install
npm run dev
```

## 📋 URLs

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **API Health**: http://localhost:3000/health

## 🔧 API Endpoints

- `GET /users` - Obtener todos los usuarios
- `POST /users` - Crear nuevo usuario
- `DELETE /users/:id` - Eliminar usuario
- `GET /health` - Estado del servidor

## 📦 Tecnologías

### Frontend
- React 18
- Vite
- CSS personalizado con variables
- Fetch API

### Backend
- Node.js
- Express
- CORS
- Almacenamiento en memoria

## 📁 Estructura del Proyecto

```
react-users-client/
├── src/                    # Frontend React
│   ├── components/
│   │   ├── UserForm.jsx   # Formulario de usuarios
│   │   └── UsersTable.jsx # Tabla de usuarios
│   ├── App.jsx            # Componente principal
│   ├── api.js             # Cliente API
│   ├── main.jsx           # Punto de entrada
│   └── styles.css         # Estilos CSS
├── server/                 # Backend Node.js
│   ├── models/
│   │   └── User.js        # Modelo de usuario
│   ├── routes/
│   │   └── users.js       # Rutas de usuarios
│   ├── services/
│   │   └── userService.js # Lógica de negocio
│   └── app.js             # Servidor Express
├── index.html             # HTML base
├── vite.config.js         # Configuración Vite
└── start-dev.sh           # Script de inicio
```

## 🎨 Características de UI

- **Diseño Responsivo**: Se adapta a móviles y desktop
- **Tema Oscuro**: Interfaz moderna con gradientes
- **Animaciones Suaves**: Transiciones y efectos visuales
- **Feedback Visual**: Estados de carga y mensajes de error/éxito

## 📊 Datos de Ejemplo

El servidor inicia con usuarios de ejemplo:
- Ana García (ana@example.com)
- Carlos López (carlos@example.com)
- María Rodríguez (maria@example.com)

## ⚠️ Notas Importantes

- Los datos se almacenan en **memoria** y se reinician con cada restart del servidor
- Para persistencia real, conecta una base de datos
- El frontend usa proxy a `/api` que redirige a `localhost:3000`

## 🔄 Scripts Disponibles

```bash
# Frontend
npm run dev          # Desarrollo frontend
npm run build        # Build de producción
npm run preview      # Preview del build

# Backend (desde /server)
npm run dev          # Desarrollo backend con nodemon
npm start            # Producción backend

# Completo
./start-dev.sh       # Inicia frontend + backend
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
