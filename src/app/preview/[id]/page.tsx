// pages/previews/page.tsx
"use client";

import React, { useState } from "react";
import TemplatePreview from "../../../components/TemplatePreview"; // adjust path if needed

const PreviewPage = () => {
  // assume this is your HTML/Liquid content already rendered as string or JSX
  const [previewContent, setPreviewContent] = useState(
    "<p>Your template content here</p>"
  );

  return (
    <div className="w-full flex flex-col h-screen">
      {/* Preview Area */}
      <div className="flex-1 overflow-auto bg-gray-100 p-6">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <TemplatePreview content={previewContent} />
        </div>
      </div>
    </div>
  );
};

export default PreviewPage;
