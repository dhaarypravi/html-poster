'use client';

import { Toolbar } from './components/Toolbar';
import { Stage } from './components/Stage';
import { PropertiesPanel } from './components/PropertiesPanel';
import { ElementTree } from './components/ElementTree';
import { usePosterStore } from './hooks/usePosterStore';

export default function Home() {
  const {
    elements,
    selectedElementId,
    selectElement,
    updateElement,
    addElement,
    deleteElement,
    importHTML,
    exportHTML,
  } = usePosterStore();

  const selectedElement = elements.find(el => el.id === selectedElementId) || null;

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Toolbar */}
      <Toolbar />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Element Tree */}
        <ElementTree
          elements={elements}
          selectedElementId={selectedElementId}
          onSelectElement={selectElement}
        />

        {/* Stage */}
        <Stage
          elements={elements}
          selectedElementId={selectedElementId}
          onSelectElement={selectElement}
          onUpdateElement={updateElement}
        />

        {/* Properties Panel */}
        <PropertiesPanel
          selectedElement={selectedElement}
          onUpdateElement={updateElement}
        />
      </div>

      {/* Status Bar */}
      <div className="bg-white border-t border-gray-200 px-4 py-2 text-sm text-gray-600">
        <div className="flex justify-between items-center">
          <span>
            {selectedElement 
              ? `Selected: ${selectedElement.type} element` 
              : 'No element selected'
            }
          </span>
          <span>
            Elements: {elements.length} | 
            Stage: 720×720px
          </span>
        </div>
      </div>
    </div>
  );
}