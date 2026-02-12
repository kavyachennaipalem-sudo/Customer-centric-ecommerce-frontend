import { useState } from "react";
import { useAddToCart } from "@/app/hooks/useCart";
import { useAuth } from "@/lib/auth/AuthContext";
import AuthModal from "@/app/components/auth/AuthModal";

export default function ProductCard({ product }: any) {
  const addToCart = useAddToCart();
  const { user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleAddToCart = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    addToCart.mutate({ product_id: product.id, quantity: 1 });
  };

  return (
    <>
      <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white">
        <div className="aspect-square bg-gray-100 flex items-center justify-center">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-gray-400 text-4xl">📦</div>
          )}
        </div>
        <div className="p-4 space-y-2">
          <h3 className="font-semibold text-lg line-clamp-2">{product.name}</h3>
          <p className="text-xl font-bold text-gray-900">₹{product.price}</p>
          <button
            className="w-full bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors font-medium"
            onClick={handleAddToCart}
            disabled={addToCart.isPending}
          >
            {addToCart.isPending ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          addToCart.mutate({ product_id: product.id, quantity: 1 });
        }}
      />
    </>
  );
}
