import mongoose from 'mongoose';
import Habitacion from '../models/habitacion.js';

const esIdValido = (id) => mongoose.isValidObjectId(id);

async function getAll() {
  const habitaciones = await Habitacion.find();
  return habitaciones.map((h) => h.toJSON());
}

async function getById(id) {
  if (!esIdValido(id)) return null;
  const habitacion = await Habitacion.findById(id);
  return habitacion ? habitacion.toJSON() : null;
}

async function create(datos) {
  const habitacion = await Habitacion.create(datos);
  return habitacion.toJSON();
}

async function update(id, datos) {
  if (!esIdValido(id)) return null;
  const habitacion = await Habitacion.findByIdAndUpdate(id, datos, {
    new: true,
    runValidators: true,
  });
  return habitacion ? habitacion.toJSON() : null;
}

async function remove(id) {
  if (!esIdValido(id)) return false;
  const eliminada = await Habitacion.findByIdAndDelete(id);
  return eliminada !== null;
}

export default { getAll, getById, create, update, remove };
