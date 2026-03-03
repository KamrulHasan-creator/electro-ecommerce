// src/components/ProductCard.tsx
import Image from "next/image";

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
};

const ProductCard: React.FC<ProductCardProps> = ({ name, price, image }) => {
  return (
    <div className="border rounded-lg p-4 flex flex-col items-center justify-start bg-white hover:shadow-lg transition h-full">
      <div className="w-40 h-40 relative">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 50vw, 160px"
          className="object-contain"
        />
      </div>

      <p className="mt-4 text-center text-sm font-medium">{name}</p>
      <p className="mt-2 text-lg font-bold">${price}</p>
    </div>
  );
};

export default ProductCard;