const express = require('express')
const dotenv = require('dotenv').config()
const cors = require('cors')
const connectDB = require('./config/db.js')
const noteRoutes = require('./routes/noteRoutes.js')
const path = require('path')


const PORT = process.env.PORT || 5000
const app = express()

// middleware
if (process.env.NODE_ENV !== "production") {
    app.use(cors({
        origin: 'http://localhost:5173'
    }))
}


app.use(express.json())

// routes
app.use('/api/notes', noteRoutes)

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, '../../frontend/dist')))

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, '../../frontend', 'dist', 'index.html'))
    })
}


// database
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server is listening on Port: http://localhost:${PORT}`);

    })
})



