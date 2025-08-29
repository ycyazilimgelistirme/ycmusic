module.exports = {
    content: ['./pages/**/*.{js,jsx}','./components/**/*.{js,jsx}'],
    darkMode: 'class',
    theme: {
      extend: {
        colors: { brand: {500:'#6c5ce7', 600:'#5a4ed1'} },
        boxShadow: { glass: '0 8px 32px rgba(0,0,0,0.35)' }
      }
    },
    plugins: []
  }
  