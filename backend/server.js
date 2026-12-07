import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import collectionRoutes from './routes/collectionRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

console.log('Using Supabase with URL:', process.env.SUPABASE_URL?.substring(0, 20));

// Routes
app.use('/api/collections', collectionRoutes);

app.get('/', (req, res) => {
  res.send("Sri Achari's Production API (Supabase) is running... 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
