'use client';

import React, { useRef } from 'react';
import { Button } from './ui/Button';
import { usePosterStore } from '../hooks/usePosterStore';
import { useUndoRedo } from '../hooks/useUndoRedo';

export const Toolbar: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    importHTML,
    exportHTML,
    addElement,
    deleteElement,
    selectedElementId,
    undo,
    redo,
  } = usePosterStore();

  useUndoRedo();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        importHTML(content);
      };
      reader.readAsText(file);
    }
  };

  const handlePasteHTML = () => {
    const html = prompt('Paste your HTML content:');
    if (html) {
      importHTML(html);
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 p-4 flex items-center space-x-4">
      {/* Import Section */}
      <div className="flex items-center space-x-2">
        <input
          type="file"
          accept=".html"
          ref={fileInputRef}
          onChange={handleFileUpload}
          className="hidden"
        />
        <Button onClick={() => fileInputRef.current?.click()}>
          Upload HTML
        </Button>
        <Button variant="secondary" onClick={handlePasteHTML}>
          Paste HTML
        </Button>
      </div>

      {/* Add Elements */}
      <div className="flex items-center space-x-2">
        <Button variant="secondary" onClick={() => addElement('text')}>
          Add Text
        </Button>
        <Button variant="secondary" onClick={() => addElement('image')}>
          Add Image
        </Button>
      </div>

      {/* Edit Actions */}
      <div className="flex items-center space-x-2">
        <Button
          variant="secondary"
          onClick={undo}
        >
          Undo
        </Button>
        <Button
          variant="secondary"
          onClick={redo}
        >
          Redo
        </Button>
        <Button
          variant="danger"
          onClick={() => selectedElementId && deleteElement(selectedElementId)}
          disabled={!selectedElementId}
        >
          Delete
        </Button>
      </div>

      {/* Export */}
      <div className="ml-auto">
        <Button onClick={exportHTML}>
          Export HTML
        </Button>
      </div>
    </div>
  );
};