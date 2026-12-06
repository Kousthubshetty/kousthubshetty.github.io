"use client";

import { Box, Flex, Heading, Link, Stack, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { siteConfig } from "@/config/site";

const c = siteConfig.colors;
const t = siteConfig.home.timeline;

export default function Milestones() {
  return (
    <Box as="section">
      <Flex justify="space-between" align="center">
        <Heading as="h2" fontSize="24px" fontWeight={800} lineHeight="28.8px" letterSpacing="-0.02em">
          {t.title}
        </Heading>
        <Link
          as={NextLink}
          href={t.href}
          display="inline-flex"
          alignItems="center"
          gap="4px"
          fontSize="14px"
          fontWeight={600}
          color={c.highlight}
          _hover={{ textDecoration: "underline" }}
        >
          {t.linkLabel} <FiArrowRight aria-hidden />
        </Link>
      </Flex>
      <Text mt="16px" textAlign="center" fontSize="14px" color="rgb(var(--fg) / 0.64)">
        {t.subtitle}
      </Text>

      <Stack as="ol" listStyleType="none" spacing="12px" mt="16px">
        {t.items.map((item) => (
          <Flex
            as="li"
            key={item.title}
            align="center"
            gap="12px"
            border="1px solid rgb(var(--fg) / 0.08)"
            borderRadius="6px"
            px="16px"
            py="12px"
          >
            <Text fontFamily="mono" fontSize="12px" minW="86px" flexShrink={0}>
              {item.date}
            </Text>
            <Text flex={1} minW={0} textAlign="center" fontSize="20px" fontWeight={600} lineHeight="30px" color={c.highlight} noOfLines={1} title={item.title}>
              {item.title}
            </Text>
          </Flex>
        ))}
      </Stack>
    </Box>
  );
}
