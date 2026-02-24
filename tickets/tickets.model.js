import mongoose, { Schema } from "mongoose";

const ticketsSchema = mongoose.Schema({
    title: {
        type: String,
        require: true
    },
    description: {
        type: String,
        require: true
    },
    status: {
        type: String,
        enum: ['OPEN','IN_PROGRESS','RESOLVED','CLOSED'],
        default: 'OPEN'
    },
    priority: {
        type: String,
        enum: ['LOW','MEDIUM','HIGH'],
        default: 'MEDIUM'
    },
    created_by: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        require: true
    },
    assigned_to: {
        type: Schema.Types.ObjectId,
        ref: 'users'
    },
    createdAt: {
        type: Date, 
        default: Date.now
    }
})

export default mongoose.model("tickets", ticketsSchema);