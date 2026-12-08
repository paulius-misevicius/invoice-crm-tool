const API_BASE_URL = "https://localhost:7083/api";

export const apiFetch = async <T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> => {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, options);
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
