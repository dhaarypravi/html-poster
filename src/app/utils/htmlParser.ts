import { PosterElement } from '../types/poster';

export const parseHTMLToElements = (html: string): PosterElement[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const body = doc.body;
  
  const extractElements = (element: Element, parentStyles: Record<string, string> = {}): PosterElement[] => {
    const elements: PosterElement[] = [];
    
    // Skip script, style, and meta tags
    if (element.tagName.toLowerCase() === 'script' || 
        element.tagName.toLowerCase() === 'style' ||
        element.tagName.toLowerCase() === 'meta') {
      return elements;
    }

    // Get computed styles
    const styles: Record<string, string> = { ...parentStyles };
    const computedStyle = window.getComputedStyle(element);
    
    // Extract relevant styles
    const styleProps = [
      'position', 'top', 'left', 'width', 'height', 'fontSize', 'color',
      'fontWeight', 'fontFamily', 'backgroundColor', 'border', 'margin', 'padding'
    ];
    
    styleProps.forEach(prop => {
      const value = computedStyle.getPropertyValue(prop);
      if (value && value !== 'none' && value !== 'auto') {
        styles[prop] = value;
      }
    });

    // Create poster element
    const posterElement: PosterElement = {
      id: `element-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: element.tagName.toLowerCase() === 'img' ? 'image' : 'text',
      tagName: element.tagName.toLowerCase(),
      content: element.textContent?.trim() || '',
      attributes: {},
      styles,
      position: {
        x: parseInt(styles.left || '0'),
        y: parseInt(styles.top || '0'),
      },
      size: {
        width: parseInt(styles.width || '100'),
        height: parseInt(styles.height || '50'),
      },
    };

    // Extract attributes
    Array.from(element.attributes).forEach(attr => {
      if (attr.name !== 'style' && attr.name !== 'class') {
        posterElement.attributes[attr.name] = attr.value;
      }
    });

    elements.push(posterElement);

    // Process children
    Array.from(element.children).forEach(child => {
      elements.push(...extractElements(child, styles));
    });

    return elements;
  };

  return extractElements(body);
};

export const serializeElementsToHTML = (elements: PosterElement[], stageSize: { width: number; height: number }): string => {
  const elementsHTML = elements.map(element => {
    const styleString = Object.entries(element.styles)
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
  }).join('\n');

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
    }
    .poster-container {
      width: ${stageSize.width}px;
      height: ${stageSize.height}px;
      position: relative;
      overflow: hidden;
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