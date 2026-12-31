import { useState } from 'react';
function DiscountCalculator({ productName, price }) {
const [discount, setDiscount] = useState('');
const [finalPrice, setFinalPrice] = useState(null);
const [error, setError] = useState('');
function calculateDiscount() {
const rate = Number(discount);
if (discount.trim() === '' || !Number.isFinite(rate)
|| rate < 0 || rate > 100) {
setError('Enter a discount from 0 to 100.');
setFinalPrice(null);
return;
}
setError('');
setFinalPrice(Number(price) * (1 - rate / 100));
}
return (
<div>
<h2>{productName}</h2>
<p>Original price: £{Number(price).toFixed(2)}</p>
<label>
Enter Discount (%):
<input
type="number" min="0" max="100" step="any"
value={discount}
onChange={(event) => {
setDiscount(event.target.value);
setFinalPrice(null);
setError('');
}}
/>
</label>
<button onClick={calculateDiscount}>
Calculate Discount
</button>
{error && <p role="alert">{error}</p>}
{finalPrice !== null && (
<p style={{ color: 'blue', fontWeight: 'bold' }}>
Discounted Price: £{finalPrice.toFixed(2)}
</p>
)}
</div>
);
}
export default DiscountCalculator;