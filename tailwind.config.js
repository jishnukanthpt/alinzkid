/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'dark-main': '#0a0a0a',
                'dark-secondary': '#171717',
                'gold': '#d4af37',
            },
            fontFamily: {
                'heading': ['Oswald', 'sans-serif'],
                'body': ['Roboto', 'sans-serif'],
            },
            backgroundImage: {
                'dark-gradient': 'linear-gradient(to bottom, #0a0a0a, #171717)',
            },
        },
    },
    plugins: [],
}
