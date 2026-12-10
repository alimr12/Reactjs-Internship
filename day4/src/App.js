import React, { useState } from 'react';
import ProductList from './components/ProductList';
import PriceCalculator from './components/PriceCalculator';

function App() {
  const [note, setNote] = useState('');

  return (
    <div className="app">
      <header>
        <h1>ShopSmart</h1>
        <p>Product Analytics Dashboard</p>
      </header>

      <section className="note-box">
        <h2>Quick Notes</h2>
        <input
          type="text"
          placeholder="Write a note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <p>Your note: {note || 'No notes added yet'}</p>
      </section>

      <PriceCalculator />
      <ProductList />
    </div>
  );
}

export default App;