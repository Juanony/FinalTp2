import 'dotenv/config';

const PROVEEDORES_VALIDOS = ['mongo', 'json'];

const config = {
  PORT: Number(process.env.PORT) || 3000,
  JWT_SECRET: process.env.JWT_SECRET,
  DB_PROVIDER: (process.env.DB_PROVIDER || 'json').toLowerCase(),
  MONGO_URI: process.env.MONGO_URI,
};

if (!config.JWT_SECRET) {
  throw new Error('Falta la variable de entorno JWT_SECRET.');
}

if (!PROVEEDORES_VALIDOS.includes(config.DB_PROVIDER)) {
  throw new Error(`DB_PROVIDER inválido: "${config.DB_PROVIDER}". Valores permitidos: mongo | json.`);
}

if (config.DB_PROVIDER === 'mongo' && !config.MONGO_URI) {
  throw new Error('Con DB_PROVIDER=mongo es obligatoria la variable MONGO_URI.');
}

export default config;
