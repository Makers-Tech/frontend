// /frontend/src/app/products/page.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

async function getProducts() {
  try {
    const res = await fetch("http://localhost:8000/api/v1/products/", {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-8">
        Nuestro Catálogo
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product: any) => (
          <Link href={`/products/${product.id}`} key={product.id}>
            <Card key={product.id} className="overflow-hidden group">
              <img
                src={product.image_url || "https://placehold.co/600x400"}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-sm text-muted-foreground h-10">
                  {product.description}
                </p>
                <div className="flex justify-between items-center mt-4">
                  <p className="font-bold text-xl">${product.price}</p>
                  <Button>Detalles</Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
