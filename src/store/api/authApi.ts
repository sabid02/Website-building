import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL, TOKEN_KEY } from "../../utils/constants";

export interface User {
  id: number;
  email: string;
  username: string;
}

export interface AuthResponse {
  access: string;
  refresh?: string;
  user: User;
}

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      if (typeof window !== "undefined") {
        const token = localStorage.getItem(TOKEN_KEY);
        if (token) headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    register: builder.mutation<
      AuthResponse,
      Partial<User> & { password: string }
    >({
      query: (body) => ({ url: "register/", method: "POST", body }),
    }),
    login: builder.mutation<
      AuthResponse,
      { username: string; password: string }
    >({
      query: (body) => ({ url: "login/", method: "POST", body }),
    }),
    getProfile: builder.query<User, void>({
      query: () => "profile/",
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation, useGetProfileQuery } =
  authApi;
