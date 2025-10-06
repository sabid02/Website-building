// src/app/templates/page.tsx
import ReduxProvider from "../../components/ReduxProvider";
import TemplateGallery from "../../components/TemplateGallery";

export default function TemplatesPage() {
  return (
    <ReduxProvider>
      <TemplateGallery />
    </ReduxProvider>
  );
}
