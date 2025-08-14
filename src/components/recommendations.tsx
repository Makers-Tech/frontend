// /frontend/src/components/recommendations.tsx
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";

// Hacemos que el componente sea asíncrono para usar await
export async function Recommendations() {
  let recommendedProducts = [];

  try {
    // Para este MVP, pedimos productos de la categoría "Computadoras"
    const res = await fetch(
      "http://localhost:8000/api/v1/products/?category=Computadoras"
    );
    if (res.ok) {
      recommendedProducts = await res.json();
    }
  } catch (error) {
    console.error("Could not fetch recommendations", error);
  }

  if (recommendedProducts.length === 0) {
    return null; // No mostrar nada si no hay recomendaciones
  }

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold mb-4 tracking-tight">
        Altamente Recomendado para Ti
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendedProducts.map((product: any) => (
          <Card key={product.id} className="overflow-hidden group">
            <img
              src={product.image_url || "https://placehold.co/600x400"}
              alt={product.name}
              className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <CardContent className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-sm text-muted-foreground">
                {product.description}
              </p>
              <div className="flex justify-between items-center mt-4">
                <p className="font-bold text-xl">${product.price}</p>
                <Button variant="outline">Ver Detalles</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
