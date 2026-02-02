/**
 * SVNS Configuration
 * 
 * Customize your SVNS website by modifying these options.
 * This file makes it easy to personalize without diving into the code.
 */

const SVNS_CONFIG = {
    // =========================================================================
    // BRANDING
    // =========================================================================
    brand: {
        name: 'SVNS',
        tagline: 'Digital Excellence Redefined',
        // Set to your logo URL, or leave empty to use text logo
        logoUrl: '',
    },

    // =========================================================================
    // THEME COLORS
    // Override CSS custom properties dynamically
    // =========================================================================
    colors: {
        neonPurple: '#a855f7',
        neonCyan: '#06b6d4',
        neonPink: '#ec4899',
        neonBlue: '#3b82f6',
        darkBg: '#0a0a0f',
    },

    // =========================================================================
    // 3D SCENE OPTIONS
    // =========================================================================
    scene: {
        // Enable/disable 3D background
        enabled: true,
        // Number of floating 3D shapes
        shapeCount: 15,
        // Number of particles
        particleCount: 1000,
        // Particle size
        particleSize: 0.1,
        // Camera movement sensitivity (0 to disable)
        mouseSensitivity: 5,
    },

    // =========================================================================
    // UI OPTIONS
    // =========================================================================
    ui: {
        // Enable cursor glow effect
        cursorGlow: true,
        // Enable floating DOM particles
        floatingParticles: true,
        // Number of DOM particles
        particleCount: 30,
        // Enable scroll indicator
        scrollIndicator: true,
        // Enable glitch effect on hero title
        glitchEffect: true,
    },

    // =========================================================================
    // CONTACT FORM
    // =========================================================================
    contact: {
        // Form action URL (e.g., Formspree, Netlify Forms, or your backend)
        actionUrl: '',
        // Success message
        successMessage: 'Message sent! We\'ll get back to you soon.',
        // Enable form validation
        validation: true,
    },

    // =========================================================================
    // SOCIAL LINKS
    // =========================================================================
    social: {
        twitter: '',
        github: '',
        linkedin: '',
        instagram: '',
        dribbble: '',
    },

    // =========================================================================
    // ANALYTICS
    // =========================================================================
    analytics: {
        // Google Analytics ID (leave empty to disable)
        googleAnalyticsId: '',
    },
};

// Apply theme colors to CSS custom properties
function applyThemeColors() {
    const root = document.documentElement;
    const { colors } = SVNS_CONFIG;
    
    if (colors.neonPurple) root.style.setProperty('--neon-purple', colors.neonPurple);
    if (colors.neonCyan) root.style.setProperty('--neon-cyan', colors.neonCyan);
    if (colors.neonPink) root.style.setProperty('--neon-pink', colors.neonPink);
    if (colors.neonBlue) root.style.setProperty('--neon-blue', colors.neonBlue);
    if (colors.darkBg) root.style.setProperty('--dark-bg', colors.darkBg);
}

// Initialize config on DOM ready
document.addEventListener('DOMContentLoaded', applyThemeColors);

// Export for ES modules (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SVNS_CONFIG;
}
