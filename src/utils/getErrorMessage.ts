
import { ApiError } from "@/libs/client";

export function getErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
): string {
  if (error instanceof Error) {
    const apiError = error as ApiError;

    const fieldErrors = Object.values(
      apiError.fieldErrors ?? {},
    ).flat();

    if (fieldErrors.length > 0) {
      return fieldErrors.join('\n');
    }

    return apiError.message || fallback;
  }

  return fallback;
}