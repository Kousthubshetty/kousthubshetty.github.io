"use client";

import { Box, IconButton, useDisclosure } from "@chakra-ui/react";
import { FiMessageCircle, FiX } from "react-icons/fi";
import AssistantPanel from "./AssistantPanel";

// Floating chat button shown on inner pages. Opens the same (not yet connected) assistant UI.
export default function AssistantFab() {
  const { isOpen, onToggle } = useDisclosure();

  return (
    <>
      {isOpen && (
        <Box
          position="fixed"
          right={{ base: "12px", md: "24px" }}
          bottom="96px"
          w={{ base: "calc(100vw - 24px)", sm: "380px" }}
          zIndex={90}
          bg="var(--surface)"
          borderRadius="16px"
          sx={{ animation: "fadeInUp 0.25s ease-out" }}
        >
          <AssistantPanel />
        </Box>
      )}
      <IconButton
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
        aria-expanded={isOpen}
        icon={isOpen ? <FiX size={22} /> : <FiMessageCircle size={24} />}
        onClick={onToggle}
        position="fixed"
        right="24px"
        bottom="24px"
        zIndex={90}
        w="56px"
        h="56px"
        borderRadius="full"
        bg="var(--accent)"
        color="white"
        boxShadow="0 10px 25px rgba(0,0,0,0.35)"
        _hover={{ transform: "scale(1.05)" }}
        _active={{ transform: "scale(0.97)" }}
        transition="transform 0.15s"
      />
    </>
  );
}
