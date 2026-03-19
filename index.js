import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
const dbURI = process.env.MONGO_URI || 'URI'
const port = process.env.PORT || 3333
const host = process.env.HOST || 'http://localhost'

mongoose
  .connect(dbURI)
  .then(() => {
    console.log('Successfully connected to MongoDb!')
  })
  .catch((error) => {
    console.log('Error:', error)
  })

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Server is running')
})

app.listen(port, () => {
  console.log(`Server is running at ${host}:${port}`)
})
