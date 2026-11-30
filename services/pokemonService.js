import { mkdir, writeFile } from 'node:fs/promises';
import AppError from '../utils/AppError.js';

const POKEAPI_URL = 'https://pokeapi.co/api/v2/pokemon';
const PRIMER_ID = 1;
const ULTIMO_ID = 15;
const COLUMNAS = ['id', 'name', 'height', 'weight', 'base_experience'];
const DIRECTORIO_DATABASE = new URL('../database/', import.meta.url);
const CSV_PATH = new URL('pokemon_15.csv', DIRECTORIO_DATABASE);

async function obtenerPokemon(id) {
  let respuesta;
  try {
    respuesta = await fetch(`${POKEAPI_URL}/${id}`);
  } catch {
    throw new AppError(502, 'No se pudo conectar con la PokeAPI.');
  }

  if (!respuesta.ok) {
    throw new AppError(502, `La PokeAPI respondió ${respuesta.status} para el Pokémon con id ${id}.`);
  }

  const { name, height, weight, base_experience } = await respuesta.json();
  return { id, name, height, weight, base_experience };
}

// Consulta los Pokémon uno por uno, en orden (secuencialmente).
async function obtenerPokemons() {
  const pokemons = [];
  for (let id = PRIMER_ID; id <= ULTIMO_ID; id++) {
    pokemons.push(await obtenerPokemon(id));
  }
  return pokemons;
}

function escaparValorCsv(valor) {
  const texto = valor === null || valor === undefined ? '' : String(valor);
  return /[",\n]/.test(texto) ? `"${texto.replaceAll('"', '""')}"` : texto;
}

function convertirACsv(pokemons) {
  const encabezado = COLUMNAS.join(',');
  const filas = pokemons.map((pokemon) => COLUMNAS.map((col) => escaparValorCsv(pokemon[col])).join(','));
  return [encabezado, ...filas].join('\n') + '\n';
}

async function generarCsv() {
  const pokemons = await obtenerPokemons();
  const csv = convertirACsv(pokemons);

  await mkdir(DIRECTORIO_DATABASE, { recursive: true });
  await writeFile(CSV_PATH, csv, 'utf-8');

  return csv;
}

export default { generarCsv };
