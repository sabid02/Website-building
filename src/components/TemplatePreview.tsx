// components/TemplatePreview.tsx
import React from "react";
import sanitizeHtml from "sanitize-html";

interface TemplatePreviewProps {
  content: string;
  variables?: any;
}

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ content }) => {
  // Sanitize the HTML content to prevent XSS
  const sanitizedContent = sanitizeHtml(content, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["style", "img"]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      "*": ["class", "style"], // Allow class and style attributes for styling
    },
  });

  return (
    <div
      className="w-full h-full min-h-[600px] bg-white"
      dangerouslySetInnerHTML={{ __html: sanitizedContent }}
    />
  );
};

export default TemplatePreview;
