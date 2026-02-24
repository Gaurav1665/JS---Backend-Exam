import mongoose, { Schema } from "mongoose";

const ticket_status_logsSchema = mongoose.Schema({
    ticket_id: {
        type: Schema.Types.ObjectId,
        ref: 'tickets',
        require: true
    },
    old_status: {
        type: String,
        enum: ['OPEN','IN_PROGRESS','RESOLVED','CLOSED'],
    },
    new_status: {
        type: String,
        enum: ['OPEN','IN_PROGRESS','RESOLVED','CLOSED'],
    },
    changed_by: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        require: true
    },
    changed_at: {
        type: Date, 
        default: Date.now
    }
})

export default mongoose.model("ticket_status_logs", ticket_status_logsSchema);