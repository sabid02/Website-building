export interface SimpleTemplateEditorProps {
  templateId?: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: "text" | "textarea" | "color" | "number" | "url" | "email" | "tel";
  placeholder?: string;
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
}

export interface FieldGroup {
  title: string;
  icon: string;
  fields: FieldConfig[];
  collapsed?: boolean;
}
