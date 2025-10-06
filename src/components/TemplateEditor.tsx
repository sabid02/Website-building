// src/components/TemplateEditor.tsx
"use client";

import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import TemplatePreview from "./TemplatePreview";
import { Template, Styles } from "../types/template";
import { createTemplate, updateTemplate } from "../store/slices/templatesSlice";
import { AppDispatch } from "../store";

interface TemplateEditorProps {
  template: Template;
  onSave?: (updatedTemplate: Template) => void;
}

const TemplateEditor: React.FC<TemplateEditorProps> = ({
  template,
  onSave,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [content, setContent] = useState(template.content);
  const [styles, setStyles] = useState<Styles>(template.styles);
  const [variables, setVariables] = useState({
    business_name: template.business_name,
    description: template.description,
  });

  useEffect(() => {
    setContent(template.content);
    setStyles(template.styles);
    setVariables({
      business_name: template.business_name,
      description: template.description,
    });
  }, [template]);

  const handleSave = () => {
    const updatedTemplate: Template = {
      ...template,
      content,
      styles,
      business_name: variables.business_name,
      description: variables.description,
    };
    if (template.id) {
      dispatch(updateTemplate(updatedTemplate));
    } else {
      dispatch(createTemplate(updatedTemplate));
    }
    if (onSave) {
      onSave(updatedTemplate);
    }
  };

  return (
    <div className="flex gap-8 w-full">
      <div className="flex-1 flex flex-col gap-2">
        <h2 className="font-bold">Edit Content</h2>
        <textarea
          style={{ width: "100%", height: "300px" }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <h2 className="font-bold">Edit Variables</h2>
        <input
          type="text"
          placeholder="Business Name"
          value={variables.business_name}
          onChange={(e) =>
            setVariables({ ...variables, business_name: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Description"
          value={variables.description}
          onChange={(e) =>
            setVariables({ ...variables, description: e.target.value })
          }
        />
        <h2 className="font-bold">Edit Styles</h2>
        <input
          type="text"
          placeholder="Font Family"
          value={styles.fontFamily}
          onChange={(e) => setStyles({ ...styles, fontFamily: e.target.value })}
        />
        <input
          type="color"
          value={styles.backgroundColor}
          onChange={(e) =>
            setStyles({ ...styles, backgroundColor: e.target.value })
          }
        />
        <input
          type="color"
          value={styles.textColor}
          onChange={(e) => setStyles({ ...styles, textColor: e.target.value })}
        />
        <input
          type="number"
          placeholder="Heading Size"
          value={styles.headingSize}
          onChange={(e) =>
            setStyles({ ...styles, headingSize: Number(e.target.value) })
          }
        />
        <input
          type="number"
          placeholder="Paragraph Size"
          value={styles.paragraphSize}
          onChange={(e) =>
            setStyles({ ...styles, paragraphSize: Number(e.target.value) })
          }
        />
        <button
          onClick={handleSave}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Save Template
        </button>
      </div>
      <div className="flex-1">
        <h2 className="font-bold">Live Preview</h2>
        <TemplatePreview
          content={content}
          variables={{ ...variables, styles }}
        />
      </div>
    </div>
  );
};

export default TemplateEditor;
