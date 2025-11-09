import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface Color {
  id: string;
  name: string;
  hexCode: string;
  productCount: number;
}

interface ColorManagerProps {
  colors: Color[];
  onAdd: (name: string, hexCode: string) => void;
  onDelete: (id: string) => void;
}

const ColorManager: React.FC<ColorManagerProps> = ({ colors, onAdd, onDelete }) => {
  const [newColor, setNewColor] = useState({ name: '', hexCode: '#000000' });

  const handleAdd = () => {
    if (newColor.name.trim()) {
      onAdd(newColor.name.trim(), newColor.hexCode);
      setNewColor({ name: '', hexCode: '#000000' });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Colores</h3>
      
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newColor.name}
          onChange={(e) => setNewColor({ ...newColor, name: e.target.value })}
          placeholder="Nombre del color"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="color"
          value={newColor.hexCode}
          onChange={(e) => setNewColor({ ...newColor, hexCode: e.target.value })}
          className="w-16 h-10 border border-gray-300 rounded-lg cursor-pointer"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {colors.map(color => (
          <div key={color.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div 
                className="w-8 h-8 rounded border-2 border-gray-300"
                style={{ backgroundColor: color.hexCode }}
              />
              <div>
                <p className="font-medium">{color.name}</p>
                <p className="text-xs text-gray-500">{color.productCount} productos</p>
              </div>
            </div>
            <button
              onClick={() => onDelete(color.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorManager;