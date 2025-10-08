// Modelo de Usuario con almacenamiento en memoria
// class User {
//   constructor(name, email) {
//     this.id = User.nextId++;
//     this.name = name;
//     this.email = email;
//     this.createdAt = new Date().toISOString();
//   }

  // Validar datos del usuario
  static validate(userData) {
    const errors = [];
    
    if (!userData.name || typeof userData.name !== 'string' || !userData.name.trim()) {
      errors.push('El nombre es requerido');
    }
    
    if (!userData.email || typeof userData.email !== 'string' || !userData.email.trim()) {
      errors.push('El email es requerido');
    } else if (!User.isValidEmail(userData.email.trim())) {
      errors.push('El email no tiene un formato válido');
    }
    
    return errors;
  }

  // Validar formato de email
  // static isValidEmail(email) {
  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   return emailRegex.test(email);
  // }

  // Convertir a objeto plano
//   toJSON() {
//     return {
//       id: this.id,
//       name: this.name,
//       email: this.email,
//       createdAt: this.createdAt
//     };
//   }
// }

// ID autoincremental
User.nextId = 1;

module.exports = User;




