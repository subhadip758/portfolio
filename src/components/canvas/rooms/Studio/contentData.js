/**
 * Studio Content Data
 * 
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 * 
 * Platforms: 'youtube', 'blog', 'tiktok'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'TikTok',
        shape: 'phone', // Vertical phone
    },
    instagram: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📷',
        label: 'Instagram',
        shape: 'phone',
    },
    x: {
        color: '#000000',
        accentColor: '#14171A',
        icon: '𝕏',
        label: 'X (Twitter)',
        shape: 'monitor',
    },
    linkedin: {
        color: '#0077B5',
        accentColor: '#005E93',
        icon: 'in',
        label: 'LinkedIn',
        shape: 'monitor',
    },
    codrops: {
        color: '#0099FF',
        accentColor: '#0077CC',
        icon: '💧',
        label: 'Codrops',
        shape: 'monitor',
    },
};

// Sample content data - replace with real content later
// Content items representing Subhadip's resume projects, leadership, and certifications
const RAW_CONTENT_DATA = [
    // ============ Deployed Projects ============
    {
        id: 'proj-001',
        platform: 'youtube',
        title: 'Jaldrishti — Urban Flood Digital Twin & Safe Mobility',
        description: 'Geospatial platform combining spatial data infrastructure (PostGIS, MapLibre GL) with hydraulic (EPA SWMM 5.2) & AI-based (PyTorch Geometric, HydroGNN PINN) modelling.',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: 'https://jaldrishti-2-0.vercel.app/',
        date: '2026-01-10',
        views: 'Live App',
        duration: 'React / FastAPI',
    },
    {
        id: 'proj-002',
        platform: 'youtube',
        title: 'AgriSathi — AI-Driven Smart Agriculture Platform',
        description: 'Digital agricultural assistance for small and peri-urban farmers using React 18, Node.js, MongoDB, Flask, TensorFlow, OpenCV, and OpenAI/Anthropic APIs.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: 'https://agrisathi-frontend.vercel.app/',
        date: '2025-11-28',
        views: 'Live App',
        duration: 'MERN / ML',
    },
    {
        id: 'proj-003',
        platform: 'blog',
        title: 'WBBus Go — West Bengal Smart Bus & Live Tracking',
        description: 'Public-transport-focused application for smart bus information and live tracking in West Bengal, built with Flutter.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: 'https://west-bengal-smart-bus.web.app/',
        date: '2025-10-15',
        readTime: 'Flutter App',
    },
    {
        id: 'proj-004',
        platform: 'blog',
        title: 'Subhadip Pal — Portfolio & Projects Hub',
        description: 'B.Tech CSE (AI & ML) at Brainware University (CGPA: 9.59/10). Full-stack & AI/ML developer seeking internship opportunities.',
        thumbnail: null,
        url: 'https://subhadip-portfolio-zeta.vercel.app/',
        date: '2025-09-20',
        readTime: 'Portfolio',
    },
    {
        id: 'proj-005',
        platform: 'tiktok',
        title: 'Jaldrishti — Live Deployment',
        description: 'Explore the Urban Flood Digital Twin & Safe Mobility Platform live on Vercel.',
        frontTexture: '/textures/studio/phonefront_followmeontiktok.webp',
        paintedFrontTexture: '/textures/studio/phonefront_followmeontiktok_painted.webp',
        thumbnail: null,
        url: 'https://jaldrishti-2-0.vercel.app/',
        date: '2025-08-05',
        views: 'Live',
        likes: 'Geospatial AI',
    },
    {
        id: 'proj-006',
        platform: 'tiktok',
        title: 'AgriSathi — Live Deployment',
        description: 'Explore the AI-Driven Smart Agriculture Assistance Platform live on Vercel.',
        thumbnail: null,
        url: 'https://agrisathi-frontend.vercel.app/',
        date: '2025-07-12',
        views: 'Live',
        likes: 'AgriTech AI',
    },
    {
        id: 'proj-007',
        platform: 'tiktok',
        title: 'WBBus Go — Live Deployment',
        description: 'Explore the West Bengal Smart Bus & Live Tracking app live on Firebase Web.',
        thumbnail: null,
        url: 'https://west-bengal-smart-bus.web.app/',
        date: '2025-06-18',
        views: 'Live',
        likes: 'Flutter',
    },
    {
        id: 'proj-008',
        platform: 'tiktok',
        title: 'Yuva Sangam Phase VII — WB Delegation',
        description: 'Selected for West Bengal delegation, travelled to Uttarakhand for educational & cultural exchange.',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/subhadip-pal-1881b1315',
        date: '2025-05-14',
        views: 'Leadership',
        likes: 'Cultural',
    },
    {
        id: 'proj-009',
        platform: 'tiktok',
        title: 'IAENG Member & AICTE Innovation Ambassador',
        description: 'Member of International Association of Engineers (IAENG) and MoE Innovation Cell Ambassador.',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/subhadip-pal-1881b1315',
        date: '2025-04-10',
        views: 'Membership',
        likes: 'Engineering',
    },
    {
        id: 'proj-010',
        platform: 'tiktok',
        title: 'GitHub — Open Source & Repositories',
        description: 'Explore more code, AI/ML experiments, and full-stack repositories on GitHub.',
        thumbnail: null,
        url: 'https://github.com/subhadip758',
        date: '2025-03-01',
        views: 'GitHub',
        likes: 'Code',
    },
    {
        id: 'proj-011',
        platform: 'youtube',
        title: 'SecureID — Privacy-Preserving Identity Verification',
        description: 'TypeScript-based privacy-preserving identity verification platform.',
        thumbnail: null,
        url: 'https://github.com/subhadip758/SecureID',
        date: '2025-02-20',
        views: 'GitHub Repo',
        duration: 'TypeScript',
    },
    {
        id: 'proj-012',
        platform: 'youtube',
        title: 'CityGPT — Let Your City Speak & Tell Its Story',
        description: 'AI-powered urban intelligence platform built with Python.',
        thumbnail: null,
        url: 'https://github.com/subhadip758/CityGPT',
        date: '2025-02-15',
        views: 'GitHub Repo',
        duration: 'Python / AI',
    },
    {
        id: 'proj-013',
        platform: 'blog',
        title: 'MindTrace & TruthTrace — AI & Verification',
        description: 'Explore MindTrace (Python) and TruthTrace (TypeScript) on GitHub.',
        thumbnail: null,
        url: 'https://github.com/subhadip758/mindtrace',
        date: '2025-02-10',
        readTime: 'GitHub Repo',
    },
    {
        id: 'proj-014',
        platform: 'blog',
        title: 'Campus Food Waste Optimizer & CirculoMetrix AI',
        description: 'Sustainability & AI optimization platforms on GitHub.',
        thumbnail: null,
        url: 'https://github.com/subhadip758/Campus-Food-Waste-Optimizer',
        date: '2025-02-05',
        readTime: 'GitHub Repo',
    },
    {
        id: 'proj-015',
        platform: 'tiktok',
        title: 'Phishing Email Detector (Python ML)',
        description: 'Machine learning-based phishing email detection system.',
        thumbnail: null,
        url: 'https://github.com/subhadip758/Phishing_Email_Detector',
        date: '2025-01-25',
        views: 'GitHub Repo',
        likes: 'Python / ML',
    },
];

const ytTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
