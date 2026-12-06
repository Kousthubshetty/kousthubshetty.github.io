"use client";

import { Box, Button, Flex, FormControl, FormLabel, Heading, HStack, Input, Link, SimpleGrid, Stack, Text, Textarea } from "@chakra-ui/react";
import { useState, type FormEvent } from "react";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import PageShell from "@/components/PageShell";
import { siteConfig } from "@/config/site";

const p = siteConfig.pages.contact;

const fieldStyles = {
  bg: "var(--input)",
  border: "1px solid var(--border-2)",
  borderRadius: "8px",
  fontSize: "14px",
  px: "13px",
  _placeholder: { color: "var(--text-2)" },
  _hover: { borderColor: "#4A5568" },
  _focusVisible: { borderColor: "var(--accent)", boxShadow: "0 0 0 1px var(--accent)" },
};

const mono = { fontFamily: "mono", fontSize: "10px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--text-2)" };

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // No backend yet: open the visitor's mail app with everything filled in.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const [city, country] = siteConfig.location.split(",").map((s) => s.trim());

  return (
    <PageShell width="1280px">
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={{ base: "48px", lg: "56px" }} alignItems="start" pt={{ lg: "16px" }}>
        {/* Left: pitch and direct links */}
        <Box pl={{ lg: "48px" }} pt={{ lg: "8px" }}>
          <HStack spacing="12px" mb="28px">
            <Box w="24px" h="1px" bg="var(--accent)" />
            <Text {...mono} color="var(--accent)">
              {p.eyebrow}
            </Text>
          </HStack>

          <Heading as="h1" fontSize={{ base: "48px", md: "64px", xl: "72px" }} fontWeight={600} whiteSpace={{ md: "nowrap" }} lineHeight="1.08" letterSpacing="-0.055em" color="var(--text)">
            {p.headline}
            <br />
            <Text as="span" color="var(--accent)">
              {p.headlineAccent}
            </Text>
          </Heading>

          <Box mt="28px" fontSize="17px" lineHeight="1.7" color="var(--text-2)">
            {p.lead.map((line) => (
              <Text key={line}>{line}</Text>
            ))}
          </Box>

          <Flex gap="12px" mt="32px" py="20px" borderTop="1px solid var(--border-2)" borderBottom="1px solid var(--border-2)">
            <Box color="var(--accent)" pt="2px">
              <FiArrowUpRight />
            </Box>
            <Box>
              <Text fontSize="13px" fontWeight={600} color="var(--text)">
                {p.availabilityTitle}
              </Text>
              <Text fontSize="13px" lineHeight="21.45px" color="var(--text-2)" maxW="280px" mt="4px">
                {p.availabilityText}
              </Text>
            </Box>
          </Flex>

          <Text {...mono} mt="28px">
            Prefer email?
          </Text>
          <Link href={`mailto:${siteConfig.email}`} display="inline-flex" alignItems="center" gap="8px" mt="8px" fontSize="17px" color="var(--accent)">
            {siteConfig.email} <FiArrowUpRight />
          </Link>

          <HStack spacing="28px" mt="24px" fontSize="13px">
            <Link href={siteConfig.socials.linkedin} isExternal display="inline-flex" alignItems="center" gap="6px" color="var(--accent)">
              <FiLinkedin /> LinkedIn <FiArrowUpRight color="var(--text-2)" />
            </Link>
            <Link href={siteConfig.socials.github} isExternal display="inline-flex" alignItems="center" gap="6px" color="var(--accent)">
              <FiGithub /> GitHub <FiArrowUpRight color="var(--text-2)" />
            </Link>
          </HStack>

          <HStack spacing="8px" mt="28px" fontSize="11px" color="var(--text-2)">
            <FiMapPin />
            <Text>{city}</Text>
            <Text aria-hidden>·</Text>
            <Text>{country}</Text>
          </HStack>
        </Box>

        {/* Right: form card */}
        <Box
          as="form"
          onSubmit={onSubmit}
          position="relative"
          bg="var(--surface)"
          border="1px solid var(--border-2)"
          borderRadius="20px"
          p={{ base: "22px", md: "30px" }}
          boxShadow="0 24px 60px rgba(0,0,0,0.35)"
          _before={{
            content: '""',
            position: "absolute",
            top: "-1px",
            left: "15%",
            right: "15%",
            h: "1px",
            bgImage: "linear-gradient(90deg, transparent, var(--accent), transparent)",
          }}
        >
          <Flex justify="space-between" align="start">
            <Box>
              <Text {...mono}>{p.formEyebrow}</Text>
              <Heading as="h2" fontSize="20px" fontWeight={500} lineHeight="28px" letterSpacing="-0.035em" mt="8px">
                {p.formTitle}
              </Heading>
            </Box>
            <Box color="var(--accent)" fontSize="22px" pt="12px" aria-hidden>
              <FiMail />
            </Box>
          </Flex>
          <Text fontSize="11px" color="var(--text-2)" mt="20px">
            All fields are required.
          </Text>

          <Stack spacing="20px" mt="18px">
            <SimpleGrid columns={{ base: 1, sm: 2 }} spacing="16px">
              <FormControl isRequired>
                <FormLabel fontSize="12px" fontWeight={600} requiredIndicator={<></>}>
                  Your name
                </FormLabel>
                <Input {...fieldStyles} h="49px" value={form.name} onChange={set("name")} placeholder="Your name" autoComplete="name" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel fontSize="12px" fontWeight={600} requiredIndicator={<></>}>
                  Email address
                </FormLabel>
                <Input {...fieldStyles} h="49px" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
              </FormControl>
            </SimpleGrid>
            <FormControl isRequired>
              <FormLabel fontSize="12px" fontWeight={600} requiredIndicator={<></>}>
                What do you have in mind?
              </FormLabel>
              <Textarea {...fieldStyles} h="152px" py="13px" lineHeight="23.8px" value={form.message} onChange={set("message")} placeholder="Tell me about your project, team or idea..." />
            </FormControl>

            <Button
              type="submit"
              h="50px"
              borderRadius="8px"
              bg="var(--accent)"
              color="#201400"
              fontSize="14px"
              fontWeight={650}
              justifyContent="space-between"
              px="17px"
              rightIcon={<FiSend />}
              _hover={{ filter: "brightness(1.08)" }}
              _active={{ filter: "brightness(0.95)" }}
            >
              Send message
            </Button>
            <Text fontSize="10px" color="var(--text-2)" textAlign="center" mt="-6px">
              {p.formNote}
            </Text>
          </Stack>
        </Box>
      </SimpleGrid>
    </PageShell>
  );
}
