"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "@/i18n/client";
import { localizedPath } from "@/i18n/config";

type LocaleLinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & {
  href: string;
};

export default function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const locale = useLocale();
  const path = href.startsWith("http") ? href : localizedPath(locale, href);
  return <NextLink href={path} {...props} />;
}
