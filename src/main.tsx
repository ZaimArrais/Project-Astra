import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {Simulation} from './app/Simulation'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Simulation />
  </StrictMode>,
)
