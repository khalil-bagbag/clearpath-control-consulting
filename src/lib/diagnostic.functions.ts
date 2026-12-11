import { createServerFn } from "@tanstack/react-start";

import { diagnosticInputSchema } from "./diagnostic-schema";
import { recommendServices } from "./diagnostic.server";

export const getDiagnostic = createServerFn({ method: "POST" })
  .inputValidator((d) => diagnosticInputSchema.parse(d))
  .handler(async ({ data }) => recommendServices(data.description, data.locale));
