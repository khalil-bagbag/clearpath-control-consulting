import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";

import type { Locale } from "./i18n";

export const DEFAULT_PHONE_COUNTRY = "FR";

export function isPhoneCountry(value: string): value is CountryCode {
  return (getCountries() as string[]).includes(value);
}

export type PhoneCountryOption = { country: string; label: string };

/** Every country with its dialling code, named and sorted in the page's language. */
export function phoneCountryOptions(locale: Locale): PhoneCountryOption[] {
  const names = new Intl.DisplayNames([locale], { type: "region" });
  return getCountries()
    .map((country) => ({
      country: country as string,
      label: `${names.of(country) ?? country} (+${getCountryCallingCode(country)})`,
    }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));
}

/** The number in international form (+33612345678), or null when it is not valid for that country. */
export function toInternationalPhone(country: string, phone: string): string | null {
  if (!isPhoneCountry(country)) return null;
  const parsed = parsePhoneNumberFromString(phone, country);
  return parsed?.isValid() ? parsed.number : null;
}

/** The number as people read it (+33 7 55 30 55 49), or null when it is not valid for that country. */
export function formatInternationalPhone(country: string, phone: string): string | null {
  if (!isPhoneCountry(country)) return null;
  const parsed = parsePhoneNumberFromString(phone, country);
  return parsed?.isValid() ? parsed.formatInternational() : null;
}
