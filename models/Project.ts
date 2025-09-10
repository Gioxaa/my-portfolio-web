import mongoose, { Schema } from 'mongoose';

// Programming Project Schema
const ProgrammingProjectSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  desc: {
    type: String,
    required: true
  },
  img: {
    type: String,
    required: true
  },
  tech: {
    type: [String],
    required: true
  },
  link: {
    type: String,
    required: false
  }
}, {
  timestamps: true
});

// Design Project Schema
const DesignProjectSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  desc: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  tools: {
    type: [String],
    required: true
  },
  color: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  client: {
    type: String,
    required: true
  },
  detailedDesc: {
    type: String,
    required: true
  },
  features: {
    type: [String],
    required: true
  }
}, {
  timestamps: true
});

// Export models
export const ProgrammingProject = mongoose.models.ProgrammingProject || 
  mongoose.model('ProgrammingProject', ProgrammingProjectSchema);

export const DesignProject = mongoose.models.DesignProject || 
  mongoose.model('DesignProject', DesignProjectSchema);
