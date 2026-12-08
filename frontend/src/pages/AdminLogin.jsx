import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Shield, Eye, EyeOff, KeyRound } from 'lucide-react';
import { applySeo } from '../lib/seo';

const AdminLogin = () => {
    const [passcode, setPasscode] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [attempts, setAttempts] = useState(0);
    const [isLocked, setIsLocked] = useState(false);
    const navigate = useNavigate();

    // Redirect if already authenticated
    React.useEffect(() => {
        applySeo({
            title: 'Admin Login — SRI ACHARI SILKS',
            description: 'Sri Achari Silks Admin Portal',
            path: '/admin/login',
            robots: 'noindex, nofollow'
        });
        const isAdmin = sessionStorage.getItem('adminAuthenticated') === 'true';
        if (isAdmin) {
            navigate('/admin/dashboard');
        }
    }, [navigate]);

    // Secure SHA-256 Hashing Strategy
    const hashPasscode = async (text) => {
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    };

    const handleLogin = async (e) => {
        if (e) e.preventDefault();
        
        if (isLocked) {
            setError('Account locked due to multiple failed attempts. Please contact system admin.');
            return;
        }

        if (!passcode) {
            setError('Please enter the passcode.');
            return;
        }

        setIsLoading(true);
        setError('');

        // Front-end Firewall Strategy: Rate Limiting
        const hashedInput = await hashPasscode(passcode.trim());
        const targetHash = "8a501cab6c0a5a7e98a86f51a6264d81cdb562f4e991069adfbe9e94a2752607"; // SHA-256 for 812523

        if (hashedInput === targetHash) {
            setAttempts(0);
            sessionStorage.setItem('adminAuthenticated', 'true');
            sessionStorage.setItem('adminLoginTime', new Date().getTime().toString());
            navigate('/admin/dashboard');
        } else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);

            if (newAttempts >= 5) {
                setIsLocked(true);
                setError('FIREWALL: Maximum attempts reached. System locked.');
            } else {
                setError(`Authentication failed. ${5 - newAttempts} attempts remaining.`);
            }

            setIsLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-dark overflow-hidden selection:bg-gold selection:text-dark">
            
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="/images/hero_saree_1773046351760.png" 
                    alt="Luxury Silk" 
                    className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-dark/40 backdrop-blur-sm"></div>
            </div>

            {/* Glowing Accent Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-maroon/20 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Login Card */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md mx-4"
            >
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
                    
                    {/* Subtle top highlight */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>

                    <div className="text-center mb-10">
                        <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: 'spring', stiffness: 150 }}
                            className="w-16 h-16 bg-gradient-to-br from-gold/20 to-maroon/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-gold/30 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
                        >
                            <Shield className="text-gold" size={28} strokeWidth={1.5} />
                        </motion.div>
                        <h1 className="text-3xl font-heading text-white font-semibold uppercase tracking-[0.15em] mb-2">
                            Secure Portal
                        </h1>
                        <p className="font-body text-xs text-cream/50 uppercase tracking-[0.3em] font-light">
                            Sri Achari's Atelier
                        </p>
                    </div>
                    
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-cream/40 group-focus-within:text-gold transition-colors duration-300">
                                <KeyRound size={20} className="mt-0.5" />
                            </div>
                            <input 
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter Admin Passcode" 
                                value={passcode}
                                onChange={(e) => {
                                    setPasscode(e.target.value);
                                    if (error) setError('');
                                }}
                                disabled={isLocked}
                                className="w-full bg-dark/40 border-b border-white/20 px-12 py-4 text-cream font-body text-sm tracking-wider placeholder:text-cream/30 focus:outline-none focus:border-gold focus:bg-dark/60 transition-all duration-300 rounded-t-lg disabled:cursor-not-allowed disabled:opacity-50" 
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-4 flex items-center text-cream/40 hover:text-white transition-colors duration-300"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        
                        {/* Error Message Animation */}
                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="px-2 py-3 bg-red-900/20 border-l-2 border-red-500 rounded text-red-400 text-[11px] font-bold uppercase tracking-widest flex items-center gap-2"
                            >
                                <Lock size={12} />
                                {error}
                            </motion.div>
                        )}

                        <button 
                            type="submit"
                            disabled={isLoading || isLocked}
                            className="group relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-maroon to-maroon/80 border border-maroon text-cream py-4 uppercase tracking-[0.2em] text-xs font-bold transition-all hover:shadow-[0_0_20px_rgba(122,0,0,0.5)] disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-3">
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-gold" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Authenticating...
                                    </>
                                ) : (
                                    <>
                                        ACCESS DASHBOARD
                                        <Lock size={14} className="group-hover:text-gold transition-colors duration-300" />
                                    </>
                                )}
                            </span>
                            {/* Hover effect background */}
                            <div className="absolute inset-0 h-full w-full scale-0 rounded-lg transition-transform duration-300 ease-out group-hover:scale-100 bg-gradient-to-r from-gold/20 to-transparent opacity-0 group-hover:opacity-100"></div>
                        </button>
                    </form>

                    {/* Footer decoration inside card */}
                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-[10px] text-cream/30 uppercase tracking-[0.2em]">
                            Restricted Access &bull; Authorized Personnel Only
                        </p>
                    </div>

                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;

