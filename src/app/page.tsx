import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { products } from '../lib/data';

const HomePage = () => {
  return (
    <main>
      <Hero />
      <section className="py-10">
        <h2 className="text-2xl font-bold text-center">Our Products</h2>
        <div className="flex flex-wrap justify-center">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;