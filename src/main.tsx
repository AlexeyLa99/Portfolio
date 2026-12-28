import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';
import '@fontsource-variable/dm-sans';

const root = createRoot(document.getElementById('root') as HTMLElement);

root.render(<App />);
