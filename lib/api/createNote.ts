import { AxiosResponse } from "axios";
import { apiClient } from "./apiClient";
import type { Note, CreateNotePayload } from "@/types/note";

export async function createNote(
  payload: CreateNotePayload
): Promise<Note> {
  const response: AxiosResponse<Note> = await apiClient.post("/notes", payload);
  return response.data;
}