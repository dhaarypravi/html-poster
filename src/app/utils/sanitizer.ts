import DOMPurify from 'dompurify';

export const sanitizeHTML = (html: string): string => {
  // Configure DOMPurify
  const config = {
    ALLOWED_TAGS: [
      'div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span', 'img',
      'br', 'strong', 'em', 'u', 's', 'ul', 'ol', 'li', 'a'
    ],
    ALLOWED_ATTR: [
      'style', 'class', 'id', 'src', 'alt', 'width', 'height', 'href', 'target'
    ],
  };

  return DOMPurify.sanitize(html, config);
};