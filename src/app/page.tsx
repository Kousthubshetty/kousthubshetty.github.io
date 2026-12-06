"use client";

import { Stack } from "@chakra-ui/react";
import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import FeaturedUpdates from "@/components/FeaturedUpdates";
import Milestones from "@/components/Milestones";

export default function Home() {
  return (
    <PageShell width="1100px" showAssistant={false} sx={{}}>
      <Stack spacing={{ base: "48px", md: "56px" }}>
        <Hero />
        <FeaturedUpdates />
        <Milestones />
      </Stack>
    </PageShell>
  );
}
