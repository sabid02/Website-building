"use client";

import React, { useState } from "react";
import { Template } from "../types/template";
import { loadLiquidTemplates } from "../lib/liquidTemplates";
import { useRouter } from "next/navigation";

const TemplateGallery: React.FC = () => {
  const router = useRouter();
  const [liquidTemplates, setLiquidTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    const loadTemplates = async () => {
      try {
        setLoading(true);
        const templates = await loadLiquidTemplates();
        setLiquidTemplates(templates);
        setError(null);
      } catch (err) {
        setError("Failed to load templates");
        console.error("Error loading templates:", err);
      } finally {
        setLoading(false);
      }
    };

    loadTemplates();
  }, []);

  const handleEditTemplate = (template: Template) => {
    // Navigate to edit template page with the template data
    router.push(`/create-template?templateId=${template.id}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-4">Error: {error}</div>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Liquid Template Gallery
          </h1>
          <p className="text-gray-600 mt-2">
            Choose and customize your liquid templates
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-emerald-600">
              {liquidTemplates.length}
            </div>
            <div className="text-gray-600">Available Templates</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-blue-600">💧</div>
            <div className="text-gray-600">Liquid Templates</div>
          </div>
        </div>
      </div>

      {/* Template Grid */}
      {liquidTemplates.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">💧</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No liquid templates found
          </h3>
          <p className="text-gray-600 mb-6">
            Please check that the template files are in the public/templates
            directory
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Liquid Templates */}
          {liquidTemplates.map((template) => {
            const category = {
              id: "liquid",
              name: "Liquid Template",
              icon: "💧",
              color: "#10b981",
            };

            return (
              <div
                key={`liquid-${template.id}`}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group"
              >
                {/* Template Preview */}
                <div
                  className="h-48 relative overflow-hidden cursor-pointer"
                  onClick={() => handleEditTemplate(template)}
                  style={{
                    background: `linear-gradient(135deg, ${
                      template.styles?.backgroundColor || "#10b981"
                    } 0%, ${template.styles?.accentColor || "#059669"} 100%)`,
                  }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">{category.icon}</div>
                      <div className="text-lg font-semibold">
                        {template.name || "Liquid Template"}
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span
                      className="px-2 py-1 rounded-full text-xs font-medium text-white"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.name}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="bg-white bg-opacity-90 text-gray-900 px-4 py-2 rounded-lg font-medium">
                        Edit Template
                      </div>
                    </div>
                  </div>
                </div>

                {/* Template Info */}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {template.business_name ||
                        template.name ||
                        "Liquid Template"}
                    </h3>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleEditTemplate(template)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Edit"
                      >
                        ✏️
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {template.description ||
                      "Liquid template with dynamic content"}
                  </p>

                  {/* Template Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      Liquid
                    </span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                      Dynamic
                    </span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                      Customizable
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>Liquid Template</span>
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Ready
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TemplateGallery;
