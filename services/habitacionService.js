import habitacionRepository from '../repository/index.js';
import AppError from '../utils/AppError.js';

const FORMATO_FECHA_ISO = /^(\d{4})-(\d{2})-(\d{2})(T[\d:.]+(Z|[+-]\d{2}:\d{2})?)?$/;

// Fecha actual en hora local con formato YYYY-MM-DD.
function fechaActual() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function validarNombre(nombre) {
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new AppError(400, 'El campo "nombre" es obligatorio y no puede estar vacío.');
  }
  return nombre.trim();
}

function validarPlazas(plazasDisponibles) {
  if (!Number.isInteger(plazasDisponibles) || plazasDisponibles < 0) {
    throw new AppError(400, 'El campo "plazasDisponibles" es obligatorio y debe ser un entero mayor o igual a cero.');
  }
  return plazasDisponibles;
}

// Acepta fechas ISO 8601 (YYYY-MM-DD o fecha y hora) y las guarda como YYYY-MM-DD.
function validarFechaAlta(fechaAlta) {
  const coincidencia = typeof fechaAlta === 'string' ? fechaAlta.match(FORMATO_FECHA_ISO) : null;
  if (!coincidencia) {
    throw new AppError(400, 'El campo "fechaAlta" debe ser una fecha ISO 8601 válida (YYYY-MM-DD).');
  }

  const [, anio, mes, dia] = coincidencia.map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  const esFechaReal =
    fecha.getUTCFullYear() === anio && fecha.getUTCMonth() === mes - 1 && fecha.getUTCDate() === dia;

  if (!esFechaReal) {
    throw new AppError(400, `El campo "fechaAlta" no es una fecha real: ${fechaAlta}.`);
  }
  return fechaAlta.slice(0, 10);
}

function validarCambioDePlazas(plazasActuales, plazasNuevas) {
  if (plazasNuevas !== plazasActuales && plazasNuevas !== plazasActuales + 1) {
    throw new AppError(
      400,
      `El campo "plazasDisponibles" solo puede permanecer igual o incrementarse en 1. ` +
        `Valor actual: ${plazasActuales}. Valores permitidos: ${plazasActuales} o ${plazasActuales + 1}.`,
    );
  }
}

async function listar() {
  return habitacionRepository.getAll();
}

async function obtenerPorId(id) {
  const habitacion = await habitacionRepository.getById(id);
  if (!habitacion) {
    throw new AppError(404, `No se encontró una habitación con id ${id}.`);
  }
  return habitacion;
}

async function crear({ nombre, plazasDisponibles, fechaAlta } = {}) {
  const nuevaHabitacion = {
    nombre: validarNombre(nombre),
    plazasDisponibles: validarPlazas(plazasDisponibles),
    fechaAlta: fechaAlta === undefined ? fechaActual() : validarFechaAlta(fechaAlta),
  };
  return habitacionRepository.create(nuevaHabitacion);
}

async function actualizar(id, { nombre, plazasDisponibles, fechaAlta } = {}) {
  const actual = await obtenerPorId(id);

  const cambios = {
    nombre: validarNombre(nombre),
    plazasDisponibles: validarPlazas(plazasDisponibles),
  };
  validarCambioDePlazas(actual.plazasDisponibles, cambios.plazasDisponibles);

  if (fechaAlta !== undefined) {
    cambios.fechaAlta = validarFechaAlta(fechaAlta);
  }

  return habitacionRepository.update(id, cambios);
}

async function eliminar(id) {
  const eliminada = await habitacionRepository.remove(id);
  if (!eliminada) {
    throw new AppError(404, `No se encontró una habitación con id ${id}.`);
  }
}

export default { listar, obtenerPorId, crear, actualizar, eliminar };
