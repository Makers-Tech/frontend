// /frontend/src/app/products/[id]/page.tsx
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

async function getProductDetails(id: string) {
  try {
    // Usamos el endpoint que ya teníamos para obtener un producto por su ID
    const res = await fetch(`http://localhost:8000/api/v1/products/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return null;
  }
}

interface ProductDetailPageProps {
  params: { id: string };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = params;
  const product = await getProductDetails(id);

  if (!product) {
    return (
      <div className="container py-12 text-center">Producto no encontrado.</div>
    );
  }

  const tags = product.tags ? product.tags.split(",") : [];

  return (
    <div className="container py-12">
      <Link
        href="/products"
        className="text-sm text-primary hover:underline mb-6 inline-block"
      >
        &larr; Volver a todos los productos
      </Link>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <img
            src={product.image_url || "https://placehold.co/600x400"}
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            {product.name}
          </h1>
          <p className="text-3xl font-bold text-primary mb-4">
            ${product.price.toLocaleString("en-US")}
          </p>
          <p className="text-muted-foreground mb-6">{product.description}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((tag: string) => (
              <Badge key={tag} variant="secondary">
                {tag.trim()}
              </Badge>
            ))}
          </div>

          <p className="text-sm">
            Unidades disponibles:{" "}
            <span className="font-semibold">{product.stock_quantity}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
