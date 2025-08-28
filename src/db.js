import mongoose from 'mongoose'

export const connectDB = async () => { 
    try {
        await mongoose.connect('mongodb://localhost:27017/mern-db');
        console.log(">>DB esta conectada")
    } catch (error) {
        console.log("Hubo un error de conexion")
    }
};