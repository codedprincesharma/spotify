import express from 'express'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'

// routes import would go here

import authRouter from './routes/auth.route.js'

const app = express()

app.use(express.json())
app.use(morgan('dev'))
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRouter)



app.get('/', (req, res) => {
  res.send("hello world")
})














export default app