module.exports = {
  content: [
       "./public/**/*.html",
  "./tailwind-practice/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E40AF',
        secondary: '#8BC442',
        danger: '#EBEDE8',
        highlight: 'rgb(215 235 235)',
        slate: '#5D646A',
      },
      boxShadow: {
        'custom-lg': '0 10px 15px -3px rgba(0,0,0,0.1)',
      },
      height: {
        '80vh': '80vh',
        '500px': '500px',
      },
       fontSize: {
        '40': '40px',
      },
      
    },
  },
  plugins: [],
}
