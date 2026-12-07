import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicScrollStory from '../components/CinematicScrollStory';
import MagazineLookbook from '../components/MagazineLookbook';
import DarkLuxuryStore from '../components/DarkLuxuryStore';
import BlouseStudio from '../components/BlouseStudio';
import Categories from '../components/Categories';
import Heritage from '../components/Heritage';
import SignaturePieces from '../components/SignaturePieces';

gsap.registerPlugin(ScrollTrigger);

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
                        duration: 0.85,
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
            <div className="cinematic-section">
                <MagazineLookbook />
            </div>
            <div className="cinematic-section">
                <DarkLuxuryStore />
            </div>
            <div className="cinematic-section">
                <BlouseStudio />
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
        </div>
    );
};

export default Home;
