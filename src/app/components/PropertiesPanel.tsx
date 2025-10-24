'use client';

import React from 'react';
import { PosterElement } from '../types/poster';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface PropertiesPanelProps {
  selectedElement: PosterElement | null;
  onUpdateElement: (id: string, updates: Partial<PosterElement>) => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  selectedElement,
  onUpdateElement,
}) => {
  if (!selectedElement) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-4">
        <h3 className="text-lg font-semibold mb-4">Properties</h3>
        <p className="text-gray-500">Select an element to edit its properties</p>
      </div>
    );
  }

  const handleStyleChange = (property: string, value: string) => {
    onUpdateElement(selectedElement.id, {
      styles: {
        ...selectedElement.styles,
        [property]: value,
      },
    });
  };

  const handleAttributeChange = (attribute: string, value: string) => {
    onUpdateElement(selectedElement.id, {
      attributes: {
        ...selectedElement.attributes,
        [attribute]: value,
      },
    });
  };

  const handleSizeChange = (dimension: 'width' | 'height', value: number) => {
    onUpdateElement(selectedElement.id, {
      size: {
        ...selectedElement.size,
        [dimension]: value,
      },
      styles: {
        ...selectedElement.styles,
        [dimension]: `${value}px`,
      },
    });
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <h3 className="text-lg font-semibold mb-4">Properties</h3>
      
      <div className="space-y-4">
        {/* Element Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Element Type
          </label>
          <p className="text-sm text-gray-900 capitalize">{selectedElement.type}</p>
        </div>

        {/* Position */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              X Position
            </label>
            <input
              type="number"
              value={selectedElement.position.x}
              onChange={(e) => onUpdateElement(selectedElement.id, {
                position: { ...selectedElement.position, x: parseInt(e.target.value) || 0 },
                styles: { ...selectedElement.styles, left: `${e.target.value}px` },
              })}
              className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Y Position
            </label>
            <input
              type="number"
              value={selectedElement.position.y}
              onChange={(e) => onUpdateElement(selectedElement.id, {
                position: { ...selectedElement.position, y: parseInt(e.target.value) || 0 },
                styles: { ...selectedElement.styles, top: `${e.target.value}px` },
              })}
              className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
            />
          </div>
        </div>

        {/* Size */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Width
            </label>
            <input
              type="number"
              value={selectedElement.size.width}
              onChange={(e) => handleSizeChange('width', parseInt(e.target.value) || 0)}
              className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Height
            </label>
            <input
              type="number"
              value={selectedElement.size.height}
              onChange={(e) => handleSizeChange('height', parseInt(e.target.value) || 0)}
              className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
            />
          </div>
        </div>

        {/* Element Specific Properties */}
        {selectedElement.type === 'text' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Font Size
              </label>
              <input
                type="text"
                value={selectedElement.styles.fontSize || '16px'}
                onChange={(e) => handleStyleChange('fontSize', e.target.value)}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Color
              </label>
              <input
                type="color"
                value={selectedElement.styles.color || '#000000'}
                onChange={(e) => handleStyleChange('color', e.target.value)}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Font Weight
              </label>
              <select
                value={selectedElement.styles.fontWeight || 'normal'}
                onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
                <option value="lighter">Lighter</option>
              </select>
            </div>
          </>
        )}

        {selectedElement.type === 'image' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image URL
              </label>
              <input
                type="text"
                value={selectedElement.attributes.src || ''}
                onChange={(e) => handleAttributeChange('src', e.target.value)}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Alt Text
              </label>
              <input
                type="text"
                value={selectedElement.attributes.alt || ''}
                onChange={(e) => handleAttributeChange('alt', e.target.value)}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>

           // In the image section of PropertiesPanel, update the file input:
<div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Upload Image
  </label>
  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files?.[0];
      if (file && selectedElement) {
        const url = URL.createObjectURL(file);
        onUpdateElement(selectedElement.id, {
          attributes: {
            ...selectedElement.attributes,
            src: url,
          },
        });
      }
    }}
    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
  />
</div>
          </>
        )}

        {/* Advanced Styles */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Background Color
          </label>
          <input
            type="color"
            value={selectedElement.styles.backgroundColor || '#ffffff'}
            onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
          />
        </div>
      </div>
    </div>
  );
};