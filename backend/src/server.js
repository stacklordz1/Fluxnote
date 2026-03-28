const express = require('express')
const dotenv = require('dotenv').config()
const cors = require('cors')
const connectDB = require('./config/db.js')
const noteRoutes = require('./routes/noteRoutes.js')


const PORT = process.env.PORT || 5000
const app = express()

// middleware
app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use(express.json())

// routes
app.use('/api/notes', noteRoutes)


// database
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server is listening on Port: http://localhost:${PORT}`);

    })
})



