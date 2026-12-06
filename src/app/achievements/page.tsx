"use client";

import { Box, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import type { ComponentType } from "react";
import { FiAward, FiBookOpen, FiStar, FiUsers } from "react-icons/fi";
import PageShell from "@/components/PageShell";
import PageTitle from "@/components/PageTitle";
import { siteConfig } from "@/config/site";

const c = siteConfig.colors;

// Badge colours (Chakra *.200 tones) and icons per category.
const categories: Record<string, { rgb: string; icon: ComponentType<{ size?: number }> }> = {
  career: { rgb: "var(--c-purple)", icon: FiStar },
  education: { rgb: "var(--c-orange)", icon: FiBookOpen },
  recognition: { rgb: "var(--c-blue)", icon: FiAward },
  community: { rgb: "var(--c-teal)", icon: FiUsers },
};

const byYear = siteConfig.achievements.reduce<Record<string, typeof siteConfig.achievements>>((acc, a) => {
  (acc[a.year] ??= []).push(a);
  return acc;
}, {});
const years = Object.keys(byYear).sort((a, b) => Number(b) - Number(a));

export default function AchievementsPage() {
  return (
    <PageShell>
      <PageTitle>Achievements</PageTitle>

      <Stack spacing="40px" mt="40px">
        {years.map((year) => (
          <Box as="section" key={year} aria-labelledby={`y-${year}`}>
            <Flex align="center" gap="12px" mb="16px">
              <Heading id={`y-${year}`} as="h2" fontFamily="body" fontSize="20px" fontWeight={800} letterSpacing="-0.02em" color="rgb(var(--fg) / 0.92)">
                {year}
              </Heading>
              <Box flex={1} h="1px" bg="rgb(var(--fg) / 0.08)" />
            </Flex>

            <Stack as="ol" listStyleType="none" spacing="12px">
              {byYear[year].map((a, i, list) => {
                const cat = categories[a.category] ?? categories.recognition;
                const IconC = cat.icon;
                return (
                  <Flex as="li" key={a.title} gap="16px" align="stretch">
                    {/* Icon + connector line */}
                    <Flex direction="column" align="center" w="40px" flexShrink={0}>
                      <Flex
                        w="40px"
                        h="40px"
                        borderRadius="full"
                        align="center"
                        justify="center"
                        bg="rgb(var(--fg) / 0.06)"
                        border="1px solid rgb(var(--fg) / 0.08)"
                        color={c.highlight}
                        mt="6px"
                      >
                        <IconC size={16} />
                      </Flex>
                      {i < list.length - 1 && <Box w="1px" flex={1} bg="rgb(var(--fg) / 0.12)" mb="-18px" />}
                    </Flex>

                    <Flex
                      flex={1}
                      align="center"
                      justify="space-between"
                      gap="12px"
                      bg="rgb(var(--fg) / 0.06)"
                      border="1px solid rgb(var(--fg) / 0.08)"
                      borderRadius="12px"
                      px="16px"
                      py="12px"
                      transition="border-color 0.2s"
                      _hover={{ borderColor: "rgb(var(--fg) / 0.18)" }}
                    >
                      <Box>
                        <Text fontSize="14px" lineHeight="22.75px" color="rgb(var(--fg) / 0.92)">
                          {a.title}
                        </Text>
                        <Text fontSize="12px" color="rgb(var(--fg) / 0.48)">
                          {a.event}
                        </Text>
                      </Box>
                      <Text
                        fontSize="12px"
                        fontWeight={700}
                        lineHeight="18px"
                        textTransform="uppercase"
                        px="4px"
                        borderRadius="2px"
                        flexShrink={0}
                        alignSelf={{ base: "start", md: "center" }}
                        color={`rgb(${cat.rgb})`}
                        bg={`rgb(${cat.rgb} / 0.16)`}
                      >
                        {a.category}
                      </Text>
                    </Flex>
                  </Flex>
                );
              })}
            </Stack>
          </Box>
        ))}
      </Stack>
    </PageShell>
  );
}
