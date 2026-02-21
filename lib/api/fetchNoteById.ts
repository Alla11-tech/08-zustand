import { AxiosResponse } from "axios";
import { apiClient } from "./apiClient";
import type { Note } from "@/types/note";

export async function fetchNoteById(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await apiClient.get(`/notes/${id}`);
  return response.data;
}