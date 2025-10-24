## Editable HTML Poster
A web application that allows users to import, visually edit, and export HTML files within a fixed 720×720 pixel design area. Built with Next.js, TypeScript, and Tailwind CSS.

## Features
✅ Core Features
HTML Import: Upload .html files or paste raw HTML content

Visual Editing: Edit text, images, and layout directly in the workspace

Element Selection: Click to select elements with visual highlighting

Drag & Drop: Reposition elements within the stage

Text Editing: Double-click to edit text content and styles

Image Replacement: Upload new images or change image URLs

Add New Elements: Insert new text blocks and images

Element Deletion: Remove selected elements with confirmation

HTML Export: Download modified HTML with proper metadata

✅ User Interface
Toolbar: Import/export actions and element management

Stage: 720×720 pixel editable canvas

Properties Panel: Contextual editing for selected elements

Element Tree: Hierarchical view of all elements

Status Bar: Current selection and stage information

✅ Advanced Features
Undo/Redo: Full history stack with keyboard shortcuts

## Keyboard Shortcuts:

Delete/Backspace: Delete selected element

Ctrl+Z/Cmd+Z: Undo

Ctrl+Y/Cmd+Shift+Z: Redo

Visual Feedback: Selection outlines and drag states

Boundary Constraints: Elements stay within stage boundaries

## Technology Stack
Framework: Next.js 14 with App Router

Language: TypeScript

Styling: Tailwind CSS

State Management: Zustand

Drag & Drop: Custom implementation (no external dependencies)

HTML Sanitization: Basic sanitization (DOMPurify ready)

## Architecture & SOLID Principles
Single Responsibility Principle
Each component has a single, focused responsibility

Stage.tsx handles rendering and drag interactions

PropertiesPanel.tsx manages element property editing

Toolbar.tsx contains action buttons

ElementTree.tsx displays element hierarchy

## Open/Closed Principle
Extensible element types system

Plugin-based architecture for new element types

Configurable property editors

Liskov Substitution Principle
Consistent PosterElement interface for all element types

Polymorphic rendering based on element type

Interface Segregation
Separate interfaces for different component concerns

Focused props interfaces for each component

Dependency Inversion
Store abstraction via Zustand hooks

Component dependencies injected via props

Mockable services for HTML parsing/serialization

## Project Structure
```
src/
├── app/
│   ├── components/
│   │   ├── Toolbar.tsx          # Main action toolbar
│   │   ├── Stage.tsx            # 720×720 editable canvas
│   │   ├── PropertiesPanel.tsx  # Element property editor
│   │   ├── ElementTree.tsx      # Element hierarchy viewer
│   │   └── ui/
│   │       ├── Button.tsx       # Reusable button component
│   │       └── Input.tsx        # Reusable input component
│   ├── hooks/
│   │   ├── usePosterStore.ts    # Zustand state management
│   │   └── useUndoRedo.ts       # Undo/redo functionality
│   ├── types/
│   │   └── poster.ts            # TypeScript type definitions
│   ├── layout.tsx
│   └── page.tsx                 # Main application component
```


Setup Instructions
Prerequisites
```bash
Node.js 18+

npm or yarn

Installation
Clone the repository

bash
git clone <repository-url>
cd editable-html-poster
Install dependencies

bash
npm install
Run the development server

bash
npm run dev
Open your browser
Navigate to http://localhost:3000

Building for Production
bash
npm run build
npm start

```

Usage Guide
1. Importing HTML
Click "Upload HTML" to select a .html file

Or click "Paste HTML" to paste raw HTML content

The application will parse and render the HTML in the stage

2. Editing Elements
Select: Click any element to select it

Move: Drag selected elements to new positions

Edit Text: Double-click text elements to edit content

Replace Images: Double-click images or use properties panel to change images

Delete: Select element and press Delete or use delete button

3. Adding New Elements
Use "Add Text" to insert new text blocks

Use "Add Image" to insert placeholder images

New elements appear in the center of the stage

4. Modifying Properties
Select any element to see its properties

Edit position, size, colors, fonts, and more

Changes apply immediately to the stage

5. Exporting
Click "Export HTML" to download the modified HTML

Exported file includes metadata and maintains visual fidelity

Example HTML Input
The application supports HTML files with the following structure:
```html
html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Sample Poster</title>
  <style>
    body { margin: 0; padding: 0; }
    .poster {
      width: 720px; height: 720px; position: relative;
      background: #f3f4f6; overflow: hidden; font-family: sans-serif;
    }
    .title {
      position: absolute; top: 80px; left: 40px;
      font-size: 48px; font-weight: bold; color: #111827;
    }
    .subtitle {
      position: absolute; top: 160px; left: 40px;
      font-size: 20px; color: #374151;
    }
    .hero {
      position: absolute; bottom: 0; right: 0; width: 380px; height: 380px;
      object-fit: cover; border-top-left-radius: 16px;
    }
  </style>
</head>
<body>
  <div class="poster">
    <h1 class="title">Summer Sale</h1>
    <p class="subtitle">Up to <strong>50% off</strong> on select items!</p>
    <img class="hero" src="https://images.unsplash.com/photo-1520975922284-7bcd4290b0e1" alt="Model" />
  </div>
</body>
</html>
```

Known Limitations
Current Limitations
CSS Parsing: Basic CSS support - complex stylesheets may not parse perfectly

Nested Elements: Limited support for deeply nested HTML structures

Animation: CSS animations and transitions are not preserved

JavaScript: Script tags are stripped for security

Complex Layouts: Grid and flexbox layouts may not render identically

Browser Compatibility
✅ Chrome 90+

✅ Firefox 88+

✅ Safari 14+

✅ Edge 90+

## Potential Improvements
Short-term Enhancements
Enhanced HTML Parser: Better CSS and nested element support

DOMPurify Integration: Full HTML sanitization

Snapping Guides: Visual alignment aids

Multi-select: Select and manipulate multiple elements

Copy/Paste: Element duplication

Medium-term Features
Template Library: Pre-designed poster templates

Asset Management: Local image storage and management

Collaboration: Real-time multi-user editing

Plugin System: Third-party element types and tools

Long-term Vision
AI Integration: Smart layout suggestions and content generation

Export Formats: PNG, PDF, and social media formats

Version History: Cloud save and version management

Component Library: Reusable design elements

Performance Considerations
Virtual scrolling for large numbers of elements

Debounced property updates

Efficient re-rendering with proper React keys

Lazy loading for image assets

Security Features
Basic HTML sanitization

Script tag removal

Safe URL validation for images

XSS prevention through content filtering

Contributing
Fork the repository

Create a feature branch (git checkout -b feature/amazing-feature)

Commit your changes (git commit -m 'Add amazing feature')

Push to the branch (git push origin feature/amazing-feature)

Open a Pull Request

License
This project is licensed under the MIT License - see the LICENSE file for details.

Support
For support and questions:

Check the known limitations section

Review the example HTML format

Ensure your browser is supported

Check console for any error messages

Acknowledgments
Built with Next.js and Tailwind CSS

Icons from Heroicons

Demo images from Unsplash

Inspired by modern visual editors like Canva and Figma

