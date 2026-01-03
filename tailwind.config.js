/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand': {
                    'sky': '#A1887F',        // Muted Brown (Keeping key for stability, mapping to Brown)
                    'sky-light': '#EFEBE9',  // Light Brown
                    'pink': '#D7CCC8',       // Pale Brown
                    'pink-light': '#F5F5F5', // Warm Grey
                    'nude': '#F5F0EB',       // Warm Beige / Cream
                    'nude-light': '#FAFAFA', // Off White
                    'lavender': '#8D6E63',   // Medium Chocolate
                    'lavender-light': '#5D4037', // Deep Chocolate Text
                    'gold': '#A1887F',       // Soft Bronze (Accent)
                    'gold-light': '#BCAAA4', // Light Taupe
                    'dark': '#2D1B18',       // Darkest Chocolate (Primary Dark)
                    'white': '#FFFFFF',
                }
            },
            fontFamily: {
                serif: ['Cormorant Garamond', 'serif'],
                sans: ['Montserrat', 'sans-serif'],
                cursive: ['Great Vibes', 'cursive'],
            },
            animation: {
                'shimmer': 'shimmer 3s infinite',
                'float': 'float 3s ease-in-out infinite',
                'ripple': 'ripple 0.6s ease-out',
                'glow': 'glow 2s ease-in-out infinite',
            },
            keyframes: {
                shimmer: {
                    '0%': { backgroundPosition: '-1000px 0' },
                    '100%': { backgroundPosition: '1000px 0' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                ripple: {
                    '0%': { transform: 'scale(0)', opacity: '1' },
                    '100%': { transform: 'scale(4)', opacity: '0' },
                },
                glow: {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
                    '50%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.6)' },
                },
            },
        },
    },
    plugins: [],
}
