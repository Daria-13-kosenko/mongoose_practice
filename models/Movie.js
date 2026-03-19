import mongoose, { mongo } from 'mongoose'

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  releaseYear: {
    type: Number,
  },
  actors: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Actor',
    },
  ],
})

const Movie = mongoose.module('Movie', movieSchema)
export default Movie
