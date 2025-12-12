// Ahora esto es una "fábrica" que crea el controlador con el servicio que le pasemos.
module.exports = (service) => ({
  getAll: async (req, res, next) => {
    try {
      const users = await service.listUsers();
      res.json(users);
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const data = req.body;
      const created = await service.createUser(data);
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  },

  getById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const user = await service.getUserById(id);
      if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json(user);
    } catch (err) {
      next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const { id } = req.params;
      const data = req.body;
      const updated = await service.updateUser(id, data);
      if (!updated) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  },

delete: async (req, res, next) => {
  try {
    const { id } = req.params;
    const removedUser = await service.deleteUser(id);

    if (!removedUser)
      return res.status(404).json({ error: 'Usuario no encontrado' });

    // mostrar nombre y email del usuario eliminado
    res.status(200).json({
      mensaje: "Usuario eliminado correctamente",
    });

  } catch (err) {
    next(err);
  }
}
});
