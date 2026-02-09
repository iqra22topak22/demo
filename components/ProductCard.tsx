// components/ProductCard.tsx
import Link from 'next/link';
import Image from 'next/image';

type ProductCardProps = {
  product: {
    slug: string;
    title: string;
    price: number;
    images: string[];
  };
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <Link href={`/products/${product.slug}`}>
        
          <Image
            src={product.images[0]}
            alt={product.title}
            width={300}
            height={300}
            className="w-full h-64 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold">{product.title}</h3>
            <p className="text-gray-600 mt-2">${product.price.toFixed(2)}</p>
          </div>
        
      </Link>
    </div>
  );
};

export default ProductCard;
