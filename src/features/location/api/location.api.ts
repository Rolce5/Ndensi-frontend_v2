import type { components } from "@/generated/schema";
import { apiClient } from "@/libs/client";

type CreateLocationRequest = components["schemas"]["CreateLocationRequest"];
type LocationResponse = components["schemas"]["LocationResponse"];

export type CountryOption = {
  id: string;
  name: string;
  defaultCurrency?: {
    id?: string;
    code?: string;
    name?: string;
    symbol?: string;
  };
};

export async function getCountries(): Promise<CountryOption[]> {
  const response =
    await apiClient.get<
      components["schemas"]["ApiResponseListCountryResponse"]
    >("/countries");

  return (response.data.data ?? []).flatMap((country) =>
    country.id && country.name
      ? [
          {
            id: country.id,
            name: country.name,
            defaultCurrency: country.defaultCurrency,
          },
        ]
      : [],
  );
}

export async function createLocation(
  payload: CreateLocationRequest,
  idempotencyKey: string,
): Promise<LocationResponse & { id: string }> {
  const response = await apiClient.post<
    components["schemas"]["ApiResponseLocationResponse"]
  >("/locations", payload, {
    headers: {
      "Idempotency-Key": idempotencyKey,
    },
  });

  if (!response.data.data?.id) {
    throw new Error("The location response did not include an ID.");
  }

  return { ...response.data.data, id: response.data.data.id };
}
