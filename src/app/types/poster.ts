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

export interface ToolbarProps {
  onImport: (html: string) => void;
  onExport: () => void;
  onAddElement: (type: 'text' | 'image') => void;
  onDeleteElement: () => void;
  canDelete: boolean;
}

export interface StageProps {
  elements: PosterElement[];
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (id: string, updates: Partial<PosterElement>) => void;
}

export interface PropertiesPanelProps {
  selectedElement: PosterElement | null;
  onUpdateElement: (id: string, updates: Partial<PosterElement>) => void;
}