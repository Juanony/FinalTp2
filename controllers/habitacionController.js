import habitacionService from '../services/habitacionService.js';

// Express 5 envía automáticamente al errorHandler los errores de los handlers async.

async function listar(req, res) {
  const habitaciones = await habitacionService.listar();
  res.status(200).json(habitaciones);
}

async function obtenerPorId(req, res) {
  const habitacion = await habitacionService.obtenerPorId(req.params.id);
  res.status(200).json(habitacion);
}

async function crear(req, res) {
  const habitacion = await habitacionService.crear(req.body);
  res.status(201).json(habitacion);
}

async function actualizar(req, res) {
  const habitacion = await habitacionService.actualizar(req.params.id, req.body);
  res.status(200).json(habitacion);
}

async function eliminar(req, res) {
  await habitacionService.eliminar(req.params.id);
  res.status(200).json({ message: `Habitación con id ${req.params.id} eliminada correctamente.` });
}

export default { listar, obtenerPorId, crear, actualizar, eliminar };
