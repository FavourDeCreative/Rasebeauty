import Image from "next/image";
import type { Product } from "@/data";
import CartButton from "@/components/ui/CartButton";

export default function ProductCard({ product }: { product: Product }) {
  const price = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(product.price);

  const message = encodeURIComponent(
    `Hello, I want to order ${product.name} (${product.size})`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border">
      {/* Image: flush with the card edges */}
      <div className="relative aspect-[5/7] w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 bord"
        />
      </div>

      {/* Writeup */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg leading-tight">{product.name}</h3>
          <p className="font-semibold">{price}</p>
        </div>
        <p className="text-sm">
          {product.notes} · {product.size}
        </p>
                <CartButton
          href={`https://wa.me/2340000000000?text=${message}`}
          label="Order now"
          className="mt-auto rounded-full border text-sm"
        />
      </div>
    </article>
  );
}