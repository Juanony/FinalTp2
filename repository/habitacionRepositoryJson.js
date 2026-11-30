import { readFile, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

const DB_PATH = new URL('../database/database.json', import.meta.url);

async function leer() {
  try {
    const contenido = await readFile(DB_PATH, 'utf-8');
    return contenido.trim() ? JSON.parse(contenido) : [];
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function guardar(habitaciones) {
  await writeFile(DB_PATH, JSON.stringify(habitaciones, null, 2), 'utf-8');
}

async function getAll() {
  return leer();
}

async function getById(id) {
  const habitaciones = await leer();
  return habitaciones.find((h) => h.id === id) ?? null;
}

async function create(datos) {
  const habitaciones = await leer();
  const nueva = { id: randomUUID(), ...datos };
  habitaciones.push(nueva);
  await guardar(habitaciones);
  return nueva;
}

async function update(id, datos) {
  const habitaciones = await leer();
  const indice = habitaciones.findIndex((h) => h.id === id);
  if (indice === -1) return null;
  habitaciones[indice] = { ...habitaciones[indice], ...datos, id };
  await guardar(habitaciones);
  return habitaciones[indice];
}

async function remove(id) {
  const habitaciones = await leer();
  const restantes = habitaciones.filter((h) => h.id !== id);
  if (restantes.length === habitaciones.length) return false;
  await guardar(restantes);
  return true;
}

export default { getAll, getById, create, update, remove };
