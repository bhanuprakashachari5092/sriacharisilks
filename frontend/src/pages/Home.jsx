import React, { useEffect, useRef, Suspense, lazy } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicScrollStory from '../components/CinematicScrollStory';

const MagazineLookbook = lazy(() => import('../components/MagazineLookbook'));
const DarkLuxuryStore = lazy(() => import('../components/DarkLuxuryStore'));
const Categories = lazy(() => import('../components/Categories'));
const Heritage = lazy(() => import('../components/Heritage'));
const SignaturePieces = lazy(() => import('../components/SignaturePieces'));

gsap.registerPlugin(ScrollTrigger);

const SectionFallback = () => (
    <div className="py-24 bg-[#120E0D] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#D8BE86] border-t-transparent rounded-full animate-spin" />
    </div>
);

const Home = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            const sections = gsap.utils.toArray('.cinematic-section');
            sections.forEach((section) => {
                gsap.fromTo(
                    section,
                    { opacity: 0.35, y: 36 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.75,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 86%',
                            end: 'top 35%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="home-page overflow-x-clip bg-charcoal">
            <CinematicScrollStory />
            <Suspense fallback={<SectionFallback />}>
                <div className="cinematic-section">
                    <MagazineLookbook />
                </div>
                <div className="cinematic-section">
                    <DarkLuxuryStore />
                </div>
                <div className="cinematic-section">
                    <Categories />
                </div>
                <div className="cinematic-section">
                    <Heritage />
                </div>
                <div className="cinematic-section">
                    <SignaturePieces />
                </div>
            </Suspense>
        </div>
    );
};

export default Home;
