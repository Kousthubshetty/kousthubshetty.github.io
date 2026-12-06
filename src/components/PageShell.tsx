"use client";

import { Box, type BoxProps } from "@chakra-ui/react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AssistantFab from "./AssistantFab";

type Props = BoxProps & {
  /** Content width. Inner pages use 1000px like the reference; home is wider. */
  width?: string;
  showAssistant?: boolean;
};

export default function PageShell({ children, width = "1000px", showAssistant = true, ...rest }: Props) {
  return (
    <>
      <Navbar />
      <Box
        as="main"
        position="relative"
        zIndex={1}
        maxW={width}
        mx="auto"
        px="16px"
        pt={{ base: "88px", lg: "144px" }}
        sx={{ animation: "fadeInUp 0.5s ease-out both" }}
        {...rest}
      >
        {children}
      </Box>
      <Footer />
      {showAssistant && <AssistantFab />}
    </>
  );
}
