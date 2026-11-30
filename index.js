import mongoose from 'mongoose';
import config from './config/index.js';
import app from './app.js';

async function iniciar() {
  if (config.DB_PROVIDER === 'mongo') {
    await mongoose.connect(config.MONGO_URI);
    console.log('Conectado a MongoDB.');
  }

  app.listen(config.PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${config.PORT} (DB_PROVIDER=${config.DB_PROVIDER})`);
  });
}

iniciar().catch((error) => {
  console.error('No se pudo iniciar el servidor:', error.message);
  process.exit(1);
});
