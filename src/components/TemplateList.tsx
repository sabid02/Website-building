// src/components/TemplateList.tsx
"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { fetchTemplates } from "../store/slices/templatesSlice";
import { useRouter } from "next/navigation";
import Button from "./Button";

const TemplateList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { templates, loading, error } = useSelector(
    (state: RootState) => state.templates
  );

  useEffect(() => {
    dispatch(fetchTemplates());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold">Your Templates</h2>
      <Button href="/create-template">🚀 Start Building Now</Button>
      <ul className="mt-4">
        {templates.map((t) => (
          <li key={t.id} style={{ marginBottom: "1rem" }}>
            <button
              onClick={() => router.push(`/create-template/${t.id}`)}
              className="text-blue-600 hover:underline"
            >
              {t.business_name || t.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TemplateList;
