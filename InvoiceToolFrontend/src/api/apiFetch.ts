import type { QueryParams } from "../types";
import { getTimeZone, paramsToArray } from "../utils";

const API_BASE_URL = "https://localhost:7083/api";

export const apiFetch = async <T>(
  endpoint: string,
  params?: QueryParams,
  options?: RequestInit,
): Promise<T> => {
  let response: Response;
  try {
    const paramArray = params ? paramsToArray(params) : {};
    const queryParams = new URLSearchParams(paramArray);

    response = await fetch(`${API_BASE_URL}${endpoint}?${queryParams}`, {
      headers: {
        "Time-Zone": getTimeZone(),
      },
      ...options,
    });
  } catch {
    throw new Error();
  }

  if (!response.ok) {
    throw new Error();
  }

  let body: T;

  try {
    body = await response.json();
  } catch {
    throw new Error();
  }

  return body as T;
};
