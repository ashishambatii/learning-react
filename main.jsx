import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Fragment } from 'react'
import './index.css'
import App from './App.jsx'

const root = createRoot(document.getElementById('root'))


root.render(<App/>)
