const mongoose = require('mongoose')

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('DATABASE CONNECTED SUCCESSFULLY!')
    } catch (error) {
        console.log('ERROR CONNECTING TO DATABASE', error)
        process.exit(1)
    }
}

module.exports = connectDb