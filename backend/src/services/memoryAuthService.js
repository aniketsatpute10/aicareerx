const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Simple in-memory user store for development when MongoDB is unavailable
class MemoryAuthService {
  constructor() {
    this.users = new Map(); // email -> { id, name, email, password (hashed), role }
    this.nextId = 1;
  }

  async signup(name, email, password, role = 'user') {
    if (this.users.has(email)) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcryptjs.hash(password, 10);
    const id = String(this.nextId++);
    
    const user = {
      id,
      name,
      email,
      password: hashedPassword,
      role
    };

    this.users.set(email, user);
    return { id, name, email, role };
  }

  async login(email, password) {
    const user = this.users.get(email);
    if (!user) {
      throw new Error('User not found');
    }

    const isValid = await bcryptjs.compare(password, user.password);
    if (!isValid) {
      throw new Error('Invalid password');
    }

    return { id: user.id, name: user.name, email: user.email, role: user.role };
  }

  generateToken(user) {
    return jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });
  }
}

module.exports = new MemoryAuthService();
