// components/VariableEditor.tsx (unchanged, but included for completeness)
import React from "react";

interface VariableEditorProps {
  variables: Record<string, string>;
  onChange: (updated: Record<string, string>) => void;
}

const VariableEditor: React.FC<VariableEditorProps> = ({
  variables,
  onChange,
}) => {
  const handleChange = (key: string, value: string) => {
    onChange({ ...variables, [key]: value });
  };

  return (
    <div>
      <h4>Edit Variables</h4>
      {Object.keys(variables).map((key) => (
        <div key={key}>
          <label>{key}</label>
          <input
            type="text"
            value={variables[key]}
            onChange={(e) => handleChange(key, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
};

export default VariableEditor;
