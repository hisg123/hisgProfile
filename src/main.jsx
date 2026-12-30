import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './App.css'
import './Diagram.css'
import './accessibility.css'
import './portfolio.css'

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)