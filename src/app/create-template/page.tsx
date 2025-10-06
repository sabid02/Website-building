// src/app/create-template/page.tsx
"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import SimpleTemplateEditor from "../../components/SimpleTemplateEditor";

export default function CreateTemplatePage() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get("templateId");

  if (!templateId) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-4">No template selected</div>
        <button
          onClick={() => window.history.back()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Go Back to Templates
        </button>
      </div>
    );
  }

  return <SimpleTemplateEditor templateId={templateId as string} />;
}
