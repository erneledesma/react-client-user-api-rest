const User = require('../models/User');

// Almacenamiento en memoria
let users = [];

// Inicializar con algunos usuarios de ejemplo
// const initializeUsers = () => {
//   if (users.length === 0) {
//     users.push(new User('Ana García', 'ana@example.com'));
//     users.push(new User('Carlos López', 'carlos@example.com'));
//     users.push(new User('María Rodríguez', 'maria@example.com'));
//     console.log('✅ Usuarios de ejemplo inicializados');
//   }
// };

// Servicios para manejar usuarios
const userService = {
  // Obtener todos los usuarios
  getAllUsers() {
    return users.map(user => user.toJSON());
  },

  // Obtener usuario por ID
  getUserById(id) {
    const user = users.find(u => u.id === parseInt(id));
    return user ? user.toJSON() : null;
  },

  // Crear nuevo usuario
  createUser(userData) {
    // Validar datos
    // const errors = User.validate(userData);
    // if (errors.length > 0) {
    //   throw new Error(errors.join(', '));
    // }

    // Verificar email único
    const existingUser = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existingUser) {
      throw new Error('Ya existe un usuario con ese email');
    }

    // Crear nuevo usuario
    const newUser = new User(userData.name.trim(), userData.email.trim());
    users.push(newUser);
    
    console.log(`✅ Usuario creado: ${newUser.name} (ID: ${newUser.id})`);
    return newUser.toJSON();
  },

  // Eliminar usuario
  // deleteUser(id) {
  //   const userIndex = users.findIndex(u => u.id === parseInt(id));
  //   if (userIndex === -1) {
  //     throw new Error('Usuario no encontrado');
  //   }

  //   const deletedUser = users.splice(userIndex, 1)[0];
  //   console.log(`🗑️ Usuario eliminado: ${deletedUser.name} (ID: ${deletedUser.id})`);
  //   return true;
  // },

  // Obtener estadísticas
  getStats() {
    return {
      totalUsers: users.length,
      lastCreated: users.length > 0 ? users[users.length - 1].createdAt : null
    };
  }
};

// Inicializar usuarios de ejemplo
initializeUsers();

module.exports = userService;





