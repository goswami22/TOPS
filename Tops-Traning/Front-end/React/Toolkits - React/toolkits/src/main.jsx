import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './assets/css/jquery.fancybox.css'
import '../src/assets/css/owl.carousel.min.css'
import '../src/assets/css/owl.theme.default.min.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './assets/js/jquery-global.js'
import './assets/js/owl.carousel.min.js'
import './assets/css/style.css'
import './assets/css/responsive.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
