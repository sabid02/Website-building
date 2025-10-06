"use client";

import React, { useEffect } from "react";
import { notFound } from "next/navigation";
import EnhancedTemplateEditor from "../../../components/EnhancedTemplateEditor";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../../store";
import { fetchTemplates } from "../../../store/slices/templatesSlice";

interface TemplatePageProps {
  params: { id: string };
}

export default function TemplateEditPage({ params }: TemplatePageProps) {
  const templateId = Number(params.id); // use params.id directly

  const dispatch = useDispatch<AppDispatch>();
  const { templates, loading } = useSelector(
    (state: RootState) => state.templates
  );

  const template = templates.find((t) => t.id === templateId);

  useEffect(() => {
    if (templates.length === 0) {
      dispatch(fetchTemplates());
    }
  }, [dispatch, templates.length]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!template) {
    notFound();
  }

  return (
    <EnhancedTemplateEditor
      template={template}
      onSave={(updatedTemplate) => {
        console.log("Saving template:", updatedTemplate);
      }}
    />
  );
}
