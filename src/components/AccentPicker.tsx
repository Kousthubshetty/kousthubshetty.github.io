"use client";

import { Box } from "@chakra-ui/react";
import { useEffect } from "react";

// Highlight colours the navbar dot cycles through. The choice is saved per visitor.
export const ACCENTS = [
  { name: "Teal", value: "#38B2AC" },
  { name: "Purple", value: "#9F7AEA" },
  { name: "Amber", value: "#E8930C" },
  { name: "Green", value: "#48BB78" },
  { name: "Blue", value: "#4299E1" },
  { name: "Pink", value: "#ED64A6" },
];

const STORAGE_KEY = "accent";

function savedIndex() {
  const i = Number(localStorage.getItem(STORAGE_KEY));
  return i >= 0 && i < ACCENTS.length ? i : 0;
}

function apply(index: number) {
  document.documentElement.style.setProperty("--accent", ACCENTS[index].value);
}

export default function AccentPicker() {
  // Restore the visitor's saved colour (only touches the DOM, not React state).
  useEffect(() => apply(savedIndex()), []);

  const next = () => {
    const i = (savedIndex() + 1) % ACCENTS.length;
    apply(i);
    localStorage.setItem(STORAGE_KEY, String(i));
  };

  return (
    <Box
      as="button"
      type="button"
      onClick={next}
      aria-label="Change accent colour"
      title="Change accent colour"
      w="36px"
      h="36px"
      display="flex"
      alignItems="center"
      justifyContent="center"
      borderRadius="full"
      _hover={{ bg: "rgb(var(--fg) / 0.16)" }}
      _focusVisible={{ outline: "2px solid var(--accent)", outlineOffset: "2px" }}
    >
      <Box w="16px" h="16px" borderRadius="full" bg="var(--accent)" transition="background 0.3s" />
    </Box>
  );
}
