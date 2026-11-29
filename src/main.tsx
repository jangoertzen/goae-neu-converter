import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import '@fontsource-variable/public-sans';
import './style.css';
createRoot(document.getElementById('root')!).render(<App />);
