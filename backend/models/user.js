const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'please enter your name'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'please enter your valid email'],
      unique: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },
    password: {
      type: String,
      required: [true, 'please enter your password'],
      minlength: [6, 'password must be at least 6 characters']
    },
    role: {
      type: String,
      enum: ['admin', 'employee'],
      default: 'employee'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);