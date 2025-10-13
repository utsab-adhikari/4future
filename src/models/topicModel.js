import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema({
    topic: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
    }
}, {timestamps: true});

const Topic = mongoose.models.Topic || mongoose.model("Topic", topicSchema, "topics");

export default Topic;