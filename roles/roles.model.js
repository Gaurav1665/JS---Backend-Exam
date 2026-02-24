import mongoose from "mongoose";

const rolesSchema = mongoose.Schema({
    name: {
        type: String,
        enum : ['MANAGER','SUPPORT','USER'],
        unique: true
    }
})

export default mongoose.model("roles", rolesSchema);