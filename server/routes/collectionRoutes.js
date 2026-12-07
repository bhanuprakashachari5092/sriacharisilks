import express from 'express';
import multer from 'multer';
import path from 'path';
import { 
    getCollections, 
    createCollection, 
    updateCollection, 
    deleteCollection 
} from '../controllers/collectionController.js';

const router = express.Router();

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG, JPEG, PNG, and WEBP formats are allowed'), false);
    }
};

const upload = multer({ 
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Routes
router.get('/', getCollections);
router.post('/', upload.single('image'), createCollection);
router.put('/:id', upload.single('image'), updateCollection);
router.delete('/:id', deleteCollection);

export default router;
