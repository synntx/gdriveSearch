import axios from "axios";
// @ts-expect-error AxiosResponse
import { AxiosResponse } from "axios";

const API_URL = "http://localhost:3001";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export interface UserInfo {
  id?: string;
  email?: string;
  name?: string;
  picture?: string;
}

export interface AuthStatus {
  authenticated: boolean;
  user: UserInfo | null;
}

export interface FileInfo {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
  size: number;
}

export interface SearchResult {
  score: number;
  fileId: string;
  fileName: string;
  driveLink: string;
}

export interface IngestResultData {
  processed: number;
  successful: number;
  failed: number;
}

export const loginWithGoogle = () => {
  window.location.href = `${API_URL}/auth/google`;
};

export const checkAuthStatus = async (): Promise<AuthStatus> => {
  try {
    const response = await api.get<
      AxiosResponse<{ authenticated: boolean; user: UserInfo | null }>
    >("/status");
    return {
      authenticated: response.data.authenticated,
      user: response.data.user ?? null,
    };
  } catch (error) {
    console.error("Error checking auth status:", error);
    return { authenticated: false, user: null };
  }
};

export const logout = async (): Promise<void> => {
  try {
    await api.post("/auth/logout");
  } catch (error) {
    console.error("Error during logout:", error);
  }
};

export const getTextFiles = async (): Promise<FileInfo[]> => {
  const response = await api.get<AxiosResponse<FileInfo[]>>("/drive/files");
  return response.data.files || [];
};

export const ingestFiles = async (): Promise<IngestResultData> => {
  const response = await api.post("/ingest");
  return response.data;
};

export const searchFiles = async (query: string): Promise<SearchResult[]> => {
  const response = await api.get<AxiosResponse<SearchResult[]>>("/search", {
    params: { query },
  });
  return response.data.results || [];
};
