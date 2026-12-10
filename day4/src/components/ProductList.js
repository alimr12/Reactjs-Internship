import React, { useState, useMemo } from 'react';

const products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 1200, stock: 10 },
  { id: 2, name: 'Mobile Phone', category: 'Electronics', price: 800, stock: 15 },
  { id: 3, name: 'Headphones', category: 'Accessories', price: 100, stock: 25 },
  { id: 4, name: 'Keyboard', category: 'Accessories', price: 60, stock: 30 },
  { id: 5, name: 'Monitor', category: 'Electronics', price: 350, stock: 12 },
  { id: 6, name: 'Mouse', category: 'Accessories', price: 40, stock: 40 },
  { id: 7, name: 'Tablet', category: 'Electronics', price: 500, stock: 8 },
  { id: 8, name: 'Speaker', category: 'Accessories', price: 150, stock: 20 }
];

function ProductList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  // useMemo: filter products only when search or category changes
  const filteredProducts = useMemo(() => {
    console.log('Filtering products');

    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        category === 'All' || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, category]);

  // useMemo: sort products only when filtered products or sort option changes
  const sortedProducts = useMemo(() => {
    console.log('Sorting products');

    return [...filteredProducts].sort((a, b) => {
      if (sortBy === 'price') {
        return a.price - b.price;
      }

      return a.name.localeCompare(b.name);
    });
  }, [filteredProducts, sortBy]);

  // useMemo: calculate total stock value
  const stockValue = useMemo(() => {
    console.log('Calculating stock value');

    return products.reduce((total, product) => {
      return total + product.price * product.stock;
    }, 0);
  }, []);

  return (
    <section className="products-section">
      <div className="section-heading">
        <div>
          <h2>Product Inventory</h2>
          <p>Search, filter and sort products</p>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Accessories">Accessories</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="price">Sort by Price</option>
          </select>
        </div>
      </div>

      <div className="stock-value">
        <h3>Total Inventory Value</h3>
        <h2>${stockValue.toLocaleString()}</h2>
      </div>

      <div className="product-grid">
        {sortedProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <span>{product.category}</span>
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <p>Available Stock: {product.stock}</p>
          </div>
        ))}
      </div>

      {sortedProducts.length === 0 && (
        <p className="message">No products found.</p>
      )}
    </section>
  );
}

export default ProductList;