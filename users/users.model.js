import mongoose, { Schema } from "mongoose";

const usersSchema = mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String,
        require: true
    },
    role_id: {
        type: Schema.Types.ObjectId,
        ref: 'roles',
        require: true
    },
    createdAt: {
        type: Date, 
        default: Date.now
    }
})

export default mongoose.model("users", usersSchema);
