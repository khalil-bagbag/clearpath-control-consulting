import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      company: data.company === "" ? null : data.company,
      email: data.email,
      phone: data.phone === "" ? null : data.phone,
      subject: data.subject,
      message: data.message,
    });
    if (error) {
      console.error("contact_submissions insert failed", error);
      throw new Error("L'envoi a échoué.");
    }
    return { ok: true as const };
  });
