const mongoose = require('mongoose');

const StoreSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2, maxlength: 120 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional
  email: { type: String },
  address: { type: String, maxlength: 400 },
  photos: [{ type: String }], // file paths (relative)
  createdAt: { type: Date, default: Date.now }
});

StoreSchema.virtual('averageRating', {
  ref: 'Rating',
  localField: '_id',
  foreignField: 'store',
  justOne: false
});

module.exports = mongoose.model('Store', StoreSchema);
