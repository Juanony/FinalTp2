import pokemonService from '../services/pokemonService.js';

async function generarCsv(req, res) {
  const csv = await pokemonService.generarCsv();
  res.status(200).type('text/csv').attachment('pokemon_15.csv').send(csv);
}

export default { generarCsv };
