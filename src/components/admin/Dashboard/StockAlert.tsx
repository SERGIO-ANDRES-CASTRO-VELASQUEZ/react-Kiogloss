import React from 'react';
import { AlertCircle } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  stock: number;
  minStock: number;
}

interface StockAlertProps {
  products: Product[];
}

const StockAlert: React.FC<StockAlertProps> = ({ products }) => {
  const lowStockProducts = products.filter(p => p.stock <= p.minStock);

  if (lowStockProducts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertas de Stock</h3>
        <div className="text-center py-8">
          <p className="text-gray-500">No hay productos con stock bajo</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertas de Stock</h3>
      <div className="space-y-3">
        {lowStockProducts.map(product => (
          <div 
            key={product.id}
            className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <div>
                <p className="font-medium text-gray-900">{product.name}</p>
                <p className="text-sm text-gray-600">Stock actual: {product.stock}</p>
              </div>
            </div>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
              Reabastecer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StockAlert;