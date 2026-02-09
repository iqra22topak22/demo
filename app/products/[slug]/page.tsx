// app/products/[slug]/page.tsx
import fs from 'fs/promises';
import path from 'path';
import ProductDetailClient from './ProductDetailClient';

type Product = {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  categories: string[];
};

async function getProduct(slug: string): Promise<Product | undefined> {
  const filePath = path.join(process.cwd(), 'products.json');
  const data = await fs.readFile(filePath, 'utf-8');
  const products: Product[] = JSON.parse(data);
  return products.find((p) => p.slug === slug);
}

export async function generateStaticParams() {
    const filePath = path.join(process.cwd(), 'products.json');
    const data = await fs.readFile(filePath, 'utf-8');
    const products: Product[] = JSON.parse(data);

    return products.map((product) => ({
        slug: product.slug,
    }))
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);

  if (!product) {
    return <div className="container mx-auto px-4 py-8">Product not found</div>;
  }

  return (
    <ProductDetailClient product={product} />
  );
}
