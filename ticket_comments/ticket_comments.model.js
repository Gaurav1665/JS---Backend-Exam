import mongoose, { Schema } from "mongoose";

const ticket_commentsSchema = mongoose.Schema({
    ticket_id: {
        type: Schema.Types.ObjectId,
        ref: 'tickets',
        require: true
    },
    user_id: {
        type: Schema.Types.ObjectId,
        ref: 'users'
    },
    comment: {
        type: String,
        require: true
    },
    createdAt: {
        type: Date, 
        default: Date.now
    }
})

export default mongoose.model("ticket_comments", ticket_commentsSchema);