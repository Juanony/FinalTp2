import mongoose from 'mongoose';

const habitacionSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    plazasDisponibles: { type: Number, required: true, min: 0 },
    fechaAlta: { type: String, required: true },
  },
  {
    versionKey: false,
    toJSON: {
      transform: (_doc, { _id, ...resto }) => ({ id: _id.toString(), ...resto }),
    },
  },
);

const Habitacion = mongoose.model('Habitacion', habitacionSchema, 'habitaciones');

export default Habitacion;
