"use client";

import { Badge, Box, Heading, Link, ListItem, SimpleGrid, Text, UnorderedList, Wrap } from "@chakra-ui/react";
import NextLink from "next/link";
import { siteConfig } from "@/config/site";

const c = siteConfig.colors;
const { featured, recent } = siteConfig.home;

export default function FeaturedUpdates() {
  return (
    <Box
      as="section"
      bgImage="linear-gradient(145deg, rgb(var(--fg) / 0.05), rgb(var(--fg) / 0.01))"
      border="1px solid rgb(var(--fg) / 0.08)"
      borderLeft={`4px solid ${c.highlight}`}
      borderRadius="12px"
      p="20px"
      boxShadow="0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)"
    >
      <Text as="h2" fontSize="18px" fontWeight={800} lineHeight="27px" color={c.highlight}>
        {featured.title}
      </Text>

      <UnorderedList mt="18px" ml="20px" spacing="18px" fontSize="16px" fontWeight={500} lineHeight="20px">
        {featured.items.map((item) => {
          const external = item.href.startsWith("http");
          return (
            <ListItem key={item.text}>
              <Link
                as={external ? "a" : NextLink}
                href={item.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                _hover={{ color: c.highlight, textDecoration: "none" }}
              >
                {item.text}
              </Link>
              {"isNew" in item && item.isNew && (
                <Badge ml="8px" colorScheme="green" fontSize="11px" verticalAlign="middle">
                  New
                </Badge>
              )}
            </ListItem>
          );
        })}
      </UnorderedList>

      <Heading as="h2" mt="44px" fontSize="24px" fontWeight={800} lineHeight="28.8px" letterSpacing="-0.02em">
        {recent.title}
      </Heading>
      <Text fontFamily="mono" fontSize="14px" color={c.textFaint}>
        {recent.subtitle}
      </Text>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px" mt="16px">
        {recent.items.map((item) => (
          <Box
            key={item.title}
            as={NextLink}
            href={item.href}
            display="block"
            bg="rgb(var(--fg) / 0.02)"
            border="1px solid rgb(var(--fg) / 0.08)"
            borderRadius="12px"
            p="16px"
            transition="border-color 0.2s, background 0.2s"
            _hover={{ borderColor: "rgba(56, 178, 172, 0.5)", bg: "rgb(var(--fg) / 0.04)" }}
          >
            <Wrap justify="space-between" align="center" spacing="8px">
              <Text fontFamily="mono" fontSize="12px" fontWeight={500} color={c.textFaint}>
                {item.label}
              </Text>
              <Wrap spacing="4px">
                {item.tags.map((t) => (
                  <Text
                    key={t}
                    as="span"
                    fontSize="9.6px"
                    fontWeight={700}
                    lineHeight="14.4px"
                    textTransform="uppercase"
                    color="rgb(var(--tag))"
                    bg="rgb(var(--tag) / 0.16)"
                    borderRadius="2px"
                    px="4px"
                  >
                    {t}
                  </Text>
                ))}
              </Wrap>
            </Wrap>
            <Text mt="6px" fontSize="14px" fontWeight={700} lineHeight="21px" color={c.textPrimary}>
              {item.title}
            </Text>
            <Text mt="6px" fontSize="12px" fontWeight={500} lineHeight="18px" color={c.textFaint} noOfLines={{ base: 2, md: undefined }}>
              {item.description}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
