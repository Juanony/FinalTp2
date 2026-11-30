// Genera un JWT de prueba firmado con JWT_SECRET (válido por 1 hora).
// Uso: npm run token
import jwt from 'jsonwebtoken';
import config from '../config/index.js';

const token = jwt.sign({ usuario: 'admin' }, config.JWT_SECRET, { expiresIn: '1h' });

console.log(token);
