// src/store/slices/templatesSlice.ts
import { AnyAction } from "redux";
import { ThunkAction } from "redux-thunk";
import { RootState } from "../index";
import { Template } from "../../types/template";

interface TemplateState {
  templates: Template[];
  loading: boolean;
  error: string | null;
}

const initialState: TemplateState = {
  templates: [],
  loading: false,
  error: null,
};

const API_BASE_URL = "http://localhost:8000/api/templates/";

const getAuthHeader = (token?: string): Record<string, string> => {
  return token
    ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }
    : { "Content-Type": "application/json" };
};

export default function templatesReducer(
  state = initialState,
  action: AnyAction
): TemplateState {
  switch (action.type) {
    case "templates/fetchStart":
      return { ...state, loading: true, error: null };
    case "templates/fetchSuccess":
      return { ...state, loading: false, templates: action.payload };
    case "templates/fetchError":
      return { ...state, loading: false, error: action.payload };
    case "templates/createSuccess":
      return { ...state, templates: [...state.templates, action.payload] };
    case "templates/updateSuccess":
      return {
        ...state,
        templates: state.templates.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case "templates/deleteSuccess":
      return {
        ...state,
        templates: state.templates.filter((t) => t.id !== action.payload),
      };
    default:
      return state;
  }
}

export const fetchTemplates =
  (): ThunkAction<void, RootState, unknown, AnyAction> => async (dispatch) => {
    dispatch({ type: "templates/fetchStart" });
    try {
      const token = localStorage.getItem("access"); // ✅ get token here
      if (!token) throw new Error("No access token. Please log in.");

      const res = await fetch(API_BASE_URL, { headers: getAuthHeader(token) });
      if (!res.ok) throw new Error(`Failed to fetch templates: ${res.status}`);
      const data = await res.json();
      dispatch({ type: "templates/fetchSuccess", payload: data });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      dispatch({ type: "templates/fetchError", payload: errorMessage });
    }
  };

export const createTemplate =
  (
    template: Partial<Template>
  ): ThunkAction<void, RootState, unknown, AnyAction> =>
  async (dispatch) => {
    try {
      const token = localStorage.getItem("access");
      if (!token) throw new Error("No access token. Please log in.");

      const res = await fetch(API_BASE_URL, {
        method: "POST",
        headers: getAuthHeader(token),
        body: JSON.stringify(template),
      });
      if (!res.ok) throw new Error("Failed to create template");
      const data = await res.json();
      dispatch({ type: "templates/createSuccess", payload: data });
    } catch (err) {
      console.error(err);
    }
  };

export const updateTemplate =
  (
    template: Template,
    token?: string
  ): ThunkAction<void, RootState, unknown, AnyAction> =>
  async (dispatch) => {
    try {
      const res = await fetch(`${API_BASE_URL}${template.id}/`, {
        method: "PUT",
        headers: getAuthHeader(token),
        body: JSON.stringify(template),
      });
      if (!res.ok) throw new Error("Failed to update template");
      const data = await res.json();
      dispatch({ type: "templates/updateSuccess", payload: data });
    } catch (err) {
      console.error(err);
    }
  };

export const deleteTemplate =
  (
    id: number,
    token?: string
  ): ThunkAction<void, RootState, unknown, AnyAction> =>
  async (dispatch) => {
    try {
      const res = await fetch(`${API_BASE_URL}${id}/`, {
        method: "DELETE",
        headers: getAuthHeader(token),
      });
      if (!res.ok) throw new Error("Failed to delete template");
      dispatch({ type: "templates/deleteSuccess", payload: id });
    } catch (err) {
      console.error(err);
    }
  };
