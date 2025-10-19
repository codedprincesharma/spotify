import mongoose from 'mongoose'
import _config from '../config/config.js'

function connectDb() {
  try {
    mongoose.connect(_config.MONGO_URI)
    console.log('conncet mongoDb')
  } catch (error) {
    console.error(error)
  }
}



export default connectDb