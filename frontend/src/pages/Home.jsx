import React, { Suspense, lazy, useEffect } from 'react';
import CinematicScrollStory from '../components/CinematicScrollStory';
import { applySeo } from '../lib/seo';

const MagazineLookbook = lazy(() => import('../components/MagazineLookbook'));
const DarkLuxuryStore = lazy(() => import('../components/DarkLuxuryStore'));
const Categories = lazy(() => import('../components/Categories'));
const Heritage = lazy(() => import('../components/Heritage'));
const SignaturePieces = lazy(() => import('../components/SignaturePieces'));

const SectionFallback = () => (
    <div className="py-20 bg-[#120E0D] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#D8BE86] border-t-transparent rounded-full animate-spin" />
    </div>
);

const Home = () => {
    useEffect(() => {
        applySeo({
            title: 'SRI ACHARI SILKS — THE ART OF TIMELESS SILK | Luxury Silk Sarees',
            description:
                'Experience the timeless elegance of SRI ACHARI SILKS. Discover handcrafted Kanchipuram, Banarasi, Uppada, Bridal, and Designer pure mulberry silk sarees woven with authentic antique gold zari.',
            path: '/'
        });
    }, []);

    return (
        <div className="home-page overflow-x-clip bg-charcoal">
            <CinematicScrollStory />
            <Suspense fallback={<SectionFallback />}>
                <MagazineLookbook />
                <DarkLuxuryStore />
                <Categories />
                <Heritage />
                <SignaturePieces />
            </Suspense>
        </div>
    );
};

export default Home;
