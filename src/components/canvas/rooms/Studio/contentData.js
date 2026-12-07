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
// Studio items: Open-Source GitHub Repositories, Leadership & Certifications (distinct from Gallery)
const RAW_CONTENT_DATA = [
    {
        id: 'studio-001',
        platform: 'youtube',
        title: 'SecureID — Privacy-Preserving Identity Verification',
        description: 'TypeScript-based privacy-preserving identity verification platform.',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: 'https://github.com/subhadip758/SecureID',
        date: '2026-01-10',
        views: 'GitHub Repo',
        duration: 'TypeScript',
    },
    {
        id: 'studio-002',
        platform: 'youtube',
        title: 'CityGPT — Let Your City Speak & Tell Its Story',
        description: 'AI-powered urban intelligence platform built with Python.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: 'https://github.com/subhadip758/CityGPT',
        date: '2025-11-28',
        views: 'GitHub Repo',
        duration: 'Python / AI',
    },
    {
        id: 'studio-003',
        platform: 'blog',
        title: 'MindTrace & TruthTrace — AI & Verification',
        description: 'Explore MindTrace (Python) and TruthTrace (TypeScript) open-source repositories.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: 'https://github.com/subhadip758/mindtrace',
        date: '2025-10-15',
        readTime: 'GitHub Repo',
    },
    {
        id: 'studio-004',
        platform: 'blog',
        title: 'Campus Food Waste Optimizer & CirculoMetrix AI',
        description: 'Sustainability & AI optimization platforms built with TypeScript and Python.',
        thumbnail: null,
        url: 'https://github.com/subhadip758/Campus-Food-Waste-Optimizer',
        date: '2025-09-20',
        readTime: 'GitHub Repo',
    },
    {
        id: 'studio-005',
        platform: 'tiktok',
        title: 'Phishing Email Detector (Python ML)',
        description: 'Machine learning-based phishing email detection system.',
        frontTexture: '/textures/studio/phonefront_followmeontiktok.webp',
        paintedFrontTexture: '/textures/studio/phonefront_followmeontiktok_painted.webp',
        thumbnail: null,
        url: 'https://github.com/subhadip758/Phishing_Email_Detector',
        date: '2025-08-05',
        views: 'GitHub Repo',
        likes: 'Python / ML',
    },
    {
        id: 'studio-006',
        platform: 'tiktok',
        title: 'Yuva Sangam Phase VII — WB Delegation',
        description: 'Selected for West Bengal delegation, travelled to Uttarakhand for educational & cultural exchange.',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/subhadip-pal-1881b1315',
        date: '2025-07-12',
        views: 'Leadership',
        likes: 'Cultural',
    },
    {
        id: 'studio-007',
        platform: 'tiktok',
        title: 'IAENG Member & AICTE Innovation Ambassador',
        description: 'Member of International Association of Engineers (IAENG) and MoE Innovation Cell Ambassador.',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/subhadip-pal-1881b1315',
        date: '2025-06-18',
        views: 'Membership',
        likes: 'Engineering',
    },
    {
        id: 'studio-008',
        platform: 'tiktok',
        title: 'TATA & Infosys Certifications',
        description: 'TATA Data Visualization & Infosys Generative AI for All.',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/subhadip-pal-1881b1315',
        date: '2025-05-14',
        views: 'Certified',
        likes: 'AI & Data',
    },
    {
        id: 'studio-009',
        platform: 'tiktok',
        title: 'Google AI Essentials & Microsoft Copilot',
        description: 'Google AI Essentials & Live Masterclass on Microsoft Copilot.',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/subhadip-pal-1881b1315',
        date: '2025-04-10',
        views: 'Certified',
        likes: 'AI Tools',
    },
    {
        id: 'studio-010',
        platform: 'tiktok',
        title: 'All Public Repositories (subhadip758)',
        description: 'Explore all open-source AI/ML and full-stack repositories on GitHub.',
        thumbnail: null,
        url: 'https://github.com/subhadip758',
        date: '2025-03-01',
        views: 'GitHub',
        likes: 'Open Source',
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
