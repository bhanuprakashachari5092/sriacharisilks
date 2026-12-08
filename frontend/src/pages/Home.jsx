import React, { Suspense, lazy } from 'react';
import CinematicScrollStory from '../components/CinematicScrollStory';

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
