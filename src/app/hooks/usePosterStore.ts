'use client';

import { create } from 'zustand';

export interface PosterElement {
  id: string;
  type: string;
  tagName: string;
  content?: string;
  attributes: Record<string, string>;
  styles: Record<string, string>;
  position: { x: number; y: number };
  size: { width: number; height: number };
  children?: PosterElement[];
}

export interface PosterState {
  elements: PosterElement[];
  selectedElementId: string | null;
  stageSize: { width: number; height: number };
  zoom: number;
  history: PosterState[];
  historyIndex: number;
}

interface PosterStore extends PosterState {
  importHTML: (html: string) => void;
  selectElement: (id: string | null) => void;
  updateElement: (id: string, updates: Partial<PosterElement>) => void;
  addElement: (type: 'text' | 'image') => void;
  deleteElement: (id: string) => void;
  exportHTML: () => void;
  setZoom: (zoom: number) => void;
  pushToHistory: () => void;
  undo: () => void;
  redo: () => void;
}

const createNewElement = (type: 'text' | 'image'): PosterElement => {
  const id = `element-${Date.now()}`;
  
  if (type === 'text') {
    return {
      id,
      type: 'text',
      tagName: 'p',
      content: 'New Text',
      attributes: {},
      styles: {
        position: 'absolute',
        top: '100px',
        left: '100px',
        fontSize: '16px',
        color: '#000000',
        fontFamily: 'sans-serif',
        backgroundColor: 'transparent',
      },
      position: { x: 100, y: 100 },
      size: { width: 200, height: 50 },
    };
  } else {
    return {
      id,
      type: 'image',
      tagName: 'img',
      attributes: {
        src: 'https://via.placeholder.com/200x150',
        alt: 'Placeholder image',
      },
      styles: {
        position: 'absolute',
        top: '100px',
        left: '100px',
        width: '200px',
        height: '150px',
        backgroundColor: 'transparent',
      },
      position: { x: 100, y: 100 },
      size: { width: 200, height: 150 },
    };
  }
};

// Simple HTML parser (we'll improve this later)
const parseHTMLToElements = (html: string): PosterElement[] => {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const body = doc.body;
    
    const elements: PosterElement[] = [];
    let elementCount = 0;

    const extractElements = (element: Element): void => {
      // Skip script, style, and meta tags
      const tagName = element.tagName.toLowerCase();
      if (tagName === 'script' || tagName === 'style' || tagName === 'meta') {
        return;
      }

      // Only process direct children of body or poster container for now
      if (element.parentElement?.tagName === 'BODY' || element.classList.contains('poster')) {
        elementCount++;
        
        const rect = element.getBoundingClientRect();
        const styles = window.getComputedStyle(element);
        
        const posterElement: PosterElement = {
          id: `imported-${elementCount}-${Date.now()}`,
          type: tagName === 'img' ? 'image' : 'text',
          tagName: tagName,
          content: tagName !== 'img' ? element.textContent?.trim() || '' : undefined,
          attributes: {},
          styles: {
            position: styles.position || 'absolute',
            top: `${rect.top}px`,
            left: `${rect.left}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`,
            fontSize: styles.fontSize,
            color: styles.color,
            fontWeight: styles.fontWeight,
            fontFamily: styles.fontFamily,
            backgroundColor: styles.backgroundColor,
          },
          position: { x: rect.left, y: rect.top },
          size: { width: rect.width, height: rect.height },
        };

        // Extract attributes
        Array.from(element.attributes).forEach(attr => {
          if (attr.name !== 'style' && attr.name !== 'class') {
            posterElement.attributes[attr.name] = attr.value;
          }
        });

        elements.push(posterElement);
      }

      // Process children
      Array.from(element.children).forEach(child => {
        extractElements(child);
      });
    };

    extractElements(body);
    return elements;
  } catch (error) {
    console.error('Error parsing HTML:', error);
    return [];
  }
};

const serializeElementsToHTML = (elements: PosterElement[], stageSize: { width: number; height: number }): string => {
  const elementsHTML = elements.map(element => {
    const styleString = Object.entries(element.styles)
      .filter(([key, value]) => value && value !== 'undefined')
      .map(([key, value]) => `${key}: ${value};`)
      .join(' ');

    const attributesString = Object.entries(element.attributes)
      .map(([key, value]) => `${key}="${value}"`)
      .join(' ');

    if (element.type === 'image') {
      return `<img ${attributesString} style="${styleString}" />`;
    } else {
      return `<${element.tagName} style="${styleString}">${element.content || ''}</${element.tagName}>`;
    }
  }).join('\n    ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta data-generated-by="editable-html-poster" />
  <title>Generated Poster</title>
  <style>
    body { 
      margin: 0; 
      padding: 0; 
      font-family: sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: #f3f4f6;
    }
    .poster-container {
      width: ${stageSize.width}px;
      height: ${stageSize.height}px;
      position: relative;
      overflow: hidden;
      background: white;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
  </style>
</head>
<body>
  <div class="poster-container">
    ${elementsHTML}
  </div>
</body>
</html>`;
};

const sanitizeHTML = (html: string): string => {
  // Basic sanitization - in a real app, you'd use DOMPurify
  return html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
};

export const usePosterStore = create<PosterStore>((set, get) => ({
  // Initial state
  elements: [],
  selectedElementId: null,
  stageSize: { width: 720, height: 720 },
  zoom: 1,
  history: [],
  historyIndex: -1,

  // Actions
  importHTML: (html: string) => {
    const sanitizedHTML = sanitizeHTML(html);
    const elements = parseHTMLToElements(sanitizedHTML);
    set({ elements, selectedElementId: null });
    get().pushToHistory();
  },

  selectElement: (id: string | null) => {
    set({ selectedElementId: id });
  },

  updateElement: (id: string, updates: Partial<PosterElement>) => {
    set(state => ({
      elements: state.elements.map(element =>
        element.id === id ? { ...element, ...updates } : element
      ),
    }));
    get().pushToHistory();
  },

  addElement: (type: 'text' | 'image') => {
    const newElement = createNewElement(type);
    set(state => ({
      elements: [...state.elements, newElement],
      selectedElementId: newElement.id,
    }));
    get().pushToHistory();
  },

  deleteElement: (id: string) => {
    set(state => ({
      elements: state.elements.filter(element => element.id !== id),
      selectedElementId: null,
    }));
    get().pushToHistory();
  },

  exportHTML: () => {
    const { elements, stageSize } = get();
    const html = serializeElementsToHTML(elements, stageSize);
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'poster.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  setZoom: (zoom: number) => {
    set({ zoom: Math.max(0.1, Math.min(3, zoom)) });
  },

  pushToHistory: () => {
    const state = get();
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push({
      elements: JSON.parse(JSON.stringify(state.elements)),
      selectedElementId: state.selectedElementId,
      stageSize: state.stageSize,
      zoom: state.zoom,
      history: [],
      historyIndex: -1,
    });
    
    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const previousState = history[historyIndex - 1];
      set({
        ...previousState,
        history,
        historyIndex: historyIndex - 1,
      });
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1];
      set({
        ...nextState,
        history,
        historyIndex: historyIndex + 1,
      });
    }
  },
}));