const express = require('express');
const router = express.Router();

// Este módulo ahora exporta una función que RECIBE el controlador ya construido.
// Ya no se encarga de crear dependencias, solo de definir las rutas.
module.exports = function(userController) {
  
  // Aseguramos el contexto correcto para los métodos del controlador con .bind()
  router.post('/', userController.create.bind(userController));
  router.get('/:id', userController.getById.bind(userController));
  router.get('/', userController.getAll.bind(userController));
  router.put('/:id', userController.update.bind(userController));
  router.delete('/:id', userController.delete.bind(userController));
  
  return router;
};
