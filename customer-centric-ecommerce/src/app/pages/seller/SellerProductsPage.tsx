import { useState } from "react";
import { Package, Plus, Edit, Trash2 } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import AddProductModal from "@/app/components/seller/AddProductModal";
import EditProductModal from "@/app/components/seller/EditProductModal";
import { useSellerProducts, useDeleteProduct } from "@/app/hooks/seller/useSellerProducts";

export default function SellerProductsPage() {
  const theme = getTheme("seller");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const { data: products, isLoading, isError, error } = useSellerProducts();
  const deleteProduct = useDeleteProduct();

  const handleProductAdded = () => {
    setShowAddModal(false);
  };

  const handleEdit = (product: any) => {
    setSelectedProduct(product);
    setShowEditModal(true);
  };

  const handleDelete = (productId: number) => {
    if (window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      deleteProduct.mutate(productId);
    }
  };

  const handleProductUpdated = () => {
    setShowEditModal(false);
    setSelectedProduct(null);
  };

  // Safely extract products list
  let productsList: any[] = [];
  try {
    if (Array.isArray(products)) {
      productsList = products;
    } else if (products && typeof products === 'object') {
      productsList = products.products || products.data || products.items || [];
    }
  } catch (err) {
    console.error("Error parsing products:", err);
    productsList = [];
  }

  // Ensure productsList is always an array
  if (!Array.isArray(productsList)) {
    productsList = [];
  }

  // Safety check for theme
  const primaryClass = theme?.primary || "bg-green-600";
  const primaryHoverClass = theme?.primaryHover || "hover:bg-green-700";

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Product Management</h1>
            <p className="text-gray-600">Manage your products and listings</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className={`flex items-center gap-2 ${primaryClass} text-white px-6 py-3 rounded-md ${primaryHoverClass} transition-colors font-medium`}
          >
            <Plus className="w-5 h-5" />
            Add New Product
          </button>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        ) : isError ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <p className="text-red-600 mb-2">Error loading products. Please try again.</p>
              {error && (
                <p className="text-sm text-gray-500">
                  {error instanceof Error ? error.message : String(error)}
                </p>
              )}
            </div>
          </div>
        ) : productsList.length > 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {productsList.map((product: any, index: number) => (
                    <tr key={product?.id || index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <Package className="w-6 h-6 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-500 line-clamp-1">
                              {product.description || "No description"}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">
                          ₹{typeof product.price === 'number' 
                            ? product.price.toFixed(2) 
                            : typeof product.price === 'string' 
                            ? parseFloat(product.price || '0').toFixed(2)
                            : '0.00'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-medium ${
                          (product.stock_quantity || product.stock || product.quantity || 0) < 10 
                            ? "text-orange-600" 
                            : "text-gray-900"
                        }`}>
                          {product.stock_quantity ?? product.stock ?? product.quantity ?? 0}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          product.status === "active" || product.is_active
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}>
                          {product.status === "active" || product.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                            title="Edit product"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            disabled={deleteProduct.isPending}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Delete product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">No Products Yet</h2>
              <p className="text-gray-600 mb-6">Start by adding your first product to the marketplace.</p>
              <button
                onClick={() => setShowAddModal(true)}
                className={`${primaryClass} text-white px-6 py-3 rounded-md ${primaryHoverClass} transition-colors font-medium`}
              >
                Add Your First Product
              </button>
            </div>
          </div>
        )}
      </div>

      <AddProductModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={handleProductAdded}
      />

      {selectedProduct && (
        <EditProductModal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setSelectedProduct(null);
          }}
          product={selectedProduct}
          onSuccess={handleProductUpdated}
        />
      )}
    </>
  );
}
