"use client";

import { Box, Flex, Heading, HStack, SimpleGrid, Stack, Text, Wrap } from "@chakra-ui/react";
import type { ComponentType, ReactNode } from "react";
import { FiAward, FiGlobe } from "react-icons/fi";
import { SiCoursera, SiHackerrank, SiUdemy } from "react-icons/si";
import PageShell from "@/components/PageShell";
import PageTitle from "@/components/PageTitle";
import { siteConfig } from "@/config/site";

const c = siteConfig.colors;

const issuerIcons: Record<string, ComponentType<{ size?: number }>> = {
  Coursera: SiCoursera,
  Udemy: SiUdemy,
  HackerRank: SiHackerrank,
};

function SectionHeading({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <HStack spacing="12px" mt="48px" mb="24px" align="center">
      <Heading
        as="h2"
        fontSize={{ base: "28px", md: "36px" }}
        fontWeight={700}
        lineHeight="1.2"
        pb="6px"
        borderBottom="2px solid rgb(var(--fg) / 0.5)"
      >
        {children}
      </Heading>
      <Box fontSize="24px" aria-hidden>
        {icon}
      </Box>
    </HStack>
  );
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

type CardProps = {
  name: string;
  role: string;
  period?: string;
  tags?: string[];
  points: string[];
  current?: boolean;
};

function TimelineCard({ name, role, period, tags, points, current }: CardProps) {
  return (
    <Box
      bg="rgb(var(--fg) / 0.04)"
      border="1px solid rgb(var(--fg) / 0.08)"
      borderLeft={current ? `3px solid ${c.highlight}` : "1px solid rgb(var(--fg) / 0.08)"}
      borderRadius="12px"
      p="20px"
      ml={{ base: 0, md: "24px" }}
      transition="border-color 0.2s, transform 0.2s"
      _hover={{ borderColor: "rgb(var(--fg) / 0.16)" }}
    >
      <Flex gap={{ base: "14px", md: "16px" }}>
        {/* Logo placeholder: company initials on a white tile */}
        <Flex
          w={{ base: "40px", md: "56px" }}
          h={{ base: "40px", md: "56px" }}
          flexShrink={0}
          bg="white"
          color="#1A202C"
          borderRadius="8px"
          align="center"
          justify="center"
          fontFamily="heading"
          fontWeight={700}
          fontSize={{ base: "15px", md: "20px" }}
          aria-hidden
        >
          {initialsOf(name)}
        </Flex>

        <Box flex={1} minW={0}>
          <Flex justify="space-between" align="start" gap="12px" wrap="wrap">
            <Box>
              <Heading as="h3" fontSize="18px" fontWeight={700} lineHeight="21.6px">
                {name}
              </Heading>
              <Text fontSize="14px" fontWeight={500} lineHeight="21px" color={c.highlight} mt="2px">
                {role}
              </Text>
            </Box>
            {period && (
              <Text
                fontSize="12px"
                fontWeight={500}
                textTransform="uppercase"
                color="rgb(var(--tag))"
                bg="rgb(var(--tag) / 0.16)"
                borderRadius="6px"
                px="8px"
                py="4px"
              >
                {period}
              </Text>
            )}
          </Flex>

          {tags && tags.length > 0 && (
            <Wrap spacing="6px" mt="12px">
              {tags.map((t) => (
                <Text
                  key={t}
                  fontSize="12px"
                  fontWeight={500}
                  lineHeight="14.4px"
                  color="rgb(var(--tag))"
                  bg="rgb(var(--tag) / 0.1)"
                  borderRadius="6px"
                  px="6px"
                  py="3px"
                >
                  {t}
                </Text>
              ))}
            </Wrap>
          )}

          <Stack as="ul" listStyleType="none" spacing="6px" mt="16px">
            {points.map((p) => (
              <Text as="li" key={p} fontSize="14px" lineHeight="23px" color="rgb(var(--fg) / 0.85)">
                <Box as="span" mr="6px" aria-hidden>
                  ✅
                </Box>
                {p}
              </Text>
            ))}
          </Stack>
        </Box>
      </Flex>
    </Box>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageTitle>About Me</PageTitle>
      <Text mt="16px" fontSize="18px" lineHeight="1.6" color={c.textSecondary} maxW="720px">
        {siteConfig.description}
      </Text>

      <SectionHeading icon="💼">Experience</SectionHeading>
      <Stack spacing="16px">
        {siteConfig.experience.map((job, i) => (
          <TimelineCard
            key={job.company}
            name={job.company}
            role={`${job.role} · ${job.location}`}
            period={job.period}
            tags={job.tags}
            points={job.highlights}
            current={i === 0}
          />
        ))}
      </Stack>

      <SectionHeading icon="🎓">Education</SectionHeading>
      <Stack spacing="16px">
        {siteConfig.education.map((ed) => (
          <TimelineCard
            key={ed.institution}
            name={ed.institution}
            role={ed.degree}
            period={ed.period}
            points={[`${ed.degree}, ${ed.institution}`, ed.grade]}
          />
        ))}
      </Stack>

      <SectionHeading icon="📜">Certifications</SectionHeading>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing="12px" ml={{ base: 0, md: "24px" }}>
        {siteConfig.certifications.map((cert) => {
          const IssuerIcon = issuerIcons[cert.issuer] ?? FiAward;
          return (
            <Flex
              key={cert.title}
              gap="12px"
              align="center"
              bg="rgb(var(--fg) / 0.04)"
              border="1px solid rgb(var(--fg) / 0.08)"
              borderRadius="12px"
              p="14px"
            >
              <Flex w="40px" h="40px" flexShrink={0} borderRadius="8px" bg="rgb(var(--fg) / 0.06)" align="center" justify="center" color={c.highlight}>
                <IssuerIcon size={20} />
              </Flex>
              <Box minW={0}>
                <Text fontSize="14px" fontWeight={600} lineHeight="20px">
                  {cert.title}
                </Text>
                <Text fontSize="12px" color={c.textSecondary} mt="2px">
                  {cert.issuer} · {cert.date}
                </Text>
              </Box>
            </Flex>
          );
        })}
      </SimpleGrid>

      <SectionHeading icon={<FiGlobe />}>Languages</SectionHeading>
      <Wrap spacing="8px" ml={{ base: 0, md: "24px" }}>
        {siteConfig.languages.map((l) => (
          <Text
            key={l}
            fontSize="14px"
            fontWeight={500}
            bg="rgb(var(--fg) / 0.04)"
            border="1px solid rgb(var(--fg) / 0.08)"
            borderRadius="9999px"
            px="14px"
            py="6px"
          >
            {l}
          </Text>
        ))}
      </Wrap>
    </PageShell>
  );
}
