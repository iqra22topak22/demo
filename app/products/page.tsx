// app/products/page.tsx
import fs from 'fs/promises';
import path from 'path';
import ProductCard from '../../components/ProductCard';

type Product = {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  categories: string[];
};

async function getProducts(): Promise<Product[]> {
  const filePath = path.join(process.cwd(), 'products.json');
  const data = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(data);
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}