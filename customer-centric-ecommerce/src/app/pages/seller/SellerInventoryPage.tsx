import { useMemo } from "react";
import { Package, AlertTriangle, TrendingDown, Edit } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useSellerProducts } from "@/app/hooks/seller/useSellerProducts";
import { Link } from "react-router-dom";

const LOW_STOCK_THRESHOLD = 10;

export default function SellerInventoryPage() {
  const theme = getTheme("seller");
  const { data: products, isLoading, isError } = useSellerProducts();

  // Safely extract products list
  const productsList = useMemo(() => {
    try {
      if (Array.isArray(products)) {
        return products;
      } else if (products && typeof products === 'object') {
        return products.products || products.data || products.items || [];
      }
      return [];
    } catch (err) {
      console.error("Error parsing products:", err);
      return [];
    }
  }, [products]);

  // Calculate inventory statistics
  const stats = useMemo(() => {
    const total = productsList.length;
    const lowStock = productsList.filter((p: any) => {
      const stock = p.stock_quantity ?? p.stock ?? p.quantity ?? 0;
      return stock > 0 && stock < LOW_STOCK_THRESHOLD;
    }).length;
    const outOfStock = productsList.filter((p: any) => {
      const stock = p.stock_quantity ?? p.stock ?? p.quantity ?? 0;
      return stock === 0;
    }).length;

    return { total, lowStock, outOfStock };
  }, [productsList]);

  // Get low stock products
  const lowStockProducts = useMemo(() => {
    return productsList.filter((p: any) => {
      const stock = p.stock_quantity ?? p.stock ?? p.quantity ?? 0;
      return stock > 0 && stock < LOW_STOCK_THRESHOLD;
    }).slice(0, 5); // Show top 5 low stock items
  }, [productsList]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory Management</h1>
          <p className="text-gray-600">Track and manage your product inventory</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading inventory...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory Management</h1>
          <p className="text-gray-600">Track and manage your product inventory</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <p className="text-red-600">Error loading inventory. Please try again.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory Management</h1>
        <p className="text-gray-600">Track and manage your product inventory</p>
      </div>

      {/* Low Stock Alerts */}
      {stats.lowStock > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-orange-600" />
            <h2 className="text-xl font-semibold text-orange-900">Low Stock Alerts</h2>
          </div>
          <p className="text-orange-700 mb-3">
            {stats.lowStock} {stats.lowStock === 1 ? 'product is' : 'products are'} running low on stock (below {LOW_STOCK_THRESHOLD} units)
          </p>
          {lowStockProducts.length > 0 && (
            <div className="mt-4 space-y-2">
              {lowStockProducts.map((product: any) => {
                const stock = product.stock_quantity ?? product.stock ?? product.quantity ?? 0;
                return (
                  <div key={product.id} className="flex items-center justify-between bg-white rounded-md p-3">
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">Only {stock} {stock === 1 ? 'unit' : 'units'} remaining</p>
                    </div>
                    <Link
                      to="/seller/products"
                      className={`${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors text-sm font-medium`}
                    >
                      Update Stock
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Inventory Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className={`${theme.primaryLight} p-3 rounded-full`}>
              <Package className={`w-6 h-6 ${theme.text}`} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Low Stock Items</p>
              <p className="text-2xl font-bold text-orange-600">{stats.lowStock}</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-full">
              <TrendingDown className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Out of Stock</p>
              <p className="text-2xl font-bold text-red-600">{stats.outOfStock}</p>
            </div>
            <div className="bg-red-50 p-3 rounded-full">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Inventory List</h2>
        </div>
        {productsList.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Package className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>No products found. Add products to manage inventory.</p>
            <Link
              to="/seller/products"
              className={`inline-block mt-4 ${theme.primary} text-white px-6 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium`}
            >
              Add Products
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {productsList.map((product: any, index: number) => {
                  const stock = product.stock_quantity ?? product.stock ?? product.quantity ?? 0;
                  const isLowStock = stock > 0 && stock < LOW_STOCK_THRESHOLD;
                  const isOutOfStock = stock === 0;
                  
                  return (
                    <tr key={product.id || index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mr-3">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <Package className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{product.name || "Unnamed Product"}</div>
                            <div className="text-sm text-gray-500">ID: {product.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-semibold ${
                          isOutOfStock 
                            ? "text-red-600" 
                            : isLowStock 
                            ? "text-orange-600" 
                            : "text-gray-900"
                        }`}>
                          {stock} {stock === 1 ? 'unit' : 'units'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          isOutOfStock
                            ? "bg-red-100 text-red-800"
                            : isLowStock
                            ? "bg-orange-100 text-orange-800"
                            : "bg-green-100 text-green-800"
                        }`}>
                          {isOutOfStock ? "Out of Stock" : isLowStock ? "Low Stock" : "In Stock"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link
                          to="/seller/products"
                          className={`inline-flex items-center gap-1 ${theme.text} hover:underline`}
                        >
                          <Edit className="w-4 h-4" />
                          Manage
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
