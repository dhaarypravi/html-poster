'use client';

import React, { useRef, useState, useCallback } from 'react';
import { PosterElement } from '../types/poster';

interface StageProps {
  elements: PosterElement[];
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (id: string, updates: Partial<PosterElement>) => void;
}

export const Stage: React.FC<StageProps> = ({
  elements,
  selectedElementId,
  onSelectElement,
  onUpdateElement,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseDown = useCallback((elementId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDraggingId(elementId);
    const element = elements.find(el => el.id === elementId);
    if (element) {
      setDragOffset({
        x: e.clientX - element.position.x,
        y: e.clientY - element.position.y,
      });
    }
    onSelectElement(elementId);
  }, [elements, onSelectElement]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!draggingId || !stageRef.current) return;

    const stageRect = stageRef.current.getBoundingClientRect();
    const newX = e.clientX - dragOffset.x - stageRect.left;
    const newY = e.clientY - dragOffset.y - stageRect.top;

    // Constrain to stage boundaries
    const constrainedX = Math.max(0, Math.min(720 - 100, newX)); // 100px minimum element width
    const constrainedY = Math.max(0, Math.min(720 - 50, newY)); // 50px minimum element height

    onUpdateElement(draggingId, {
      position: { x: constrainedX, y: constrainedY },
      styles: {
        ...elements.find(el => el.id === draggingId)?.styles,
        left: `${constrainedX}px`,
        top: `${constrainedY}px`,
      },
    });
  }, [draggingId, dragOffset, elements, onUpdateElement]);

  const handleMouseUp = useCallback(() => {
    setDraggingId(null);
  }, []);

  // Add event listeners for drag
  React.useEffect(() => {
    if (draggingId) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [draggingId, handleMouseMove, handleMouseUp]);

  const handleTextEdit = (id: string, newContent: string) => {
    onUpdateElement(id, { content: newContent });
  };

  const handleImageEdit = (id: string, newSrc: string) => {
    onUpdateElement(id, {
      attributes: {
        ...elements.find(el => el.id === id)?.attributes,
        src: newSrc,
      },
    });
  };

  const handleImageUpload = (id: string, file: File) => {
    const url = URL.createObjectURL(file);
    onUpdateElement(id, {
      attributes: {
        ...elements.find(el => el.id === id)?.attributes,
        src: url,
      },
    });
  };

  const renderElement = (element: PosterElement) => {
    const isSelected = element.id === selectedElementId;
    const isDragging = element.id === draggingId;

    const commonProps = {
      id: element.id,
      style: {
        ...element.styles,
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: isSelected ? 10 : 1,
        userSelect: 'none' as const,
      },
      className: `absolute ${isSelected ? 'ring-2 ring-blue-500 ring-inset' : ''} ${isDragging ? 'opacity-80' : ''}`,
      onMouseDown: (e: React.MouseEvent) => handleMouseDown(element.id, e),
    };

    if (element.type === 'image') {
      return (
        <div key={element.id} {...commonProps}>
          <img
            src={element.attributes.src}
            alt={element.attributes.alt}
            width={element.size.width}
            height={element.size.height}
            className="pointer-events-none" // Prevent image from interfering with drag
            onDoubleClick={() => {
              const newSrc = prompt('Enter new image URL:', element.attributes.src);
              if (newSrc) handleImageEdit(element.id, newSrc);
            }}
          />
          {isSelected && (
            <div className="absolute inset-0 border-2 border-blue-500 pointer-events-none" />
          )}
        </div>
      );
    } else {
      return (
        <div key={element.id} {...commonProps}>
          <div
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleTextEdit(element.id, e.currentTarget.textContent || '')}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                (e.target as HTMLElement).blur();
              }
            }}
            className="outline-none min-h-[20px] min-w-[50px] p-1"
            style={{
              backgroundColor: element.styles.backgroundColor || 'transparent',
              color: element.styles.color || '#000000',
              fontSize: element.styles.fontSize || '16px',
              fontFamily: element.styles.fontFamily || 'sans-serif',
              fontWeight: element.styles.fontWeight || 'normal',
            }}
          >
            {element.content}
          </div>
          {isSelected && (
            <div className="absolute inset-0 border-2 border-blue-500 pointer-events-none" />
          )}
        </div>
      );
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-100 p-8">
      <div
        ref={stageRef}
        className="bg-white shadow-lg relative overflow-hidden"
        style={{
          width: 720,
          height: 720,
        }}
        onClick={() => onSelectElement(null)}
      >
        {elements.map(renderElement)}
        
        {/* Empty state */}
        {elements.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <p className="text-lg mb-2">No elements</p>
              <p className="text-sm">Upload HTML or add elements to get started</p>
            </div>
          </div>
        )}

        {/* Drag overlay */}
        {draggingId && (
          <div className="absolute inset-0 pointer-events-none" style={{ cursor: 'grabbing' }} />
        )}
      </div>
    </div>
  );
};