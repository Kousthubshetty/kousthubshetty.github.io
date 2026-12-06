"use client";

import {
  Box,
  Flex,
  HStack,
  IconButton,
  Stack,
  Text,
  useColorMode,
  useDisclosure,
} from "@chakra-ui/react";
import { HamburgerIcon, CloseIcon } from "@chakra-ui/icons";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import AccentPicker from "./AccentPicker";
import { playSwitchSound } from "./switchSound";

const c = siteConfig.colors;

function NavLink({
  href,
  label,
  active,
  onClick,
  block = false,
}: {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
  block?: boolean;
}) {
  return (
    <Text
      as={NextLink}
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      display={block ? "block" : "inline-block"}
      fontSize={block ? "20px" : "19.2px"}
      lineHeight="28.8px"
      px={block ? "14px" : "12px"}
      py={block ? "12px" : "4px"}
      borderRadius="6px"
      color={active ? c.highlight : c.textPrimary}
      bg={active ? "var(--nav-active)" : "transparent"}
      transition="background 0.2s, color 0.2s"
      _hover={{ bg: active ? "var(--nav-active)" : "rgb(var(--fg) / 0.08)", textDecoration: "none" }}
      _focusVisible={{ outline: `2px solid ${c.highlight}`, outlineOffset: "2px" }}
    >
      {label}
    </Text>
  );
}

export default function Navbar() {
  const { isOpen, onToggle, onClose } = useDisclosure();
  const { colorMode, toggleColorMode } = useColorMode();
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Box
      as="nav"
      position="fixed"
      top={0}
      w="100%"
      zIndex={100}
      bg="var(--nav-bg)"
      backdropFilter="saturate(1.6) blur(12px)"
      boxShadow="0 1px 2px 0 rgba(0, 0, 0, 0.05)"
      px="16px"
    >
      <Flex maxW="1000px" mx="auto" h="64px" align="center" justify={{ base: "space-between", md: "center" }}>
        <IconButton
          display={{ base: "flex", md: "none" }}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          icon={isOpen ? <CloseIcon boxSize="12px" /> : <HamburgerIcon boxSize="18px" />}
          onClick={onToggle}
          w="44px"
          h="44px"
          minW="44px"
          borderRadius="8px"
          bg="var(--nav-active)"
          color="var(--text)"
          _hover={{ filter: "brightness(1.15)" }}
          _active={{ filter: "brightness(0.95)" }}
        />

        <HStack spacing="12px" display={{ base: "none", md: "flex" }}>
          {siteConfig.navLinks.map((link) => (
            <NavLink key={link.href} {...link} active={isActive(link.href)} />
          ))}
        </HStack>

        <HStack spacing="8px" ml={{ base: 0, md: "28px" }}>
          <AccentPicker />
          <IconButton
            aria-label="Toggle light and dark mode"
            title="Toggle light and dark mode"
            onClick={() => {
              playSwitchSound(colorMode === "dark");
              toggleColorMode();
            }}
            variant="unstyled"
            fontSize="28px"
            lineHeight={1}
            w="36px"
            h="36px"
            minW="36px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            borderRadius="full"
            _hover={{ bg: "rgb(var(--fg) / 0.08)" }}
            // Icon picked by CSS from <html data-theme>, so server and client markup match.
            sx={{
              ".icon-dark, .icon-light": { display: "inline-block", animation: "iconIn 0.2s ease-out" },
              ".icon-light": { display: "none" },
              'html[data-theme="light"] & .icon-light': { display: "inline-block" },
              'html[data-theme="light"] & .icon-dark': { display: "none" },
            }}
            icon={
              <span>
                <span className="icon-dark">🌙</span>
                <span className="icon-light">🌤</span>
              </span>
            }
          />
        </HStack>

      </Flex>

      {/* Mobile dropdown: one link per row, full width */}
      {isOpen && (
        <Box id="mobile-menu" hideFrom="md" pb="12px" sx={{ animation: "fadeInUp 0.2s ease-out" }}>
          <Stack as="ul" listStyleType="none" spacing="4px">
            {siteConfig.navLinks.map((link) => (
              <Box as="li" key={link.href}>
                <NavLink {...link} active={isActive(link.href)} onClick={onClose} block />
              </Box>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
}
