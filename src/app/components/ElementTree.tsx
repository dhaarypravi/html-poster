'use client';

import React from 'react';
import { PosterElement } from '../types/poster';

interface ElementTreeProps {
  elements: PosterElement[];
  selectedElementId: string | null;
  onSelectElement: (id: string) => void;
}

export const ElementTree: React.FC<ElementTreeProps> = ({
  elements,
  selectedElementId,
  onSelectElement,
}) => {
  const renderElement = (element: PosterElement, level: number = 0) => {
    const isSelected = element.id === selectedElementId;
    
    return (
      <div key={element.id} className="ml-4">
        <div
          className={`px-2 py-1 text-sm cursor-pointer rounded ${
            isSelected ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'
          }`}
          onClick={() => onSelectElement(element.id)}
          style={{ marginLeft: `${level * 12}px` }}
        >
          <span className="font-medium capitalize">{element.type}</span>
          {element.type === 'text' && element.content && (
            <span className="text-gray-500 ml-2 truncate">
              : "{element.content.substring(0, 20)}..."
            </span>
          )}
        </div>
        {element.children?.map(child => renderElement(child, level + 1))}
      </div>
    );
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      <h3 className="text-lg font-semibold mb-4">Elements</h3>
      <div className="space-y-1">
        {elements.map(element => renderElement(element))}
        {elements.length === 0 && (
          <p className="text-gray-500 text-sm">No elements</p>
        )}
      </div>
    </div>
  );
};