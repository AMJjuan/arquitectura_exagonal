class InMemoryUserRepository {
  constructor() {
    this.store = new Map();
  }

  async save(user) {
    this.store.set(user.id, user);
    return user;
  }

  async findById(id) {
    return this.store.get(id) || null;
  }

  async findAll() {
    return Array.from(this.store.values());
  }

  async remove(id) {
    return this.store.delete(id);
  }
}

module.exports = InMemoryUserRepository;
