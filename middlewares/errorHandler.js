import AppError from '../utils/AppError.js';

export function notFoundHandler(req, res, next) {
  next(new AppError(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`));
}

// Middleware de errores (Express lo reconoce por sus 4 parámetros).
// Todas las respuestas de error usan el formato { statusCode, error }.
export function errorHandler(err, req, res, next) {
  let statusCode = 500;
  let mensaje = 'Error interno del servidor.';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    mensaje = err.message;
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    mensaje = 'El cuerpo de la petición no es un JSON válido.';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    mensaje = err.message;
  } else {
    console.error(err);
  }

  res.status(statusCode).json({ statusCode, error: mensaje });
}
