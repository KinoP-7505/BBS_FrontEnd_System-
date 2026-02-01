import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Bbs } from './components/Bbs.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Bbs />
  </StrictMode>,
)
