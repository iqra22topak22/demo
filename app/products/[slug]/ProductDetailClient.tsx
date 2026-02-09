// app/products/[slug]/ProductDetailClient.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '../../hooks/useCart';
import { Product } from '../../types';

export default function ProductDetailClient({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const addToCart = useCart((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0],
    });
    alert(`${product.title} added to cart!`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Image
            src={selectedImage}
            alt={product.title}
            width={600}
            height={600}
            className="w-full rounded-lg shadow-lg object-cover"
          />
          <div className="flex mt-4 space-x-2">
            {product.images.map((image, index) => (
              <Image
                key={index}
                src={image}
                alt={`${product.title} thumbnail ${index + 1}`}
                width={100}
                height={100}
                className={`w-24 h-24 object-cover rounded-lg cursor-pointer border-2 ${
                  selectedImage === image ? 'border-blue-500' : 'border-transparent'
                }`}
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-bold mb-4">${product.price.toFixed(2)}</p>
          <button
            onClick={handleAddToCart}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}