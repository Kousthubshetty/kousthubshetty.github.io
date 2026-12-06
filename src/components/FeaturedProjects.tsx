"use client";

import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  HStack,
  Tag,
  Icon,
  LinkBox,
  LinkOverlay,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { siteConfig } from "@/config/site";

const MotionBox = motion(Box);
const c = siteConfig.colors;

export default function FeaturedProjects() {
  const featured = siteConfig.projects.filter((p) => p.featured);

  return (
    <Box as="section" py={{ base: 16, md: 20 }}>
      <Container maxW="container.lg">
        <VStack align="start" spacing={8}>
          <Heading fontSize={{ base: "xl", md: "2xl" }} fontWeight={600}>
            Featured Projects
          </Heading>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={5} w="100%">
            {featured.map((project, i) => (
              <MotionBox
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <LinkBox
                  bg={c.bgCard}
                  border="1px solid"
                  borderColor={c.borderColor}
                  borderRadius="xl"
                  p={6}
                  h="100%"
                  _hover={{
                    bg: c.bgCardHover,
                    borderColor: c.accent,
                    transform: "translateY(-2px)",
                  }}
                  transition="all 0.25s"
                  cursor="pointer"
                >
                  <VStack align="start" spacing={3} h="100%">
                    <HStack justify="space-between" w="100%">
                      <Heading fontSize="md" fontWeight={600}>
                        {project.link ? (
                          <LinkOverlay
                            href={project.link}
                            target="_blank"
                            rel="noopener"
                          >
                            {project.title}
                          </LinkOverlay>
                        ) : (
                          project.title
                        )}
                      </Heading>
                      {project.link && (
                        <Icon as={FiArrowUpRight} color={c.textSecondary} />
                      )}
                    </HStack>

                    <Text fontSize="sm" color={c.textSecondary} flex={1}>
                      {project.description}
                    </Text>

                    <HStack flexWrap="wrap" spacing={2}>
                      {project.tags.map((tag) => (
                        <Tag
                          key={tag}
                          size="sm"
                          bg="rgb(var(--fg) / 0.08)"
                          color={c.textSecondary}
                          borderRadius="full"
                          fontSize="xs"
                        >
                          {tag}
                        </Tag>
                      ))}
                    </HStack>
                  </VStack>
                </LinkBox>
              </MotionBox>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
