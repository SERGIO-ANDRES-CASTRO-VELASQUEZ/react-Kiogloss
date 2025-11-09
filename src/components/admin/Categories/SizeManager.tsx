import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

interface Size {
  id: string;
  name: string;
  order: number;
  productCount: number;
}

interface SizeManagerProps {
  sizes: Size[];
  onAdd: (name: string) => void;
  onEdit: (id: string, name: string) => void;
  onDelete: (id: string) => void;
  onReorder: (sizes: Size[]) => void;
}

const SizeManager: React.FC<SizeManagerProps> = ({ sizes, onAdd, onEdit, onDelete }) => {
  const [newSize, setNewSize] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleAdd = () => {
    if (newSize.trim()) {
      onAdd(newSize.trim());
      setNewSize('');
    }
  };

  const handleEdit = (size: Size) => {
    setEditingId(size.id);
    setEditValue(size.name);
  };

  const handleSaveEdit = (id: string) => {
    if (editValue.trim()) {
      onEdit(id, editValue.trim());
      setEditingId(null);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Tallas</h3>
      
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newSize}
          onChange={(e) => setNewSize(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Nueva talla (ej: XS, S, M, L, XL)"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar
        </button>
      </div>

      <div className="space-y-2">
        {sizes.map(size => (
          <div key={size.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            {editingId === size.id ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={() => handleSaveEdit(size.id)}
                onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(size.id)}
                className="flex-1 px-2 py-1 border border-gray-300 rounded"
                autoFocus
              />
            ) : (
              <div className="flex items-center gap-3">
                <span className="font-medium">{size.name}</span>
                <span className="text-sm text-gray-500">({size.productCount} productos)</span>
              </div>
            )}
            
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(size)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(size.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SizeManager;