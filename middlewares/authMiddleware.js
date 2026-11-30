import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import AppError from '../utils/AppError.js';

// Middleware reutilizable: se aplica solo en las rutas que lo necesitan.
export default function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return next(new AppError(401, 'Token no proporcionado. Use el header Authorization: Bearer <token>.'));
  }

  const [esquema, token] = authorization.split(' ');
  if (esquema !== 'Bearer' || !token) {
    return next(new AppError(401, 'Formato de token inválido. Use el header Authorization: Bearer <token>.'));
  }

  try {
    req.user = jwt.verify(token, config.JWT_SECRET);
    return next();
  } catch (error) {
    const mensaje = error.name === 'TokenExpiredError' ? 'El token expiró.' : 'Token inválido.';
    return next(new AppError(403, mensaje));
  }
}
