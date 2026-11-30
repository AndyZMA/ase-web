
import { createClient } from "@sanity/client";
import { sanityConfig } from "./config";

export const sanityClient = createClient(sanityConfig);

export async function sanityFetch<T>(
  query: string,
  params: Record<string, string> = {}
): Promise<T> {
  return sanityClient.fetch<T>(query, params);
}
