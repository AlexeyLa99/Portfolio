import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root') as HTMLElement);

const name = 'Alexey Laikov';
root.render(<h1>Hello, {name}!</h1>);