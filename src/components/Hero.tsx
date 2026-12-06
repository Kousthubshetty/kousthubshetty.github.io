"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Image,
  SimpleGrid,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { FiDownload, FiExternalLink, FiMapPin, FiMessageSquare } from "react-icons/fi";
import { siteConfig } from "@/config/site";
import AssistantPanel from "./AssistantPanel";

const c = siteConfig.colors;
const h = siteConfig.home;
const initials = siteConfig.name
  .split(" ")
  .filter((w) => w.length > 2)
  .map((w) => w[0])
  .slice(0, 2)
  .join("")
  .toUpperCase();

const enter = (delay: number) => ({
  animation: `fadeInUp 0.6s ease-out ${delay}s both`,
});

export default function Hero() {
  return (
    <SimpleGrid
      as="section"
      columns={{ base: 1, lg: 2 }}
      spacing={{ base: "48px", lg: "56px" }}
      alignItems="center"
    >
      <Stack spacing="24px" sx={enter(0)}>
        {/* Terminal prompt */}
        <Box
          alignSelf="start"
          fontFamily="mono"
          fontSize="14px"
          lineHeight="21px"
          bg={c.bgDark}
          border={`1px solid ${c.borderColor}`}
          borderRadius="6px"
          px="16px"
          py="8px"
          display="flex"
          alignItems="center"
          whiteSpace="pre"
          aria-label={`${siteConfig.terminalPath} $ ${siteConfig.terminalCommand}`}
        >
          <Text as="span" color={c.accent} aria-hidden>
            {siteConfig.terminalPath}
          </Text>
          <span aria-hidden> $ </span>
          {/* The command types itself out once (one step per character), then the cursor keeps blinking. */}
          <Box
            as="span"
            aria-hidden
            display="inline-block"
            overflow="hidden"
            verticalAlign="bottom"
            w={`${siteConfig.terminalCommand.length}ch`}
            sx={{
              animation: `typing ${siteConfig.terminalCommand.length * 0.08}s steps(${siteConfig.terminalCommand.length}, end) 0.5s both`,
            }}
          >
            {siteConfig.terminalCommand}
          </Box>
          <Box
            as="span"
            aria-hidden
            display="inline-block"
            w="8px"
            h="16px"
            ml="6px"
            bg={c.accent}
            animation="promptBlink 1.1s steps(1) infinite"
          />
        </Box>

        {/* Photo + status */}
        <HStack spacing="12px">
          <Flex
            w="128px"
            h="128px"
            flexShrink={0}
            borderRadius="full"
            border={`2px solid ${c.highlight}`}
            bg="var(--nav-active)"
            align="center"
            justify="center"
            overflow="hidden"
            fontSize="44px"
            fontWeight={500}
          >
            {siteConfig.avatarUrl ? (
              <Image src={siteConfig.avatarUrl} alt={siteConfig.name} w="100%" h="100%" objectFit="cover" />
            ) : (
              <span aria-label={siteConfig.name} role="img">{initials}</span>
            )}
          </Flex>
          <Stack spacing="2px">
            <HStack spacing="6px">
              <Box w="8px" h="8px" borderRadius="full" bg="#2AA79B" animation="pulse 2s ease-in-out infinite" />
              <Text fontSize="12px" fontWeight={500} color={c.textSecondary}>
                {siteConfig.status}
              </Text>
            </HStack>
            <HStack spacing="6px" color={c.textSecondary}>
              <FiMapPin size={12} aria-hidden />
              <Text fontSize="12px">{siteConfig.location}</Text>
            </HStack>
          </Stack>
        </HStack>

        {/* Headline */}
        <Box>
          <Text fontSize={{ base: "20px", md: "24px" }} lineHeight="28.8px" color={c.textSecondary}>
            {h.leadLine}
          </Text>
          <Heading
            as="h1"
            fontSize={{ base: "32px", md: "48px" }}
            fontWeight={700}
            lineHeight="1.06"
            letterSpacing="-0.02em"
            mt="4px"
          >
            {h.headline}{" "}
            <Text as="span" color={c.accent}>
              {h.headlineAccent}
            </Text>
            .
          </Heading>
        </Box>

        {/* Bio */}
        <Text fontSize={{ base: "16px", md: "18px" }} lineHeight="1.625" color={c.textSecondary} maxW="480px">
          {h.bio.map((seg, i) =>
            "bold" in seg && seg.bold ? (
              <Text as="strong" key={i} color={c.textPrimary} fontWeight={700}>
                {seg.text}
              </Text>
            ) : (
              <span key={i}>{seg.text}</span>
            ),
          )}
        </Text>

        {/* Focus chips */}
        <Wrap spacing="8px">
          {h.focusChips.map((chip) => (
            <WrapItem
              key={chip.title}
              flexDirection="column"
              bg="rgb(var(--fg) / 0.04)"
              border={`1px solid ${c.borderColor}`}
              borderRadius="6px"
              px="12px"
              py="8px"
            >
              <Text fontFamily="mono" fontSize="12px" fontWeight={600} letterSpacing="0.08em" textTransform="uppercase">
                {chip.title}
              </Text>
              <Text fontSize="12px" color={c.textSecondary}>
                {chip.subtitle}
              </Text>
            </WrapItem>
          ))}
        </Wrap>

        {/* Actions */}
        <HStack spacing="12px" flexWrap="wrap">
          <Button as="a" href={siteConfig.resumeUrl} download={siteConfig.resumeFileName} variant="accent" h="40px" px="16px" fontSize="16px" borderRadius="6px" leftIcon={<FiDownload />}>
            Download Resume
          </Button>
          <Button as={NextLink} href="/contact" variant="outlineMono" h="40px" px="16px" fontSize="16px" borderRadius="6px" rightIcon={<FiExternalLink />}>
            Get in Touch
          </Button>
        </HStack>

        {/* Phones only: the chat sits below the fold */}
        <HStack hideFrom="lg" spacing="8px" fontSize="13px" color={c.textSecondary}>
          <FiMessageSquare aria-hidden />
          <Text>Scroll down to chat with {siteConfig.shortName}&apos;s assistant</Text>
        </HStack>
      </Stack>

      <Flex justify={{ base: "stretch", lg: "end" }} direction="column" sx={enter(0.15)}>
        <AssistantPanel />
      </Flex>
    </SimpleGrid>
  );
}
