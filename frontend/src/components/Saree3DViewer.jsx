import React, { useState, useEffect, useRef, useMemo, Suspense } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import {
    Maximize2,
    Minimize2,
    RotateCw,
    Pause,
    ZoomIn,
    ZoomOut,
    Image as ImageIcon,
    Box,
    Sparkles,
    ShoppingBag,
    ArrowUpRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore, getProductImages } from '../context/StoreContext';

const CAMERA_PRESETS = {
    full: {
        label: 'Full Drape',
        position: [0, 0.3, 4.2],
        target: [0, 0, 0],
        note: 'Complete 6.2-yard handwoven silk drape with pleated fall and sculpted pallu.'
    },
    body: {
        label: 'Saree Body',
        position: [0.3, 0.15, 2.3],
        target: [0, -0.1, 0.2],
        note: 'Pure mulberry silk body showcasing rich natural lustre and woven motif density.'
    },
    border: {
        label: 'Zari Border',
        position: [-1.1, -0.65, 2.1],
        target: [-0.35, -0.85, 0.25],
        note: 'Authentic antique gold zari korvai border with traditional temple & floral edging.'
    },
    pallu: {
        label: 'Pallu',
        position: [1.35, 0.85, 2.2],
        target: [0.65, 0.55, -0.1],
        note: 'Grand brocaded pallu engineered with metallic gold-thread sheen.'
    },
    blouse: {
        label: 'Matching Blouse',
        position: [-1.5, 0.45, 2.3],
        target: [-1.35, -0.55, 0.3],
        note: 'Unstitched 0.85m matching silk blouse piece with coordinated zari sleeve border.'
    }
};

function createPleatedGeometry(width, height, segX, segY, pleatCount = 9, pleatDepth = 0.085) {
    const geom = new THREE.PlaneGeometry(width, height, segX, segY);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const normX = (x + width / 2) / width;
        const normY = (y + height / 2) / height;
        const wave = Math.sin(normX * Math.PI * pleatCount) * pleatDepth * (1 - normY * 0.35);
        const curve = Math.cos(normX * Math.PI * 0.8) * 0.18;
        pos.setZ(i, wave + curve);
    }
    geom.computeVertexNormals();
    return geom;
}

const CameraRig = ({ presetKey, controlsRef }) => {
    const { camera } = useThree();
    const targetPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.full.position));
    const targetLook = useRef(new THREE.Vector3(...CAMERA_PRESETS.full.target));
    const animating = useRef(false);

    useEffect(() => {
        const preset = CAMERA_PRESETS[presetKey] || CAMERA_PRESETS.full;
        targetPos.current.set(...preset.position);
        targetLook.current.set(...preset.target);
        animating.current = true;
    }, [presetKey]);

    useFrame((_, delta) => {
        if (!animating.current) return;
        const step = Math.min(1, delta * 4.2);
        camera.position.lerp(targetPos.current, step);
        if (controlsRef.current) {
            controlsRef.current.target.lerp(targetLook.current, step);
            controlsRef.current.update();
        }
        if (camera.position.distanceTo(targetPos.current) < 0.03) {
            animating.current = false;
        }
    });

    return null;
};

const DrapedSareeMesh = ({ textureUrl }) => {
    const [texture, setTexture] = useState(null);

    useEffect(() => {
        let active = true;
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin('anonymous');

        const loadTex = (url, allowFallback) => {
            loader.load(
                url,
                (tex) => {
                    if (!active) return;
                    tex.colorSpace = THREE.SRGBColorSpace;
                    tex.wrapS = THREE.RepeatWrapping;
                    tex.wrapT = THREE.RepeatWrapping;
                    setTexture(tex);
                },
                undefined,
                () => {
                    if (allowFallback && active) {
                        loadTex('/images/kanchipuram_saree_1773046386955.png', false);
                    }
                }
            );
        };

        loadTex(textureUrl || '/images/kanchipuram_saree_1773046386955.png', true);
        return () => {
            active = false;
        };
    }, [textureUrl]);

    const bodyGeom = useMemo(() => createPleatedGeometry(1.75, 2.4, 48, 32, 10, 0.09), []);
    const palluGeom = useMemo(() => createPleatedGeometry(1.05, 1.55, 32, 24, 5, 0.06), []);

    return (
        <group position={[0, 0.05, 0]}>
            {/* Main Draped Saree Body */}
            <mesh geometry={bodyGeom} castShadow receiveShadow>
                <meshPhysicalMaterial
                    map={texture}
                    color={texture ? '#ffffff' : '#52121D'}
                    roughness={0.34}
                    metalness={0.12}
                    sheen={0.85}
                    sheenRoughness={0.35}
                    sheenColor="#B08A45"
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* Bottom Antique Gold Zari Border */}
            <mesh position={[0, -1.12, 0.1]} castShadow>
                <boxGeometry args={[1.76, 0.18, 0.14]} />
                <meshStandardMaterial
                    color="#B08A45"
                    roughness={0.28}
                    metalness={0.82}
                />
            </mesh>

            {/* Top Selvedge Zari Trim */}
            <mesh position={[0, 1.16, 0.12]}>
                <boxGeometry args={[1.76, 0.06, 0.08]} />
                <meshStandardMaterial color="#B08A45" roughness={0.3} metalness={0.78} />
            </mesh>

            {/* Draped Pallu Wing */}
            <mesh
                geometry={palluGeom}
                position={[0.72, 0.42, -0.08]}
                rotation={[0.12, -0.45, -0.26]}
                castShadow
                receiveShadow
            >
                <meshPhysicalMaterial
                    map={texture}
                    color={texture ? '#f6e7d0' : '#351018'}
                    roughness={0.28}
                    metalness={0.28}
                    sheen={1}
                    sheenColor="#D4AF37"
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* Pallu Zari End-Piece */}
            <mesh position={[1.08, -0.22, -0.18]} rotation={[0.12, -0.45, -0.26]}>
                <boxGeometry args={[1.05, 0.22, 0.08]} />
                <meshStandardMaterial color="#B08A45" roughness={0.25} metalness={0.85} />
            </mesh>

            {/* Folded Matching Blouse Piece on Pedestal */}
            <group position={[-1.32, -0.88, 0.28]} rotation={[0.1, 0.32, 0]}>
                <mesh castShadow receiveShadow>
                    <boxGeometry args={[0.62, 0.22, 0.46]} />
                    <meshPhysicalMaterial
                        map={texture}
                        color={texture ? '#e8d7c3' : '#52121D'}
                        roughness={0.38}
                        sheen={0.7}
                        sheenColor="#B08A45"
                    />
                </mesh>
                <mesh position={[0, 0.115, 0.16]}>
                    <boxGeometry args={[0.63, 0.025, 0.09]} />
                    <meshStandardMaterial color="#B08A45" roughness={0.28} metalness={0.85} />
                </mesh>
            </group>

            {/* Dark Marble Studio Pedestal */}
            <mesh position={[0, -1.32, 0]} receiveShadow>
                <cylinderGeometry args={[1.95, 2.05, 0.14, 48]} />
                <meshStandardMaterial color="#1f1918" roughness={0.22} metalness={0.3} />
            </mesh>
            <mesh position={[0, -1.245, 0]}>
                <torusGeometry args={[1.95, 0.015, 16, 64]} />
                <meshStandardMaterial color="#B08A45" roughness={0.25} metalness={0.9} />
            </mesh>
        </group>
    );
};

const Saree3DViewer = () => {
    const navigate = useNavigate();
    const { products, active3DProduct, setActive3DProduct, addToCart } = useStore();
    const containerRef = useRef(null);
    const controlsRef = useRef(null);

    const [viewMode, setViewMode] = useState('3d'); // '3d' | 'gallery'
    const [activePreset, setActivePreset] = useState('full');
    const [autoRotate, setAutoRotate] = useState(true);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [galleryIndex, setGalleryIndex] = useState(0);
    const [galleryZoom, setGalleryZoom] = useState(1);

    const product = active3DProduct || products[0] || null;
    const productImages = getProductImages(product);
    const primaryTexture = productImages[0] || '/images/kanchipuram_saree_1773046386955.png';
    const galleryImages =
        productImages.length > 0
            ? productImages
            : [
                  '/images/kanchipuram_saree_1773046386955.png',
                  '/images/bridal_saree_1773046371148.png',
                  '/images/hero_saree_1773046351760.png'
              ];

    useEffect(() => {
        setGalleryIndex(0);
        setGalleryZoom(1);
    }, [product?.id]);

    useEffect(() => {
        const onFsChange = () => {
            setIsFullscreen(Boolean(document.fullscreenElement));
        };
        document.addEventListener('fullscreenchange', onFsChange);
        return () => document.removeEventListener('fullscreenchange', onFsChange);
    }, []);

    const toggleFullscreen = async () => {
        if (!containerRef.current) return;
        try {
            if (!document.fullscreenElement) {
                await containerRef.current.requestFullscreen();
            } else {
                await document.exitFullscreen();
            }
        } catch {
            // ignore fullscreen rejection
        }
    };

    const presetInfo = CAMERA_PRESETS[activePreset] || CAMERA_PRESETS.full;

    return (
        <section
            id="viewer-3d"
            className="py-24 bg-[#120E0D] text-ivory border-t border-gold/15 relative overflow-hidden"
        >
            <div className="lux-container">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.45em] uppercase text-gold mb-3">
                            <Sparkles size={12} />
                            Interactive 3D Drape Studio
                        </span>
                        <h2 className="text-4xl md:text-5xl font-heading text-ivory font-bold uppercase tracking-wide">
                            Inspect in <span className="italic font-light text-gold">Real-Time 3D</span>
                        </h2>
                    </div>

                    {/* Mode Switcher: 3D vs HD Image Gallery Fallback */}
                    <div className="flex items-center gap-2 bg-[#1E1817] p-1.5 rounded-xl border border-gold/25">
                        <button
                            onClick={() => setViewMode('3d')}
                            className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer ${
                                viewMode === '3d' ? 'bg-gold text-charcoal' : 'text-ivory/70 hover:text-ivory'
                            }`}
                        >
                            <Box size={14} />
                            3D Model
                        </button>
                        <button
                            onClick={() => setViewMode('gallery')}
                            className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer ${
                                viewMode === 'gallery' ? 'bg-gold text-charcoal' : 'text-ivory/70 hover:text-ivory'
                            }`}
                        >
                            <ImageIcon size={14} />
                            HD Gallery
                        </button>
                    </div>
                </div>

                {/* Main Viewer Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    {/* Left 8 Cols: 3D Canvas / HD Gallery */}
                    <div
                        ref={containerRef}
                        className="lg:col-span-8 relative min-h-[460px] md:min-h-[560px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#231918] to-[#110D0C] border border-gold/30 shadow-2xl flex flex-col"
                    >
                        {/* Top Overlay Controls */}
                        <div className="absolute top-4 inset-x-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                            <div className="flex flex-wrap gap-1.5 pointer-events-auto">
                                {Object.entries(CAMERA_PRESETS).map(([key, cfg]) => (
                                    <button
                                        key={key}
                                        onClick={() => {
                                            setActivePreset(key);
                                            if (key !== 'full') setAutoRotate(false);
                                        }}
                                        className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border transition-all cursor-pointer ${
                                            activePreset === key
                                                ? 'bg-gold text-charcoal border-gold'
                                                : 'bg-charcoal/70 text-ivory/80 border-gold/25 hover:border-gold'
                                        }`}
                                    >
                                        {cfg.label}
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center gap-2 pointer-events-auto">
                                {viewMode === '3d' ? (
                                    <button
                                        onClick={() => setAutoRotate((v) => !v)}
                                        className="w-9 h-9 rounded-full bg-charcoal/80 backdrop-blur-md border border-gold/30 text-gold hover:bg-gold hover:text-charcoal flex items-center justify-center transition-colors cursor-pointer"
                                        title={autoRotate ? 'Pause auto-rotate' : 'Resume auto-rotate'}
                                    >
                                        {autoRotate ? <Pause size={15} /> : <RotateCw size={15} />}
                                    </button>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => setGalleryZoom((z) => Math.min(2.4, +(z + 0.3).toFixed(1)))}
                                            className="w-9 h-9 rounded-full bg-charcoal/80 border border-gold/30 text-gold flex items-center justify-center cursor-pointer"
                                            title="Zoom in"
                                        >
                                            <ZoomIn size={15} />
                                        </button>
                                        <button
                                            onClick={() => setGalleryZoom((z) => Math.max(1, +(z - 0.3).toFixed(1)))}
                                            className="w-9 h-9 rounded-full bg-charcoal/80 border border-gold/30 text-gold flex items-center justify-center cursor-pointer"
                                            title="Zoom out"
                                        >
                                            <ZoomOut size={15} />
                                        </button>
                                    </>
                                )}
                                <button
                                    onClick={toggleFullscreen}
                                    className="w-9 h-9 rounded-full bg-charcoal/80 backdrop-blur-md border border-gold/30 text-gold hover:bg-gold hover:text-charcoal flex items-center justify-center transition-colors cursor-pointer"
                                    title="Toggle fullscreen"
                                >
                                    {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                                </button>
                            </div>
                        </div>

                        {/* Viewport */}
                        {viewMode === '3d' ? (
                            <div className="flex-1 w-full h-full min-h-[460px] md:min-h-[560px]">
                                <Canvas
                                    shadows
                                    dpr={[1, 1.8]}
                                    camera={{ position: CAMERA_PRESETS.full.position, fov: 42 }}
                                >
                                    <color attach="background" args={['#140F0E']} />
                                    <ambientLight intensity={0.75} />
                                    <spotLight
                                        position={[4, 6, 5]}
                                        angle={0.45}
                                        penumbra={0.6}
                                        intensity={2.4}
                                        color="#fff5e4"
                                        castShadow
                                    />
                                    <pointLight position={[-4, 2, -3]} intensity={1.2} color="#B08A45" />
                                    <Suspense fallback={null}>
                                        <DrapedSareeMesh textureUrl={primaryTexture} />
                                        <ContactShadows
                                            position={[0, -1.24, 0]}
                                            opacity={0.55}
                                            scale={6}
                                            blur={2}
                                        />
                                    </Suspense>
                                    <CameraRig presetKey={activePreset} controlsRef={controlsRef} />
                                    <OrbitControls
                                        ref={controlsRef}
                                        enablePan={true}
                                        enableZoom={true}
                                        minDistance={1.5}
                                        maxDistance={6.5}
                                        autoRotate={autoRotate}
                                        autoRotateSpeed={1.2}
                                    />
                                </Canvas>
                            </div>
                        ) : (
                            <div className="flex-1 w-full h-full min-h-[460px] md:min-h-[560px] flex flex-col justify-between p-6 pt-20">
                                <div className="flex-1 flex items-center justify-center overflow-hidden rounded-xl bg-charcoal/60 border border-gold/15">
                                    <img
                                        src={galleryImages[galleryIndex] || galleryImages[0]}
                                        alt={product?.name || 'Saree HD View'}
                                        style={{ transform: `scale(${galleryZoom})` }}
                                        className="max-h-[400px] w-auto object-contain transition-transform duration-300"
                                    />
                                </div>
                                <div className="flex items-center justify-center gap-3 mt-4">
                                    {galleryImages.map((imgUrl, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                setGalleryIndex(idx);
                                                setGalleryZoom(1);
                                            }}
                                            className={`w-14 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                                                galleryIndex === idx ? 'border-gold scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                                            }`}
                                        >
                                            <img src={imgUrl} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Bottom Inspection Caption */}
                        <div className="px-5 py-3.5 bg-charcoal/90 border-t border-gold/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                            <div>
                                <span className="text-gold font-bold uppercase tracking-widest text-[10px] mr-2">
                                    {presetInfo.label}:
                                </span>
                                <span className="text-ivory/80">{presetInfo.note}</span>
                            </div>
                            <span className="text-[10px] text-ivory/45 uppercase tracking-wider shrink-0">
                                Drag to rotate • Scroll/pinch to zoom
                            </span>
                        </div>
                    </div>

                    {/* Right 4 Cols: Product Info & Saree Switcher */}
                    <div className="lg:col-span-4 bg-[#1E1817] border border-gold/25 rounded-2xl p-6 flex flex-col justify-between space-y-6">
                        {product ? (
                            <div className="space-y-5">
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
                                        {product.category || 'Heritage Silk'} • S.No {product.sno || 'Archive'}
                                    </span>
                                    <h3 className="font-heading text-3xl text-ivory mt-1 leading-tight">
                                        {product.name}
                                    </h3>
                                    <p className="text-2xl font-heading text-gold font-bold mt-2">
                                        ₹ {Number(product.cost || 0).toLocaleString('en-IN')}
                                    </p>
                                </div>

                                <p className="text-xs text-ivory/75 leading-relaxed">
                                    {product.description ||
                                        'Handcrafted pure silk saree mapped in real-time 3D. Select body, zari border, pallu, or matching blouse above to inspect craftsmanship.'}
                                </p>

                                <div className="flex flex-col gap-3 pt-2">
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="w-full py-3.5 bg-gold hover:bg-ivory text-charcoal rounded-lg text-xs font-bold uppercase tracking-[0.22em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                                    >
                                        <ShoppingBag size={15} />
                                        Add to Cart
                                    </button>
                                    <button
                                        onClick={() => navigate(`/product/${product.id}`)}
                                        className="w-full py-3 border border-gold/35 text-ivory hover:text-gold hover:border-gold rounded-lg text-[10px] font-bold uppercase tracking-[0.22em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                                    >
                                        <span>Open Full Product Page</span>
                                        <ArrowUpRight size={14} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-sm text-ivory/60">
                                Loading live collection details for 3D inspection...
                            </div>
                        )}

                        {/* Quick Saree Switcher */}
                        {products.length > 0 && (
                            <div className="pt-5 border-t border-gold/15 space-y-3">
                                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-ivory/50 block">
                                    Switch Saree in 3D
                                </span>
                                <div className="grid grid-cols-4 gap-2">
                                    {products.slice(0, 8).map((p) => {
                                        const thumb = getProductImages(p)[0] || '/images/hero_saree_1773046351760.png';
                                        const isActive = product?.id === p.id;
                                        return (
                                            <button
                                                key={p.id}
                                                onClick={() => setActive3DProduct(p)}
                                                title={p.name}
                                                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                                                    isActive ? 'border-gold scale-105' : 'border-transparent opacity-65 hover:opacity-100'
                                                }`}
                                            >
                                                <img src={thumb} alt={p.name} className="w-full h-full object-cover" />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Saree3DViewer;
