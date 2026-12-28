import mongoose, {Schema, Document} from "mongoose"

export interface IJobApplication extends Document {
    company: string;
    position: string;
    location?: string;
    status: 'watching' | 'applied' | 'rejected';
    columnId: mongoose.Types.ObjectId;
    boardId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    order:number
    notes?: string;
    salary?: string;
    jobUrl?: string;
    tags?: string[];
    description?: string;
    appliedDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

const JobApplicationSchema = new Schema<IJobApplication>({
    company: {
        type: String,
        required: true,
    },
    position: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: false,
    },
    columnId: {
        type:  mongoose.Types.ObjectId,
        ref: "Column",
        required: true,
        index: true
    },
    boardId: {
        type:  mongoose.Types.ObjectId,
        ref: "Board",
        required: true,
        index: true
    },
    userId: {
        type:  mongoose.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    status:{
        type: String,
        required: true,
        default: 'watching'
    },
    order: {
        type: Number,
        required: true,
        default: 0
    },
    tags: [{
        type: String,
        default: 0
    }],
    notes: {
        type: String
    },
    salary: {
        type: String
    },
    jobUrl: {
        type: String
    },
    description: {
        type: String
    },
    appliedDate: {
        type: Date
    }
},
    {
        timestamps: true
    }
);

export default mongoose.models.JobApplication || mongoose.model("JobApplication", JobApplicationSchema);