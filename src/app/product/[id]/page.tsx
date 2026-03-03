import Image from "next/image";

async function getProduct(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${id}`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function ProductDetails({ params }: any) {
  const product = await getProduct(params.id);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">

      <div className="relative w-full h-[400px]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover rounded-xl"
        />
      </div>

      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-xl text-green-600 font-semibold mt-2">৳ {product.price}</p>

        <p className="mt-4 text-gray-600">
          {product.description || "No description available"}
        </p>

        <div className="mt-6 flex gap-4">
          <button className="bg-black text-white px-6 py-3 rounded-lg">
            Add to Cart
          </button>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
            Buy Now
          </button>
        </div>
      </div>

    </div>
  );
}