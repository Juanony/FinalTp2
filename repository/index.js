import config from '../config/index.js';
import habitacionRepositoryMongo from './habitacionRepositoryMongo.js';
import habitacionRepositoryJson from './habitacionRepositoryJson.js';

const habitacionRepository =
  config.DB_PROVIDER === 'mongo' ? habitacionRepositoryMongo : habitacionRepositoryJson;

export default habitacionRepository;
