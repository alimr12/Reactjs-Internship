import React, { useState, useMemo } from 'react';

function PriceCalculator() {
  const [price, setPrice] = useState(100);
  const [discount, setDiscount] = useState(10);

  // useMemo: calculate discounted price only when price or discount changes
  const discountedPrice = useMemo(() => {
    console.log('Calculating discounted price');

    return price - (price * discount) / 100;
  }, [price, discount]);

  return (
    <section className="calculator">
      <h2>Discount Calculator</h2>

      <div className="calculator-grid">
        <div>
          <label>Original Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Discount Percentage</label>
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="result">
        <p>Original Price: ${price}</p>
        <p>Discount: {discount}%</p>
        <h3>Final Price: ${discountedPrice.toFixed(2)}</h3>
      </div>
    </section>
  );
}

export default PriceCalculator;