import mongoose from "mongoose";

const responseSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true,
        trim: true
    },
    respondedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const ticketSchema = new mongoose.Schema({
        owner:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: true,
            index:true,
        },
        subject: {
            type: String,
            required: true,
            trim: true,
            maxLength: 150
        },
        description: {
            type: String,
            required: true,
            trim: true,
            maxLength: 2000
        },
        status: {
            type: String,
            enum : ["Open", "In Progress", "Resolved"],
            default: "Open"
        },
        response:{
            type:[responseSchema],
            default:[]
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model("Ticket", ticketSchema);