"use client";

import { Button, Flex, Heading, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import PageShell from "@/components/PageShell";
import PageTitle from "@/components/PageTitle";

export default function NotFound() {
  return (
    <PageShell width="640px" showAssistant={false}>
      <Flex direction="column" align="center" textAlign="center" minH="calc(100vh - 360px)" justify="center" py="40px">
        <PageTitle alignSelf="center" fontSize={{ base: "80px", md: "96px" }} lineHeight="1">
          404
        </PageTitle>
        <Heading as="h2" fontSize="32px" fontWeight={700} mt="24px">
          This page doesn&apos;t exist.
        </Heading>
        <Text mt="16px" fontSize="18px" lineHeight="1.6" color="var(--text-2)" maxW="460px">
          It may have moved, or the link has a typo. Head back home to find what you need.
        </Text>
        <Button as={NextLink} href="/" mt="32px" h="48px" px="24px" fontSize="18px" fontWeight={500} borderRadius="8px" bg="#E8930C" color="white" _hover={{ bg: "#F6A623" }}>
          Back to home
        </Button>
      </Flex>
    </PageShell>
  );
}
