module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",        // Scans everything in the app directory
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",      // Scans the pages directory if you use it
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Scans a top-level components folder
    "./src/**/*.{js,ts,jsx,tsx,mdx}",   
    "*"     // Scans the src folder if you have one
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}