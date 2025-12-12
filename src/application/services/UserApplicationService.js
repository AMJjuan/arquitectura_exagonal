const { v4: uuidv4 } = require('uuid');

class UserApplicationService {
  constructor(userRepository) {
    if (!userRepository) {
      throw new Error('UserApplicationService requiere una instancia de userRepository.');
    }
    this.userRepository = userRepository;
  }

  async createUser(data) {
    const user = {
      id: uuidv4(),
      name: data.name || data.nombre || '', // Acepta 'name' o 'nombre'
      email: data.email || '' // Mantenemos email como está
    };
    await this.userRepository.save(user);
    return user;
  }

  async getUserById(id) {
    return this.userRepository.findById(id);
  }

  async updateUser(id, data) {
    const existing = await this.userRepository.findById(id);
    if (!existing) return null;
    const updated = Object.assign({}, existing, data);
    await this.userRepository.save(updated);
    return updated;
  }

  async deleteUser(id) {
    const existing = await this.userRepository.findById(id);
    if (!existing) return false;
    await this.userRepository.remove(id);
    return true;
  }

  async listUsers() {
    return this.userRepository.findAll();
  }
}

module.exports = UserApplicationService;
