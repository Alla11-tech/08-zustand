import { AxiosResponse } from "axios";
import { apiClient } from "./apiClient";
import type { Note, NoteTag } from "@/types/note";

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
  tag?: NoteTag;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes(
  params: FetchNotesParams
): Promise<FetchNotesResponse> {
  const response: AxiosResponse<FetchNotesResponse> = await apiClient.get(
    "/notes",
    {
      params: {
        page: params.page,
        perPage: params.perPage,
        search: params.search?.trim() || undefined,
        tag: params.tag || undefined,
      },
    }
  );
  return response.data;
}