import mongoose from "mongoose";

const actorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    birthdate:{
      type:Date,
    },
    movies:[{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie"
    }]
  }
)


const Actor = mongoose.module("Actor", actorSchema)

export default Actor