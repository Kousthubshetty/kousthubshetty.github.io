"use client";

import { Box, Flex, HStack, IconButton, Text } from "@chakra-ui/react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { siteConfig } from "@/config/site";

const c = siteConfig.colors;

const links = [
  { label: "GitHub", href: siteConfig.socials.github, icon: <FiGithub /> },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: <FiLinkedin /> },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: <FiMail /> },
];

export default function Footer() {
  return (
    <Box
      as="footer"
      position="relative"
      zIndex={1}
      borderTop="1px solid var(--border)"
      mt="72px"
      px={{ base: "16px", md: "220px" }}
      py="24px"
    >
      <Flex direction={{ base: "column", md: "row" }} justify="space-between" align="center" gap={{ base: "16px", md: 4 }}>
        <HStack spacing="12px">
          <Text fontFamily="mono" fontSize="14px" fontWeight={500}>
            {siteConfig.footerMark}
            <Text as="span" color={c.accent}>
              &gt;
            </Text>
          </Text>
          <Text fontSize="14px" color="#718096" textAlign={{ base: "center", md: "left" }}>
            Copyright © {siteConfig.copyrightYear} {siteConfig.name}. All Rights Reserved.
          </Text>
        </HStack>

        <HStack spacing="4px">
          {links.map((l) => (
            <IconButton
              key={l.label}
              as="a"
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={l.label}
              icon={l.icon}
              variant="ghost"
              size="sm"
              color={c.textSecondary}
              _hover={{ color: c.textPrimary, bg: "rgb(var(--fg) / 0.08)" }}
            />
          ))}
        </HStack>
      </Flex>
    </Box>
  );
}
