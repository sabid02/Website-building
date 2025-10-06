"use client";

import React, {useState, useEffect, useMemo, useCallback} from "react";
import { Liquid } from "liquidjs";
import { Template } from "../types/template";
import { loadLiquidTemplates } from "../lib/liquidTemplates";
import TemplatePreview from "./TemplatePreview";
import { useDispatch } from "react-redux";
import { createTemplate, updateTemplate } from "@/store/slices/templatesSlice";
import { useSelector } from "react-redux";
import { loginUser } from "../store/slices/authSlice";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import {
  SimpleTemplateEditorProps,
  FieldConfig,
  FieldGroup,
} from "../types/editor";

// Initialize Liquid engine
const liquid = new Liquid();

// Function to load raw liquid file
const loadRawLiquidFile = async (filename: string): Promise<string> => {
  try {
    const response = await fetch(`/templates/${filename}`);
    if (!response.ok) {
      throw new Error(`Failed to load ${filename}`);
    }
    return await response.text();
  } catch (error) {
    console.error(`Error loading ${filename}:`, error);
    return "";
  }
};

const SimpleTemplateEditor: React.FC<SimpleTemplateEditorProps> = ({
  templateId,
}) => {
  const [template, setTemplate] = useState<Template | null>(null);
  const [rawLiquidTemplate, setRawLiquidTemplate] = useState<string>("");
  const [formData, setFormData] = useState<Template| null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(
    new Set()
  );
  const dispatch = useDispatch();

  // Load template on mount
  useEffect(() => {
    const loadTemplate = async () => {
      try {
        setLoading(true);
        const templates = await loadLiquidTemplates();
        const selectedTemplate = templates.find(
          (t) => t.id.toString() === templateId
        );

        if (selectedTemplate) {
          setTemplate(selectedTemplate);

          // Load the RAW liquid template file based on template ID
          let liquidFilename = "";
          if (selectedTemplate.id === -1) liquidFilename = "product.liquid";
          else if (selectedTemplate.id === -2) liquidFilename = "event.liquid";
          else if (selectedTemplate.id === -3)
            liquidFilename = "restaurant.liquid";
          else if (selectedTemplate.id === -4)
            liquidFilename = "template1.liquid";
          else if (selectedTemplate.id === -5)
            liquidFilename = "template2.liquid";
          else if (selectedTemplate.id === -6)
            liquidFilename = "clothes.liquid";

          if (liquidFilename) {
            const rawContent = await loadRawLiquidFile(liquidFilename);
            setRawLiquidTemplate(rawContent);
            console.log(
              "Loaded raw Liquid template:",
              rawContent.substring(0, 200)
            );
          }

          // Initialize formData with template data
          // Ensure styles and variables are properly initialized
          const initialData = {
            ...selectedTemplate,
            styles: selectedTemplate.styles || {},
            variables: selectedTemplate.variables || {},
          };
          setFormData(initialData);
          console.log("Initial form data:", initialData);
          console.log("Variables:", initialData.variables);
          console.log("Styles:", initialData.styles);
        } else {
          setError("Template not found");
        }
      } catch (err) {
        setError("Failed to load template");
        console.error("Error loading template:", err);
      } finally {
        setLoading(false);
      }
    };

    if (templateId) {
      loadTemplate();
    }
  }, [templateId]);

  // Live preview content with memoization for performance
  const previewContent = useMemo(() => {
    if (!rawLiquidTemplate || !formData) {
      console.log("Missing data for preview", {
        hasRaw: !!rawLiquidTemplate,
        hasFormData: !!formData,
      });
      return "";
    }

    try {
      // Flatten the data: merge styles into the root level for Liquid access
      const renderData = {
        ...formData,
        ...(formData.styles || {}),
        ...(formData.variables || {}),
      };

      console.log("Rendering with data:", renderData);

      // Parse and render the raw Liquid template with current form data
      const rendered = liquid.parseAndRenderSync(rawLiquidTemplate, renderData);
      console.log(
        "Rendered preview (first 200 chars):",
        rendered.substring(0, 200)
      );
      return rendered;
    } catch (err) {
      console.error("Error rendering preview:", err);
      return `<div style="color: red; padding: 20px; font-family: sans-serif;">
        <h3>⚠️ Error rendering preview</h3>
        <p>Please check your input values.</p>
        <pre style="background: #f5f5f5; padding: 10px; border-radius: 5px; overflow: auto;">${err}</pre>
      </div>`;
    }
  }, [rawLiquidTemplate, formData]);

  // Handle input changes with immediate state update
  const handleInputChange = useCallback((
      field: string,
      value: string | number,
      fieldType: "basic" | "style" | "variable" | "image"
  ) => {
    setFormData((prev) => {
      if (!prev) return prev;

      const updated = { ...prev };

      switch (fieldType) {
        case "basic":
          if (field === "name" || field === "description" || field === "business_name") {
            (updated[field] as string) = value.toString();
          }
          break;
        case "style":
          if (updated.styles) {
            updated.styles = {
              ...updated.styles,
              [field]: value,
            };
          }
          break;
        case "variable":
        case "image":
          if (updated.variables) {
            updated.variables = {
              ...updated.variables,
              [field]: value.toString(),
            };
          }
          break;
        default:
          break;
      }

      return updated;
    });
  }, []);

  const toggleGroup = (groupTitle: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupTitle)) {
        next.delete(groupTitle);
      } else {
        next.add(groupTitle);
      }
      return next;
    });
  };

  const handleSave = () => {
    if (template) {
      console.log("Saving template:", formData);
      alert("Template saved successfully! ✅");
    }
  };

  // Define field groups - 3 main categories: Basic Info, Design, Text, Images
  const getFieldGroups = (): FieldGroup[] => {
    if (!template) return [];

    // 0. BASIC INFO GROUP - business_name and description
    const basicInfoGroup: FieldGroup = {
      title: "Basic Information",
      icon: "ℹ️",
      fields: [
        {
          name: "business_name",
          label: "Business Name",
          type: "text",
          placeholder: "Enter your business name",
        },
        {
          name: "description",
          label: "Description",
          type: "textarea",
          rows: 3,
          placeholder: "Enter template description",
        },
      ],
    };

    // 1. DESIGN GROUP - All fields from styles object
    const designFields: FieldConfig[] = [];

    if (template.styles) {
      Object.keys(template.styles).forEach((key) => {


        // const value = template.styles[key];

        if (
          key.includes("Color") ||
          key === "backgroundColor" ||
          key === "textColor"
        ) {
          designFields.push({
            name: key,
            label: key
              .replace(/([A-Z])/g, " $1")
              .replace(/^./, (str) => str.toUpperCase()),
            type: "color",
          });
        } else if (key.includes("Size")) {
          designFields.push({
            name: key,
            label:
              key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase()) + " (px)",
            type: "number",
            min: 8,
            max: 100,
            step: 1,
          });
        } else {
          designFields.push({
            name: key,
            label: key
              .replace(/([A-Z])/g, " $1")
              .replace(/^./, (str) => str.toUpperCase()),
            type: "text",
            placeholder: key === "fontFamily" ? "Inter, sans-serif" : undefined,
          });
        }
      });
    }

    const designGroup: FieldGroup = {
      title: "Design & Colors",
      icon: "🎨",
      fields: designFields,
    };

    // 2. TEXT GROUP - All fields from variables object
    const textFields: FieldConfig[] = [];

    if (template.variables) {
      Object.keys(template.variables).forEach((key) => {
        const value = template.variables[key];

        // Skip image/photo/icon/emoji fields for the text section
        if (
          !key.includes("image") &&
          !key.includes("photo") &&
          !key.includes("icon") &&
          !key.includes("emoji")
        ) {
          textFields.push({
            name: key,
            label: key
              .replace(/_/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase()),
            type:
              key.includes("description") ||
              key.includes("bio") ||
              key.includes("excerpt") ||
              key.includes("text") ||
              (typeof value === "string" && value.length > 100)
                ? "textarea"
                : key.includes("email")
                ? "email"
                : key.includes("phone")
                ? "tel"
                : key.includes("url") ||
                  key.includes("website") ||
                  key.includes("link")
                ? "url"
                : "text",
            rows:
              key.includes("description") ||
              key.includes("bio") ||
              key.includes("text")
                ? 3
                : 2,
            placeholder:
              key.includes("url") ||
              key.includes("link") ||
              key.includes("website")
                ? "https://"
                : undefined,
          });
        }
      });
    }

    const textGroup: FieldGroup = {
      title: "Text Content",
      icon: "📝",
      fields: textFields,
    };

    // 3. IMAGES GROUP - All image/photo/icon/emoji fields from variables
    const imageFields: FieldConfig[] = [];

    if (template.variables) {
      Object.keys(template.variables).forEach((key) => {
        // Include image/photo/icon/emoji fields
        if (
          key.includes("image") ||
          key.includes("photo") ||
          key.includes("icon") ||
          key.includes("emoji")
        ) {
          imageFields.push({
            name: key,
            label: key
              .replace(/_/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase()),
            type: "text", // For now, text input for image URLs or emojis
            placeholder: key.includes("emoji")
              ? "Enter emoji (e.g., 🚀)"
              : "Enter image URL",
          });
        }
      });
    }

    // Add a static image field for future use
    if (imageFields.length === 0) {
      imageFields.push({
        name: "placeholder_image",
        label: "Main Image (Coming Soon)",
        type: "text",
        placeholder: "Image upload feature coming soon...",
      });
    }

    const imagesGroup: FieldGroup = {
      title: "Images & Icons",
      icon: "🖼️",
      fields: imageFields,
    };

    // Return all groups
    return [basicInfoGroup, designGroup, textGroup, imagesGroup].filter(
      (group) => group.fields.length > 0
    );
  };



  const renderField = (
    field: FieldConfig,
    fieldType: "basic" | "style" | "variable" | "image" = "variable"
  ) => {
    let value = "";

    if (fieldType === "basic") {
      if (formData) {
        value = (formData[field.name ] as string) ?? "";
      }
    } else if (fieldType === "style") {
      value = (formData && formData.styles?.[field.name] as string)  ?? "";
    } else {
      // For variables, check both the root level and variables object
      value =  (formData &&  formData.variables?.[field.name] as string) ?? "";
    }

    const baseInputClass =
      "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 bg-white";

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            value={value}
            onChange={(e) =>
              handleInputChange(field.name, e.target.value, fieldType)
            }
            className={`${baseInputClass} resize-none`}
            rows={field.rows || 3}
            placeholder={field.placeholder}
          />
        );
      case "color":
        return (
          <div className="flex gap-2 items-center">
            <input
              type="color"
              value={value}
              onChange={(e) =>
                handleInputChange(field.name, e.target.value, fieldType)
              }
              className="h-10 w-20 border border-gray-300 rounded-lg cursor-pointer"
            />
            <input
              type="text"
              value={value}
              onChange={(e) =>
                handleInputChange(field.name, e.target.value, fieldType)
              }
              className={`${baseInputClass} flex-1 font-mono text-sm`}
              placeholder="#000000"
            />
          </div>
        );
      case "number":
        return (
          <input
            type="number"
            value={value}
            onChange={(e) =>
              handleInputChange(
                field.name,
                parseInt(e.target.value) || 0,
                fieldType
              )
            }
            className={baseInputClass}
            min={field.min}
            max={field.max}
            step={field.step}
          />
        );
      default:
        return (
          <input
            type={field.type}
            value={value}
            onChange={(e) =>
              handleInputChange(field.name, e.target.value, fieldType)
            }
            className={baseInputClass}
            placeholder={field.placeholder}
          />
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading template...</p>
        </div>
      </div>
    );
  }

  if (error || !template) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center p-8 bg-red-50 rounded-lg">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error</h2>
          <p className="text-red-700 mb-4">{error || "Template not found"}</p>
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  const fieldGroups = getFieldGroups();

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {template.name}
              </h1>
              <p className="text-gray-600 mt-1">{template.description}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <span>💾</span>
                <span>Save Template</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor and Preview Side by Side */}
      <div className="flex-1 flex overflow-hidden">
        {/* Form Editor */}
        <div className="w-120 flex flex-col border-r border-gray-200 bg-white">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 px-6 py-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span>✏️</span>
              <span>Customize Your Template</span>
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Edit fields below to see live changes in the preview →
            </p>
          </div>
          <div className="flex-1 overflow-auto">
            <div className="p-6 space-y-4">
              {fieldGroups.map((group) => (
                <div
                  key={group.title}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => toggleGroup(group.title)}
                    className="w-full px-5 py-4 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{group.icon}</span>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {group.title}
                      </h4>
                      <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-full">
                        {group.fields.length} fields
                      </span>
                    </div>
                    <span className="text-gray-400 text-xl">
                      {collapsedGroups.has(group.title) ? "▼" : "▲"}
                    </span>
                  </button>
                  {!collapsedGroups.has(group.title) && (
                    <div className="p-5 space-y-4 bg-white">
                      {group.fields.map((field) => (
                        <div key={field.name}>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {field.label}
                          </label>
                          {renderField(
                            field,
                            group.title === "Basic Information"
                              ? "basic"
                              : group.title === "Design & Colors"
                              ? "style"
                              : group.title === "Images & Icons"
                              ? "image"
                              : "variable"
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="w-full flex flex-col">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200 px-6 py-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span>👁️</span>
              <span>Live Preview</span>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Button href="/preview">▶️ Watch Demo</Button>
              </div>
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Changes appear instantly as you type
            </p>
          </div>
          <div className="flex-1 overflow-auto bg-gray-100 p-6">
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <TemplatePreview content={previewContent} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleTemplateEditor;
