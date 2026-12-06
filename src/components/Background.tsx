"use client";

import { Box } from "@chakra-ui/react";

// Two slowly drifting, blurred colour washes behind every page.
export default function Background() {
  return (
    <Box position="fixed" inset={0} zIndex={-1} pointerEvents="none" overflow="hidden" aria-hidden>
      <Box
        position="absolute"
        top="-200px"
        left="-150px"
        w="737px"
        h="737px"
        borderRadius="full"
        bgImage="radial-gradient(circle, rgba(99, 102, 241, 0.14), rgba(0, 0, 0, 0) 70%)"
        filter="blur(60px)"
        animation="drift1 28s ease-in-out infinite alternate"
      />
      <Box
        position="absolute"
        bottom="-150px"
        right="-100px"
        w="600px"
        h="600px"
        borderRadius="full"
        bgImage="radial-gradient(circle, rgba(6, 182, 212, 0.1), rgba(0, 0, 0, 0) 70%)"
        filter="blur(60px)"
        animation="drift2 35s ease-in-out infinite alternate"
      />
    </Box>
  );
}
