"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { localePath } from "@/lib/i18n/paths";

/**
 * Internal link that automatically adds the /en prefix when the current
 * locale is English. Myanmar (default) URLs stay unprefixed.
 */
export function LocaleLink({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const { locale } = useI18n();
  const resolved = typeof href === "string" ? localePath(locale, href) : href;
  return <NextLink href={resolved} {...rest} />;
}
