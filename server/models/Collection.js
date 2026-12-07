import mongoose from 'mongoose';

const collectionSchema = new mongoose.Schema({
    sno: {
        type: Number,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    cost: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ['Live', 'Draft'],
        default: 'Live'
    }
}, {
    timestamps: true
});

const Collection = mongoose.model('Collection', collectionSchema);

export default Collection;
