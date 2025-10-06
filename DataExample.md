{
"colors": {
"primary": "#FF5733",
"secondary": "#333333",
"background": "#FFFFFF",
"header": "#222222"
},
"fonts": {
"font_family": "Arial",
"font_size": 14,
"header_size": 18,
"button_size": 16
},
"layout": {
"header_height": 100,
"footer_height": 50,
"sidebar_width": 250,
"card_border_radius": 10
},
"images": {
"logo_url": "https://example.com/logo.png",
"background_image_url": "https://example.com/bg.jpg"
}
}

url paths:
http://127.0.0.1:8000/api/templates/
http://127.0.0.1:8000/api/tenants/

"C:\Program Files\PostgreSQL\15\bin\pg_ctl.exe" start -D "C:\Program Files\PostgreSQL\15\data" -l "C:\Program Files\PostgreSQL\15\data\logfile.txt"

/src
├─ /api
│ └─ templatesApi.ts # Axios calls to Django API
├─ /components
│ ├─ TemplateList.tsx # List all user templates
│ ├─ TemplateEditor.tsx # Editor for Liquid content + styles
│ ├─ TemplatePreview.tsx # Live preview of Liquid template with variables
│ └─ VariableEditor.tsx # Optional: lets user edit Liquid variables
├─ /pages
│ └─ /templates
│ ├─ index.tsx # Template store / list page
│ └─ [id].tsx # Edit page for single template
├─ /redux
│ ├─ store.ts # Redux store setup
│ └─ /slices
│ └─ templatesSlice.ts # Templates state + actions (with thunk)
└─ /templates # Raw Liquid template files
├─ template1.liquid
├─ template2.liquid
└─ template3.liquid
