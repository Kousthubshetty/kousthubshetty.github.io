"use client";

import { Box, Flex, Heading, IconButton, Link, SimpleGrid, Text, Wrap } from "@chakra-ui/react";
import { useState } from "react";
import { FiChevronDown, FiExternalLink, FiGithub } from "react-icons/fi";
import PageShell from "@/components/PageShell";
import PageTitle from "@/components/PageTitle";
import { siteConfig } from "@/config/site";

const c = siteConfig.colors;
const page = siteConfig.pages.projects;

type Project = (typeof siteConfig.projects)[number];

// Preview tiles until real screenshots exist. Add `image: "/projects/x.png"` to a project to use one.
const tileGradients = [
  "linear-gradient(135deg, #0F2A2A 0%, #134E4A 100%)",
  "linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)",
  "linear-gradient(135deg, #3B1D0F 0%, #7C2D12 100%)",
  "linear-gradient(135deg, #0C1E3A 0%, #1E3A8A 100%)",
  "linear-gradient(135deg, #2A0F2A 0%, #701A75 100%)",
  "linear-gradient(135deg, #10241A 0%, #14532D 100%)",
];

const tagColors: Record<string, string> = {
  TypeScript: "var(--c-blue)",
  Python: "var(--c-red)",
  React: "var(--c-blue)",
  Flutter: "var(--c-blue)",
};

function Preview({ project, index }: { project: Project; index: number }) {
  const image = "image" in project ? (project.image as string) : undefined;
  if (image) {
    return <Box as="img" src={image} alt="" w="100%" h={{ base: "190px", md: "255px" }} objectFit="cover" />;
  }
  return (
    <Flex
      h={{ base: "190px", md: "255px" }}
      bgImage={tileGradients[index % tileGradients.length]}
      direction="column"
      justify="center"
      px="32px"
      aria-hidden
    >
      <Text fontFamily="mono" fontSize="11px" letterSpacing="0.12em" textTransform="uppercase" color="rgba(255,255,255,0.6)">
        {project.tags[0]}
      </Text>
      <Text fontFamily="heading" fontSize="34px" fontWeight={700} lineHeight="1.1" mt="8px" color="white">
        {project.title}
      </Text>
      <Text fontSize="13px" mt="12px" color="rgba(255,255,255,0.7)" maxW="80%">
        {project.meta}
      </Text>
    </Flex>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const isGithub = project.link.includes("github.com");
  const visibleTags = project.tags.slice(0, 5);
  const extra = project.tags.length - visibleTags.length;

  return (
    <Flex
      direction="column"
      bg="rgb(var(--fg) / 0.04)"
      border="1px solid rgb(var(--fg) / 0.08)"
      borderRadius="12px"
      overflow="hidden"
      transition="border-color 0.2s, transform 0.2s"
      _hover={{ borderColor: "rgb(var(--fg) / 0.18)", transform: "translateY(-2px)" }}
    >
      <Preview project={project} index={index} />

      <Box px="16px" pt="14px" pb="12px" flex={1}>
        <Flex justify="space-between" align="center">
          <Heading as="h3" fontFamily="body" fontSize="16px" fontWeight={700} lineHeight="20.8px" color={c.highlight}>
            {project.title}
          </Heading>
          {project.link && (
            <IconButton
              as="a"
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on ${isGithub ? "GitHub" : "the web"}`}
              icon={isGithub ? <FiGithub /> : <FiExternalLink />}
              size="xs"
              variant="ghost"
              color={c.textSecondary}
            />
          )}
        </Flex>

        <Text mt="10px" fontFamily="mono" fontSize="12px" fontWeight={600} lineHeight="18px" letterSpacing="0.02em" color={c.highlight} textAlign="center">
          {project.meta}
        </Text>

        <Text mt="8px" fontSize="14px" lineHeight="22.75px" color="rgb(var(--fg) / 0.64)" noOfLines={open ? undefined : 3}>
          {project.description}
        </Text>

        <Wrap spacing="6px" mt="12px">
          {visibleTags.map((t) => {
            const rgb = tagColors[t] ?? "var(--tag)";
            return (
              <Text key={t} fontSize="11.2px" fontWeight={500} lineHeight="20px" px="8px" borderRadius="6px" color={`rgb(${rgb})`} bg={`rgb(${rgb} / 0.16)`}>
                {t}
              </Text>
            );
          })}
          {extra > 0 && (
            <Text fontSize="11.2px" fontWeight={500} lineHeight="20px" px="8px" borderRadius="6px" color="rgb(var(--tag))" bg="rgb(var(--tag) / 0.16)">
              +{extra} more
            </Text>
          )}
        </Wrap>

        {project.link && (
          <Link href={project.link} isExternal display="inline-block" mt="10px" fontSize="12px" fontWeight={600} color={c.highlight}>
            {isGithub ? "View on GitHub" : "Visit project"}
          </Link>
        )}
      </Box>

      <Flex
        as="button"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        justify="space-between"
        align="center"
        px="16px"
        py="12px"
        fontSize="12px"
        color={c.textSecondary}
        bg="rgb(var(--fg) / 0.02)"
        borderTop="1px solid rgb(var(--fg) / 0.08)"
        _hover={{ color: c.textPrimary }}
      >
        {open ? "Show less" : "Read more"}
        <Box as={FiChevronDown} transform={open ? "rotate(180deg)" : "none"} transition="transform 0.2s" />
      </Flex>
    </Flex>
  );
}

export default function ProjectsPage() {
  const featured = siteConfig.projects.filter((p) => p.featured);
  const more = siteConfig.projects.filter((p) => !p.featured);

  return (
    <PageShell>
      <PageTitle>{page.title}</PageTitle>
      <Text mt="16px" fontSize="18px" lineHeight="27px" color="rgb(var(--tag))">
        {page.intro}
      </Text>

      <Heading as="h2" fontSize="30px" fontWeight={700} mt="40px" mb="16px">
        {page.featuredHeading}
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing="20px">
        {featured.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </SimpleGrid>

      {more.length > 0 && (
        <>
          <Heading as="h2" fontSize="30px" fontWeight={700} mt="56px" mb="16px">
            {page.moreHeading}
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing="20px">
            {more.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i + featured.length} />
            ))}
          </SimpleGrid>
        </>
      )}
    </PageShell>
  );
}
