const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    minlength: 20, 
    maxlength: 60 
    },
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true 
    },
  address: { 
    type: String, 
    maxlength: 400 
    },
  password: { 
    type: String, 
    required: true 
    },
  role: { 
    type: String, 
    enum: ['admin','user','store-owner'], 
    default: 'user' 
    },
  createdAt: { 
    type: Date, 
    default: Date.now 
    }
});

module.exports = mongoose.model('User', UserSchema);
