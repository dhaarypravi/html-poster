declare module 'react-draggable' {
  import { Component } from 'react';

  export interface DraggableProps {
    axis?: 'both' | 'x' | 'y' | 'none';
    bounds?: string | { left?: number, top?: number, right?: number, bottom?: number };
    defaultClassName?: string;
    defaultClassNameDragging?: string;
    defaultClassNameDragged?: string;
    defaultPosition?: { x: number; y: number };
    position?: { x: number; y: number };
    positionOffset?: { x: number | string; y: number | string };
    onStart?: (e: MouseEvent, data: { node: HTMLElement; x: number; y: number }) => void | false;
    onDrag?: (e: MouseEvent, data: { node: HTMLElement; x: number; y: number; deltaX: number; deltaY: number }) => void | false;
    onStop?: (e: MouseEvent, data: { node: HTMLElement; x: number; y: number }) => void | false;
    children: React.ReactNode;
  }

  export default class Draggable extends Component<DraggableProps> {}
}