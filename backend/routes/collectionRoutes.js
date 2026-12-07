import express from 'express';
import { 
  getCollections, 
  getCollectionById, 
  createCollection, 
  updateCollection, 
  deleteCollection 
} from '../controllers/collectionController.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getCollections);
router.get('/:id', getCollectionById);
router.post('/', upload.single('image'), createCollection);
router.put('/:id', upload.single('image'), updateCollection);
router.delete('/:id', deleteCollection);

export default router;
