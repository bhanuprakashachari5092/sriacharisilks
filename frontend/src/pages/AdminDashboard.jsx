import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    fetchCollections as fetchSheetsCollections,
    addCollection as addSheetsCollection,
    updateCollection as updateSheetsCollection,
    deleteCollection as deleteSheetsCollection,
    fetchBookings as fetchSheetsBookings,
    updateBookingStatus as updateSheetsBookingStatus,
    getSheetsWebAppUrl,
    setSheetsWebAppUrl,
    getWhatsAppNumber,
    setWhatsAppNumber
} from '../lib/sheetsApi';
import { useStore } from '../context/StoreContext';
import { applySeo } from '../lib/seo';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Edit3, Plus, Search, Image as ImageIcon, X, CheckCircle, LogOut, Package, Sparkles, Users, Link2 } from 'lucide-react';

// Converts Google Drive share links into direct image URLs, leaves other URLs intact
const normalizeImageUrl = (rawUrl) => {
    const url = rawUrl.trim();
    if (!url) return '';

    // Match /file/d/FILE_ID/...
    const fileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileMatch && fileMatch[1]) {
        return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w1600`;
    }

    // Match ?id=FILE_ID or &id=FILE_ID (open?id=, uc?id=, thumbnail?id=)
    if (url.includes('drive.google.com')) {
        const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
        if (idMatch && idMatch[1]) {
            return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w1600`;
        }
    }

    return url;
};

const parseAndNormalizeUrls = (input) => {
    if (!input) return [];
    return input
        .split(/[\n,]+/)
        .map(normalizeImageUrl)
        .filter(Boolean);
};

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { refreshProducts } = useStore();
    const [collections, setCollections] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingBookings, setLoadingBookings] = useState(true);
    const [activeTab, setActiveTab] = useState('collections'); // 'collections' | 'bookings'
    const [sheetsUrlInput, setSheetsUrlInput] = useState(() => getSheetsWebAppUrl());
    const [whatsappInput, setWhatsappInput] = useState(() => getWhatsAppNumber());
    const [showSheetsConfig, setShowSheetsConfig] = useState(false);

    const [formData, setFormData] = useState({
        sno: '',
        name: '',
        category: 'Kanchipuram',
        description: '',
        cost: '',
        image: null,
        status: 'Live'
    });

    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [imageUrlList, setImageUrlList] = useState(['']);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        applySeo({
            title: 'Admin Dashboard — SRI ACHARI SILKS',
            description: 'Sri Achari Silks Atelier Management',
            path: '/admin/dashboard',
            robots: 'noindex, nofollow'
        });
        const isAdmin = sessionStorage.getItem('adminAuthenticated') === 'true';
        if (!isAdmin) {
            navigate('/admin/login');
        }
        fetchCollections();
        fetchBookings();
    }, []);

    const fetchCollections = async () => {
        try {
            setLoading(true);
            const data = await fetchSheetsCollections({ includeDrafts: true });
            setCollections(data || []);
        } catch (err) {
            console.error("Fetch collections error:", err);
            setMessage(`Error loading collections: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const fetchBookings = async () => {
        try {
            setLoadingBookings(true);
            const data = await fetchSheetsBookings();
            setBookings(data || []);
        } catch (err) {
            console.error("Fetch bookings error:", err);
        } finally {
            setLoadingBookings(false);
        }
    };

    const handleSaveSheetsUrl = () => {
        setSheetsWebAppUrl(sheetsUrlInput);
        setWhatsAppNumber(whatsappInput);
        setShowSheetsConfig(false);
        setMessage(sheetsUrlInput.trim() ? 'Store settings & Google Sheets synced!' : 'Settings saved');
        fetchCollections();
        fetchBookings();
        refreshProducts();
        setTimeout(() => setMessage(''), 4000);
    };

    const handleBookingStatusChange = async (id, nextStatus) => {
        try {
            await updateSheetsBookingStatus(id, nextStatus);
            setBookings((prev) => prev.map((b) => (String(b.id) === String(id) ? { ...b, status: nextStatus } : b)));
            setMessage('Booking status updated');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage(`Error updating booking: ${err.message}`);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('adminAuthenticated');
        navigate('/admin/login');
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const syncImageState = (nextList) => {
        const safeList = nextList.length > 0 ? nextList : [''];
        setImageUrlList(safeList);
        const normalized = safeList.map(normalizeImageUrl).filter(Boolean);
        setImagePreviews(normalized);
        setFormData((prev) => ({ ...prev, image: normalized.join(',') }));
    };

    const handleImageUrlRowChange = (index, value) => {
        // If user pastes multiple comma/newline-separated URLs, expand into rows
        if (/[\n,]/.test(value)) {
            const pasted = parseAndNormalizeUrls(value);
            if (pasted.length > 1) {
                const updated = [...imageUrlList];
                updated.splice(index, 1, ...pasted);
                syncImageState(updated);
                return;
            }
        }
        const updated = [...imageUrlList];
        updated[index] = value;
        syncImageState(updated);
    };

    const addImageUrlRow = () => {
        setImageUrlList((prev) => [...prev, '']);
    };

    const removeImageUrlRow = (index) => {
        const updated = imageUrlList.filter((_, i) => i !== index);
        syncImageState(updated);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const trimmedName = (formData.name || '').trim();
        if (!trimmedName) {
            setMessage("Please enter a Product Name");
            return;
        }

        const parsedCost = Number(formData.cost);
        if (!formData.cost || Number.isNaN(parsedCost) || parsedCost <= 0) {
            setMessage("Please enter a valid Cost (₹)");
            return;
        }

        const normalizedUrls = imageUrlList.map(normalizeImageUrl).filter(Boolean);
        const imageUrl = normalizedUrls.join(',');

        if (!imageUrl) {
            setMessage("Please add at least one Google Drive or image URL");
            return;
        }

        const nextSno = formData.sno !== '' && formData.sno !== null
            ? Number(formData.sno)
            : collections.reduce((max, c) => Math.max(max, Number(c.sno) || 0), 0) + 1;

        setIsSubmitting(true);
        setMessage("Updating Atelier Records...");

        try {
            const payload = {
                sno: nextSno,
                name: trimmedName,
                category: formData.category || 'Kanchipuram',
                description: (formData.description || '').trim(),
                cost: parsedCost,
                image: imageUrl,
                status: formData.status || 'Live'
            };

            if (isEditing) {
                await updateSheetsCollection(editingId, payload);
                setMessage("Masterpiece updated successfully");
                await fetchCollections();
                refreshProducts();
                clearForm();
            } else {
                await addSheetsCollection(payload);
                setMessage("New masterpiece added successfully");
                await fetchCollections();
                refreshProducts();
                clearForm();
            }
        } catch (err) {
            console.error("Unexpected submit error:", err);
            setMessage(`Error: ${err.message || 'Unable to save collection'}`);
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setMessage(''), 5000);
        }
    };

    const clearForm = () => {
        setFormData({ sno: '', name: '', category: 'Kanchipuram', description: '', cost: '', image: null, status: 'Live' });
        setImageUrlList(['']);
        setImagePreviews([]);
        setIsEditing(false);
        setEditingId(null);
    };

    const handleEdit = (collection) => {
        setFormData({
            sno: collection.sno,
            name: collection.name,
            category: collection.category || '',
            description: collection.description,
            cost: collection.cost,
            image: collection.image,
            status: collection.status
        });

        const urls = collection.image ? collection.image.split(',').map((u) => u.trim()).filter(Boolean) : [];
        setImageUrlList(urls.length > 0 ? urls : ['']);
        setImagePreviews(urls);

        setIsEditing(true);
        setEditingId(collection.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this masterpiece from the collection?')) {
            try {
                await deleteSheetsCollection(id);
                setCollections((prev) => prev.filter((c) => String(c.id) !== String(id)));
                setMessage('Masterpiece removed from atelier');
                refreshProducts();
            } catch (error) {
                console.error('Error deleting:', error);
                setMessage(`Error removing collection: ${error.message}`);
            }
            setTimeout(() => setMessage(''), 4000);
        }
    };

    const handleToggleSold = async (item) => {
        const nextStatus = item.status === 'Sold' ? 'Live' : 'Sold';
        try {
            await updateSheetsCollection(item.id, {
                sno: Number(item.sno || 1),
                name: item.name,
                category: item.category || 'Kanchipuram',
                description: item.description || '',
                cost: Number(item.cost || 0),
                image: item.image || '',
                status: nextStatus
            });
            setCollections((prev) =>
                prev.map((c) => (String(c.id) === String(item.id) ? { ...c, status: nextStatus } : c))
            );
            refreshProducts();
            setMessage(nextStatus === 'Sold' ? `"${item.name}" marked as Sold` : `"${item.name}" marked as Live`);
        } catch (err) {
            setMessage(`Error updating status: ${err.message}`);
        }
        setTimeout(() => setMessage(''), 3500);
    };

    const filteredCollections = collections.filter(c =>
        String(c.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.category && String(c.category).toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="relative min-h-screen bg-dark text-cream selection:bg-gold/30 pt-24 pb-24 overflow-hidden">
            
            {/* Background Aesthetic */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-maroon/10 rounded-full blur-[150px] opacity-60 mix-blend-screen"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-gold/10 rounded-full blur-[120px] opacity-40 mix-blend-screen"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03]"></div>
            </div>

            <div className="relative z-10 lux-container max-w-[1600px] mx-auto">

                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-8 gap-6"
                >
                    <div className="text-center md:text-left">
                        <div className="flex items-center gap-3 justify-center md:justify-start mb-3">
                            <Sparkles className="text-gold" size={20} />
                            <p className="text-[10px] tracking-[0.4em] font-bold text-gold uppercase shadow-sm">
                                Sri Achari's Atelier
                            </p>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-heading text-white font-medium uppercase tracking-widest">
                            Collection <span className="text-white/40 italic font-light">Management</span>
                        </h1>
                        {sessionStorage.getItem('adminLoginTime') && (
                            <p className="text-[9px] text-gold/40 uppercase tracking-[0.2em] mt-3 font-bold">
                                Session active since: {new Date(parseInt(sessionStorage.getItem('adminLoginTime'))).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => setActiveTab('collections')}
                            className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] px-5 py-3 rounded-full border transition-all cursor-pointer ${
                                activeTab === 'collections'
                                    ? 'bg-gold text-dark border-gold'
                                    : 'bg-white/5 border-white/10 text-cream/70 hover:text-white'
                            }`}
                        >
                            <Package size={14} />
                            Collections ({collections.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('bookings')}
                            className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] px-5 py-3 rounded-full border transition-all cursor-pointer ${
                                activeTab === 'bookings'
                                    ? 'bg-gold text-dark border-gold'
                                    : 'bg-white/5 border-white/10 text-cream/70 hover:text-white'
                            }`}
                        >
                            <Users size={14} />
                            Bookings ({bookings.length})
                        </button>
                        <button
                            onClick={() => setShowSheetsConfig((v) => !v)}
                            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] px-5 py-3 bg-white/5 border border-gold/30 text-gold rounded-full hover:bg-gold hover:text-dark transition-all cursor-pointer"
                        >
                            <Link2 size={14} />
                            {getSheetsWebAppUrl() ? 'Sheets Connected' : 'Connect Google Sheets'}
                        </button>
                        <button
                            onClick={handleLogout}
                            className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] px-5 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-maroon hover:border-maroon hover:text-white transition-all duration-500 backdrop-blur-md cursor-pointer"
                        >
                            <LogOut size={14} className="group-hover:-translate-x-1 transition-transform" />
                            Logout
                        </button>
                    </div>
                </motion.div>

                {/* Google Sheets Setup Bar */}
                {showSheetsConfig && (
                    <div className="bg-white/5 border border-gold/30 rounded-2xl p-5 mb-8 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                                Google Sheets Web App URL (Collections & Bookings)
                            </span>
                            <button onClick={() => setShowSheetsConfig(false)} className="text-cream/50 hover:text-white cursor-pointer">
                                <X size={16} />
                            </button>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="url"
                                value={sheetsUrlInput}
                                onChange={(e) => setSheetsUrlInput(e.target.value)}
                                placeholder="https://script.google.com/macros/s/.../exec"
                                className="flex-1 bg-dark/60 border border-white/15 px-4 py-3 rounded-xl text-xs text-cream outline-none focus:border-gold"
                            />
                            <input
                                type="text"
                                value={whatsappInput}
                                onChange={(e) => setWhatsappInput(e.target.value)}
                                placeholder="WhatsApp Number (e.g. 123456789)"
                                className="sm:w-64 bg-dark/60 border border-white/15 px-4 py-3 rounded-xl text-xs text-cream outline-none focus:border-gold"
                            />
                            <button
                                onClick={handleSaveSheetsUrl}
                                className="px-6 py-3 bg-gold text-dark rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-cream transition-colors cursor-pointer"
                            >
                                Save & Sync
                            </button>
                        </div>
                        <p className="text-[10px] text-cream/50">
                            Deploy <code className="text-gold">google-apps-script/Code.gs</code> as a Web App in your Google Sheet and paste its URL here (or set <code className="text-gold">VITE_GSHEETS_WEBAPP_URL</code> in Vercel). Without a URL, data is saved locally in this browser.
                        </p>
                    </div>
                )}

                {/* Status Message */}
                <AnimatePresence>
                    {message && (
                        <motion.div
                            initial={{ opacity: 0, height: 0, y: -20 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -20 }}
                            className="bg-gold/10 border border-gold/30 backdrop-blur-md p-4 mb-8 rounded-xl shadow-lg flex items-center gap-3 overflow-hidden"
                        >
                            <CheckCircle size={18} className="text-gold shrink-0" />
                            <p className="text-xs font-bold text-cream uppercase tracking-widest">{message}</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {activeTab === 'bookings' ? (
                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-6 md:p-8 space-y-6">
                        <div className="flex items-center justify-between border-b border-white/10 pb-5">
                            <div>
                                <h2 className="font-heading text-2xl text-white uppercase tracking-widest">
                                    Customer Bookings
                                </h2>
                                <p className="text-[11px] text-cream/50 uppercase tracking-[0.2em] mt-1">
                                    Separate Bookings Sheet • {bookings.length} Total Orders
                                </p>
                            </div>
                        </div>

                        {loadingBookings ? (
                            <p className="text-xs text-gold uppercase tracking-widest py-12 text-center">Loading Bookings...</p>
                        ) : bookings.length === 0 ? (
                            <p className="text-sm text-cream/50 py-16 text-center">
                                No customer bookings recorded yet. Orders placed via WhatsApp will appear here automatically.
                            </p>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {bookings.map((b) => (
                                    <div key={b.id} className="bg-black/30 border border-gold/20 rounded-2xl p-5 space-y-3">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <span className="text-[9px] uppercase tracking-[0.25em] text-gold font-bold block">
                                                    {b.created_at ? new Date(b.created_at).toLocaleString() : 'Recent Order'}
                                                </span>
                                                <h3 className="font-heading text-xl text-white mt-0.5">{b.customer_name || 'Customer'}</h3>
                                                <p className="text-xs text-gold/90 font-semibold">{b.phone}</p>
                                            </div>
                                            <select
                                                value={b.status || 'New'}
                                                onChange={(e) => handleBookingStatusChange(b.id, e.target.value)}
                                                className="bg-dark border border-gold/30 rounded-lg px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cream outline-none cursor-pointer"
                                            >
                                                <option value="New">New</option>
                                                <option value="Confirmed">Confirmed</option>
                                                <option value="Shipped">Shipped</option>
                                                <option value="Completed">Completed</option>
                                            </select>
                                        </div>
                                        <div className="pt-2 border-t border-white/10 text-xs space-y-1">
                                            <p className="text-white font-semibold">
                                                {b.product_name} {b.sno ? `(S.No: ${b.sno})` : ''}
                                            </p>
                                            <p className="text-gold font-bold">₹ {Number(b.cost || 0).toLocaleString('en-IN')}</p>
                                            {b.blouse_config && (
                                                <p className="text-cream/60 text-[11px]">Blouse: {b.blouse_config}</p>
                                            )}
                                            <p className="text-cream/70 text-[11px] pt-1">{b.address}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12">

                    {/* Left Form Section */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="xl:col-span-4"
                    >
                        <div className="bg-white/5 backdrop-blur-xl p-8 lg:p-10 rounded-3xl shadow-2xl border border-white/10 sticky top-32">
                            
                            <div className="absolute top-0 right-10 w-32 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50"></div>

                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-12 h-12 bg-gradient-to-br from-gold/20 to-maroon/20 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner">
                                    <Plus size={20} className="text-gold" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-heading text-white font-medium tracking-widest uppercase">
                                        {isEditing ? 'Curate Edits' : 'New Masterpiece'}
                                    </h2>
                                    <p className="text-[10px] text-cream/40 uppercase tracking-[0.2em] mt-1">
                                        Atelier Registry Form
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1 group">
                                        <label className="text-[9px] uppercase font-bold text-gold/70 tracking-[0.2em] ml-1 group-focus-within:text-gold transition-colors">S.No</label>
                                        <input
                                            type="number"
                                            name="sno"
                                            value={formData.sno}
                                            onChange={handleChange}
                                            className="w-full bg-dark/40 border-b border-white/20 px-4 py-3 text-cream font-body text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold focus:bg-dark/60 transition-all rounded-t-lg"
                                        />
                                    </div>
                                    <div className="space-y-1 group">
                                        <label className="text-[9px] uppercase font-bold text-gold/70 tracking-[0.2em] ml-1 group-focus-within:text-gold transition-colors">Cost (₹)</label>
                                        <input
                                            type="number"
                                            name="cost"
                                            value={formData.cost}
                                            onChange={handleChange}
                                            className="w-full bg-dark/40 border-b border-white/20 px-4 py-3 text-cream font-body text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold focus:bg-dark/60 transition-all rounded-t-lg"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1 group">
                                    <label className="text-[9px] uppercase font-bold text-gold/70 tracking-[0.2em] ml-1 group-focus-within:text-gold transition-colors">Product Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-dark/40 border-b border-white/20 px-4 py-3 text-cream font-body text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold focus:bg-dark/60 transition-all rounded-t-lg"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1 group">
                                        <label className="text-[9px] uppercase font-bold text-gold/70 tracking-[0.2em] ml-1 group-focus-within:text-gold transition-colors">Category</label>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            className="w-full bg-dark/40 border-b border-white/20 px-4 py-3 text-cream font-body text-sm focus:outline-none focus:border-gold focus:bg-dark/60 transition-all rounded-t-lg appearance-none cursor-pointer"
                                        >
                                            <option value="Kanchipuram" className="bg-dark text-cream">Kanchipuram</option>
                                            <option value="Banarasi" className="bg-dark text-cream">Banarasi</option>
                                            <option value="Designer" className="bg-dark text-cream">Designer</option>
                                            <option value="Uppada" className="bg-dark text-cream">Uppada</option>
                                            <option value="Soft Silk" className="bg-dark text-cream">Soft Silk</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1 group">
                                        <label className="text-[9px] uppercase font-bold text-gold/70 tracking-[0.2em] ml-1 group-focus-within:text-gold transition-colors">Status</label>
                                        <select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            className="w-full bg-dark/40 border-b border-white/20 px-4 py-3 text-cream font-body text-sm focus:outline-none focus:border-gold focus:bg-dark/60 transition-all rounded-t-lg appearance-none cursor-pointer"
                                        >
                                            <option value="Live" className="bg-dark text-green-400">Live Web</option>
                                            <option value="Sold" className="bg-dark text-amber-400">Sold Out</option>
                                            <option value="Draft" className="bg-dark text-gray-400">Draft Archive</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1 group">
                                    <label className="text-[9px] uppercase font-bold text-gold/70 tracking-[0.2em] ml-1 group-focus-within:text-gold transition-colors">Artisan Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="3"
                                        className="w-full bg-dark/40 border border-white/10 px-4 py-3 text-cream font-body text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold focus:bg-dark/60 transition-all rounded-xl resize-none"
                                    />
                                </div>

                                <div className="space-y-3 pt-2">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[9px] uppercase font-bold text-gold/70 tracking-[0.2em] ml-1">
                                            Google Drive / Image URLs ({imagePreviews.length})
                                        </label>
                                        <button
                                            type="button"
                                            onClick={addImageUrlRow}
                                            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gold hover:text-cream transition-colors cursor-pointer"
                                        >
                                            <Plus size={12} />
                                            Add Photo URL
                                        </button>
                                    </div>

                                    <div className="space-y-2.5">
                                        {imageUrlList.map((urlVal, idx) => {
                                            const normalizedPreview = normalizeImageUrl(urlVal);
                                            return (
                                                <div key={idx} className="flex items-center gap-2">
                                                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/15 bg-black/40 shrink-0 flex items-center justify-center">
                                                        {normalizedPreview ? (
                                                            <img
                                                                src={normalizedPreview}
                                                                alt={`Photo ${idx + 1}`}
                                                                referrerPolicy="no-referrer"
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <ImageIcon size={14} className="text-gold/40" />
                                                        )}
                                                    </div>
                                                    <input
                                                        type="text"
                                                        value={urlVal}
                                                        onChange={(e) => handleImageUrlRowChange(idx, e.target.value)}
                                                        placeholder={`Photo ${idx + 1}: Paste Google Drive or image URL`}
                                                        className="flex-1 bg-dark/40 border border-white/15 px-3 py-2.5 text-cream font-body text-xs placeholder:text-cream/25 focus:outline-none focus:border-gold focus:bg-dark/60 transition-all rounded-xl"
                                                    />
                                                    {imageUrlList.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeImageUrlRow(idx)}
                                                            className="p-2 text-red-400/70 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer"
                                                            aria-label={`Remove photo ${idx + 1}`}
                                                        >
                                                            <X size={14} />
                                                        </button>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <p className="text-[10px] text-cream/45 leading-relaxed">
                                        Tip: Set each Google Drive file to <span className="text-gold/80">Anyone with the link</span>. Click <span className="text-gold/80">+ Add Photo URL</span> to attach multiple angles (front, pallu, border).
                                    </p>
                                </div>

                                <div className="pt-6 flex flex-col gap-4">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-gold/80 to-gold border border-gold/50 text-dark py-4 uppercase tracking-[0.2em] text-[11px] font-extrabold transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] disabled:opacity-50 disabled:cursor-not-allowed group"
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            {isSubmitting ? (
                                                <>Processing Vault...</>
                                            ) : (
                                                <>{isEditing ? 'Save Modifications' : 'Add to Collection'}</>
                                            )}
                                        </span>
                                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                                    </button>
                                    
                                    {isEditing && (
                                        <button
                                            type="button"
                                            onClick={clearForm}
                                            disabled={isSubmitting}
                                            className="w-full py-3 border border-white/10 rounded-xl text-cream/50 hover:text-white hover:bg-white/5 transition-all font-bold uppercase tracking-widest text-[10px]"
                                        >
                                            Cancel Editing
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </motion.div>

                    {/* Right Table Section */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="xl:col-span-8"
                    >
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden flex flex-col h-full min-h-[600px]">

                            {/* Controls */}
                            <div className="p-6 md:p-8 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 bg-black/20">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur-md">
                                        <Package size={20} className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading text-2xl font-medium text-white tracking-widest uppercase">Inventory</h3>
                                        <p className="text-[11px] text-cream/40 uppercase tracking-[0.2em] mt-1 space-x-2">
                                            <span>Atelier Vault</span>
                                            <span className="text-gold/50">•</span>
                                            <span className="text-gold">{collections.length} Total</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="relative w-full md:w-72 group">
                                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/30 group-focus-within:text-gold transition-colors" />
                                    <input
                                        type="text"
                                        placeholder="Search masterpieces..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-dark/50 border border-white/10 rounded-full text-xs font-body tracking-wider text-cream outline-none focus:border-gold/50 focus:bg-dark/80 transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            {/* Grid View */}
                            <div className="p-6 md:p-8 flex-1 overflow-y-auto custom-scrollbar">
                                {loading ? (
                                    <div className="h-full min-h-[400px] flex flex-col items-center justify-center gap-6 text-gold/50">
                                        <div className="relative w-16 h-16 flex items-center justify-center">
                                            <div className="absolute inset-0 border-t-2 border-r-2 border-gold rounded-full animate-spin"></div>
                                            <div className="absolute inset-2 border-b-2 border-l-2 border-white/30 rounded-full animate-spin-slow"></div>
                                            <Sparkles size={16} className="text-gold animate-pulse" />
                                        </div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] animate-pulse">Accessing Vault...</p>
                                    </div>
                                ) : filteredCollections.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <AnimatePresence>
                                            {filteredCollections.map((item, index) => (
                                                <motion.div 
                                                    layout 
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.9 }}
                                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                                    key={item.id} 
                                                    className="bg-black/20 hover:bg-white/5 border border-white/5 hover:border-white/20 rounded-2xl p-4 transition-all duration-500 group backdrop-blur-sm"
                                                >
                                                    <div className="relative overflow-hidden rounded-xl bg-dark/80 aspect-[4/5] border border-white/5 mb-5">
                                                        <img
                                                            src={item.image ? item.image.split(',')[0] : ''}
                                                            alt={item.name}
                                                            referrerPolicy="no-referrer"
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                                                        />

                                                        {/* Gradient Overlay for legibility */}
                                                        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-80"></div>

                                                        {/* Status Badge */}
                                                        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                                                            <div
                                                                className={`w-1.5 h-1.5 rounded-full ${
                                                                    item.status === 'Live'
                                                                        ? 'bg-green-400 animate-pulse'
                                                                        : item.status === 'Sold'
                                                                        ? 'bg-amber-400'
                                                                        : 'bg-gray-400'
                                                                }`}
                                                            ></div>
                                                            <span className="text-[8px] font-extrabold uppercase tracking-widest text-white/90">
                                                                {item.status === 'Sold' ? 'Sold Out' : item.status}
                                                            </span>
                                                        </div>

                                                        {/* S.No Badge */}
                                                        <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded shadow-lg">
                                                            <span className="text-[10px] font-heading font-medium tracking-[0.2em] text-gold">
                                                                #{item.sno}
                                                            </span>
                                                        </div>

                                                        {/* Actions Overlay */}
                                                        <div className="absolute inset-0 bg-dark/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                                                            <button
                                                                onClick={() => handleEdit(item)}
                                                                className="w-12 h-12 bg-white/10 hover:bg-gold border border-white/20 hover:border-gold rounded-full flex items-center justify-center text-white hover:text-dark transition-all duration-300 shadow-xl hover:-translate-y-1"
                                                                title="Edit Masterpiece"
                                                            >
                                                                <Edit3 size={18} />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(item.id)}
                                                                className="w-12 h-12 bg-white/10 hover:bg-maroon border border-white/20 hover:border-maroon rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-xl hover:-translate-y-1"
                                                                title="Remove Masterpiece"
                                                            >
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </div>

                                                        {/* Quick Info Bottom */}
                                                        <div className="absolute bottom-3 left-3 right-3">
                                                            <p className="text-[9px] text-gold/80 uppercase font-bold tracking-[0.2em] mb-1">
                                                                {item.category}
                                                            </p>
                                                            <p className="font-semibold text-gold text-lg tracking-wider">
                                                                ₹{Number(item.cost).toLocaleString()}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <h2 className="text-auto font-heading font-medium text-white tracking-widest group-hover:text-gold transition-colors line-clamp-1 mb-2">
                                                        {item.name}
                                                    </h2>

                                                    <p className="text-[11px] text-cream/40 font-light leading-relaxed line-clamp-2 mb-4">
                                                        {item.description}
                                                    </p>

                                                    <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleToggleSold(item)}
                                                            className={`flex-1 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                                                                item.status === 'Sold'
                                                                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/60'
                                                                    : 'bg-amber-950/50 border-amber-500/40 text-amber-300 hover:bg-amber-900/50'
                                                            }`}
                                                        >
                                                            {item.status === 'Sold' ? 'Mark Live' : 'Mark Sold'}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleEdit(item)}
                                                            className="px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-cream/80 hover:text-gold cursor-pointer"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(item.id)}
                                                            aria-label={`Delete ${item.name}`}
                                                            title="Delete Collection"
                                                            className="px-3 py-2 rounded-lg bg-red-950/50 border border-red-500/40 text-red-300 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider"
                                                        >
                                                            <Trash2 size={12} />
                                                            <span>Delete</span>
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <div className="h-full min-h-[400px] flex flex-col items-center justify-center gap-5 text-cream/20">
                                        <Package size={48} strokeWidth={1} />
                                        <p className="text-[11px] font-bold uppercase tracking-[0.3em]">Vault is empty or no matches found</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
                )}
            </div>

            {/* Global Styles for Scrollbar specific to this component area if needed */}
            <style jsx="true">{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.02);
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(212, 175, 55, 0.2);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(212, 175, 55, 0.4);
                }
            `}</style>
        </div>
    );
};

export default AdminDashboard;
