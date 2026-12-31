


import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Welcome from './Myapp.jsx';
import Product from './Product.jsx';
import DiscountCalculator from './DiscountCalculator.jsx';
createRoot(document.getElementById('root')).render(
<StrictMode>
<Welcome name="sachin" />
<Product productName="Laptop" price={800} />
<DiscountCalculator productName="Laptop" price={800} />
</StrictMode>
);