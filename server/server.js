import cors from 'cors'
import express from 'express'
import dotenv from 'dotenv'

import crudRoute from "./crudRoute.js"
import CONNECT_DB from './crudConfig.js'
dotenv.config()
CONNECT_DB()


const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/crud', crudRoute)


const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))