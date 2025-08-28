import mongoose from 'mongoose';


    'fazt@gmail.com'
mongoose.Schema({
    username: {
        Type: String,
        required: true,
        trim: true
    },
    email: {
        Type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        Type: String,
        required: true,
    },
})

export default mongoose.model('User', userSchema)