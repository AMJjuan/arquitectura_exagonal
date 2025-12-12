require('dotenv').config();
const express = require('express');

// 1. Importar las piezas de la arquitectura
const SqliteUserRepository = require('./src/adapters/out/persistence/SqliteUserRepository');
const UserApplicationService = require('./src/application/services/UserApplicationService');
const userControllerFactory = require('./src/adapters/in/controllers/UserController');
const userRoutesFactory = require('./src/adapters/in/controllers/routes');

// 2. Construir las dependencias (Inyección de Dependencias)
const userRepository = new SqliteUserRepository(process.env.DB_PATH || './database.sqlite');
const userAppService = new UserApplicationService(userRepository);
const userController = userControllerFactory(userAppService);
const userRoutes = userRoutesFactory(userController); // Esto nos da el router de Express

// 3. Configurar la aplicación Express
const app = express();

// Middleware
app.use(express.json());

// Rutas
app.use('/api/usuarios', userRoutes); // Usar el router para las rutas de usuarios

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido a la Arquitectura Hexagonal',
    endpoints: {
      usuarios: '/api/usuarios',
      crearUsuario: 'POST /api/usuarios',
      obtenerUsuario: 'GET /api/usuarios/:id',
      actualizarUsuario: 'PUT /api/usuarios/:id',
      eliminarUsuario: 'DELETE /api/usuarios/:id'
    }
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});