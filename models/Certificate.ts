import mongoose, { Schema } from 'mongoose';

const CertificateSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  issuer: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

export const Certificate = mongoose.models.Certificate || 
  mongoose.model('Certificate', CertificateSchema);
