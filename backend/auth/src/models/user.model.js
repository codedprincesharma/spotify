import mongoose from "mongoose";



const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
     required: function () { return !this.googleId; },
  },
  fullName: {
    firstName: { type: String, required: true },
    lastName: {type: String, required: true },
  },
    role: { type: String, enum: ['user', 'artist'], default: 'user' },
    googleId: { type: String, required: function () { return !this.password; } }
  }, { timestamps: true })
  

const UserModel = mongoose.model('User', userSchema);
export default UserModel;