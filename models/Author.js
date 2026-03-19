import mongoose from 'mongoose'

const authorSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },
  bio: {
    type: String,
    default: '',
  },
})

const Author = mongoose.model('Author', authorSchema)

export default Author
