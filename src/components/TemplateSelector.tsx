"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { TEMPLATE_PRESETS, TEMPLATE_CATEGORIES } from "../data/templatePresets";
import { Template } from "../types/template";

interface TemplateSelectorProps {
  onSelectTemplate: (template: Template) => void;
  onClose: () => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  onSelectTemplate,
  onClose,
}) => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredTemplates =
    selectedCategory === "all"
      ? Object.entries(TEMPLATE_PRESETS)
      : Object.entries(TEMPLATE_PRESETS).filter(
          ([key]) => key === selectedCategory
        );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Choose a Template
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>
          <p className="text-gray-600 mt-2">
            Select a template to get started. You can customize everything
            later.
          </p>
        </div>

        <div className="p-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All Templates
            </button>
            {TEMPLATE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <span>{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* Template Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map(([key, template]) => {
              const category = TEMPLATE_CATEGORIES.find(
                (cat) => cat.id === key
              );
              return (
                <div
                  key={key}
                  className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                  onClick={() => {
                    console.log("Template clicked:", template); // Debug log
                    // Navigate to create template page with template type
                    router.push(`/create-template?type=${key}`);
                  }}
                >
                  {/* Template Preview */}
                  <div
                    className="h-48 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${template.styles.backgroundColor} 0%, ${template.styles.accentColor} 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-4xl mb-2">{category?.icon}</div>
                        <div className="text-lg font-semibold">
                          {template.name}
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span
                        className="px-2 py-1 rounded-full text-xs font-medium text-white"
                        style={{ backgroundColor: category?.color }}
                      >
                        {category?.name}
                      </span>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {template.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {category?.description}
                    </p>

                    {/* Template Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {key === "product" && (
                        <>
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                            Product Showcase
                          </span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                            Features
                          </span>
                          <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                            Pricing
                          </span>
                        </>
                      )}
                      {key === "business" && (
                        <>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                            Services
                          </span>
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                            About
                          </span>
                          <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">
                            Contact
                          </span>
                        </>
                      )}
                      {key === "portfolio" && (
                        <>
                          <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                            Portfolio
                          </span>
                          <span className="px-2 py-1 bg-pink-100 text-pink-800 text-xs rounded">
                            Blog
                          </span>
                          <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded">
                            Skills
                          </span>
                        </>
                      )}
                    </div>

                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors group-hover:bg-blue-700">
                      Use This Template
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelector;
