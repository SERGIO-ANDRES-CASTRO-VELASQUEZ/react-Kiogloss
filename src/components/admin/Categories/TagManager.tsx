import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

interface Tag {
  id: string;
  name: string;
  productCount: number;
}

interface TagManagerProps {
  tags: Tag[];
  onAdd: (name: string) => void;
  onEdit: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

const TagManager: React.FC<TagManagerProps> = ({ tags, onAdd, onEdit, onDelete }) => {
  const [newTag, setNewTag] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleAdd = () => {
    if (newTag.trim()) {
      onAdd(newTag.trim());
      setNewTag('');
    }
  };

  const handleEdit = (tag: Tag) => {
    setEditingId(tag.id);
    setEditValue(tag.name);
  };

  const handleSaveEdit = (id: string) => {
    if (editValue.trim()) {
      onEdit(id, editValue.trim());
      setEditingId(null);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Etiquetas</h3>
      
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Nueva etiqueta"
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
        {tags.map(tag => (
          <div key={tag.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            {editingId === tag.id ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={() => handleSaveEdit(tag.id)}
                onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(tag.id)}
                className="flex-1 px-2 py-1 border border-gray-300 rounded"
                autoFocus
              />
            ) : (
              <div className="flex items-center gap-3">
                <span className="font-medium">{tag.name}</span>
                <span className="text-sm text-gray-500">({tag.productCount} productos)</span>
              </div>
            )}
            
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(tag)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(tag.id)}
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

export default TagManager;