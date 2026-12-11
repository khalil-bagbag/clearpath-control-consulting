import { createFileRoute } from "@tanstack/react-router";

import {
  ServiceDetailPage,
  ServiceError,
  ServiceNotFound,
} from "@/components/pages/service-detail-page";
import { loadService, serviceHead, validateItemSearch } from "@/lib/service-route";

export const Route = createFileRoute("/en/services/$slug")({
  validateSearch: validateItemSearch,
  loader: ({ params }) => loadService("en", params.slug),
  head: ({ loaderData }) => serviceHead("en", loaderData),
  component: ServiceRoute,
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceError,
});

function ServiceRoute() {
  const { service } = Route.useLoaderData();
  const { item } = Route.useSearch();
  return <ServiceDetailPage service={service} open={item} />;
}
