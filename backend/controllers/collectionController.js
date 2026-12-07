import supabase from '../config/supabase.js';

// @desc    Get all collections
// @route   GET /api/collections
export const getCollections = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('collections')
      .select('*')
      .order('sno', { ascending: true });

    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single collection
// @route   GET /api/collections/:id
export const getCollectionById = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('collections')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    if (!data) {
      return res.status(404).json({ message: 'Collection not found' });
    }
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create collection
// @route   POST /api/collections
export const createCollection = async (req, res) => {
  try {
    const { sno, name, category, description, cost, status } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const { data, error } = await supabase
      .from('collections')
      .insert([
        {
          sno: parseInt(sno),
          name,
          category,
          description,
          cost: parseFloat(cost),
          image: req.file.path, // Cloudinary URL
          status: status || 'Live',
        }
      ])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update collection
// @route   PUT /api/collections/:id
export const updateCollection = async (req, res) => {
  try {
    const { sno, name, category, description, cost, status } = req.body;
    
    const updateData = {};
    if (sno) updateData.sno = parseInt(sno);
    if (name) updateData.name = name;
    if (category) updateData.category = category;
    if (description) updateData.description = description;
    if (cost) updateData.cost = parseFloat(cost);
    if (status) updateData.status = status;
    if (req.file) updateData.image = req.file.path;

    const { data, error } = await supabase
      .from('collections')
      .update(updateData)
      .eq('id', req.params.id)
      .select();

    if (error) throw error;
    if (!data || data.length === 0) {
      return res.status(404).json({ message: 'Collection not found' });
    }
    res.status(200).json(data[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete collection
// @route   DELETE /api/collections/:id
export const deleteCollection = async (req, res) => {
  try {
    const { error } = await supabase
      .from('collections')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.status(200).json({ message: 'Collection deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
