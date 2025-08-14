const mongoose = require('mongoose');

const InterfaceLogSchema = new mongoose.Schema({
  interfaceName: { type: String, required: true, index: true },
  integrationKey: { type: String, required: true, index: true },
  status: { type: String, enum: ['SUCCESS', 'WARNING', 'ERROR', 'CRITICAL'], required: true, index: true },
  message: { type: String },
  timestamp: { type: Date, default: Date.now, index: true },
  metadata: { type: mongoose.Schema.Types.Mixed }
});

// Compound index recommended for common queries
InterfaceLogSchema.index({ timestamp: -1, status: 1 });

module.exports = mongoose.model('InterfaceLog', InterfaceLogSchema);