import type { QueryParams } from "../types";
import { getTimeZone, paramsToArray } from "../utils";

const API_BASE_URL = "https://localhost:7083/api";

export const apiFetch = async <T>(
  endpoint: string,
  params?: QueryParams,
  options?: RequestInit,
  responseType: "json" | "blob" = "json",
): Promise<T> => {
  let response: Response;
  try {
    const paramArray = params ? paramsToArray(params) : {};
    const queryParams = new URLSearchParams(paramArray);

    response = await fetch(`${API_BASE_URL}${endpoint}?${queryParams}`, {
      ...options,
      headers: {
        ...options?.headers,
        "Time-Zone": getTimeZone(),
      },
    });
  } catch {
    throw new Error("Network error");
  }

  if (!response.ok) {
    throw new Error("Request failed");
  }

  let body: T;

  try {
    body =
      responseType === "blob" ? await response.blob() : await response.json();
  } catch {
    throw new Error();
  }

  return body as T;
};
