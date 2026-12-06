"use client";

import { Heading, type HeadingProps } from "@chakra-ui/react";

// Large page title with the slowly moving aqua → violet → sky gradient.
export default function PageTitle({ children, ...rest }: HeadingProps) {
  return (
    <Heading
      as="h1"
      fontSize={{ base: "38px", md: "48px" }}
      fontWeight={800}
      lineHeight="1.2"
      letterSpacing="-0.02em"
      bgImage="var(--title-grad)"
      bgSize="300% auto"
      bgClip="text"
      color="transparent"
      animation="shine 8s linear infinite"
      alignSelf="start"
      {...rest}
    >
      {children}
    </Heading>
  );
}
