import Collection from '../models/Collection.js';
import fs from 'fs';
import path from 'path';

// @desc    Get all collections
// @route   GET /api/collections
// @access  Public
export const getCollections = async (req, res) => {
    try {
        const collections = await Collection.find().sort({ sno: 1 });
        res.status(200).json(collections);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a collection
// @route   POST /api/collections
// @access  Private/Admin
export const createCollection = async (req, res) => {
    try {
        const { sno, name, category, description, cost, status } = req.body;
        
        let imagePath = '';
        if (req.file) {
            imagePath = `/uploads/${req.file.filename}`;
        }

        const newCollection = new Collection({
            sno,
            name,
            category,
            description,
            cost,
            image: imagePath,
            status
        });

        const savedCollection = await newCollection.save();
        res.status(201).json(savedCollection);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a collection
// @route   PUT /api/collections/:id
// @access  Private/Admin
export const updateCollection = async (req, res) => {
    try {
        const { id } = req.params;
        const { sno, name, category, description, cost, status } = req.body;
        
        const collection = await Collection.findById(id);

        if (!collection) {
            return res.status(404).json({ message: 'Collection not found' });
        }

        collection.sno = sno || collection.sno;
        collection.name = name || collection.name;
        collection.category = category || collection.category;
        collection.description = description || collection.description;
        collection.cost = cost || collection.cost;
        collection.status = status || collection.status;

        if (req.file) {
            // Delete old image if exists
            if (collection.image) {
                const oldImagePath = path.join(process.cwd(), collection.image);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            collection.image = `/uploads/${req.file.filename}`;
        }

        const updatedCollection = await collection.save();
        res.status(200).json(updatedCollection);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a collection
// @route   DELETE /api/collections/:id
// @access  Private/Admin
export const deleteCollection = async (req, res) => {
    try {
        const { id } = req.params;
        const collection = await Collection.findById(id);

        if (!collection) {
            return res.status(404).json({ message: 'Collection not found' });
        }

        // Delete image file
        if (collection.image) {
            const imagePath = path.join(process.cwd(), collection.image);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Collection.findByIdAndDelete(id);
        res.status(200).json({ message: 'Collection deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
