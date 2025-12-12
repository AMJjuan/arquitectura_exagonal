// Puerto (interface) para repositorio de usuarios.
// En JS no hay interfaces, pero podemos usar una clase base para definir el contrato.
// Cualquier adaptador de repositorio que herede de esta clase DEBE implementar estos métodos.
class UserRepositoryPort {
  save(user) {
    throw new Error('Método "save" no implementado');
  }

  findById(id) {
    throw new Error('Método "findById" no implementado');
  }

  findAll() {
    throw new Error('Método "findAll" no implementado');
  }

  remove(id) {
    throw new Error('Método "remove" no implementado');
  }
}

module.exports = UserRepositoryPort;