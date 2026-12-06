"use client";

import { Text } from "@chakra-ui/react";
import PageShell from "@/components/PageShell";
import PageTitle from "@/components/PageTitle";
import Skills from "@/components/Skills";
import { siteConfig } from "@/config/site";

const page = siteConfig.pages.skills;

export default function SkillsPage() {
  return (
    <PageShell width="806px" px={{ base: "34px", md: "16px" }}>
      <PageTitle>{page.title}</PageTitle>
      <Text mt="16px" fontSize="18px" lineHeight="27px" color="rgb(var(--fg) / 0.48)">
        {page.intro}
      </Text>
      <Skills />
    </PageShell>
  );
}
