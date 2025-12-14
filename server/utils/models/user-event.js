import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    date:{
        type: Object,
        default:null
    },
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true
    },
    status:{
        type: String,
        enum: ['pending','completed'],
        default:'pending'
    },
     createdAt:{
        type: Date,
        default: Date.now
    }
})

export default mongoose.models.Event || mongoose.model('Event',EventSchema)