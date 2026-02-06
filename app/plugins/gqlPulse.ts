import type { RequestInitExtended, Variables } from "graphql-request";

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  const client = useGqlPulseClient("default");

  const requestMiddleware = async (
    request: RequestInitExtended<Variables>,
  ) => ({
    ...request,
    headers: {
      ...request.headers,
      Authorization: `Bearer ${config.githubToken}`,
    },
  });

  if (client != null) {
    client.requestConfig.requestMiddleware = requestMiddleware;
  }
});
