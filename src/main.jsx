// Entry point, like main() in Java.
import React from 'react';
import { createRoot } from 'react-dom/client';
import EmiCalculator from './EmiCalculator.jsx';

// Find <div id="root"> in index.html and draw our component inside it.
createRoot(document.getElementById('root')).render(<EmiCalculator />);
