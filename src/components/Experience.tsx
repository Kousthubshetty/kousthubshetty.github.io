"use client";

import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  List,
  ListItem,
  ListIcon,
  Badge,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";
import { siteConfig } from "@/config/site";

const MotionBox = motion(Box);
const c = siteConfig.colors;

export default function Experience() {
  return (
    <Box as="section" py={{ base: 16, md: 20 }}>
      <Container maxW="container.lg">
        <VStack align="start" spacing={8}>
          <Heading fontSize={{ base: "xl", md: "2xl" }} fontWeight={600}>
            Work Experience
          </Heading>

          <VStack align="stretch" spacing={6} w="100%">
            {siteConfig.experience.map((exp, i) => (
              <MotionBox
                key={exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                bg={c.bgCard}
                border="1px solid"
                borderColor={c.borderColor}
                borderRadius="xl"
                p={6}
                _hover={{ borderColor: c.accent }}
                style={{ transition: "border-color 0.25s" }}
              >
                <VStack align="start" spacing={3}>
                  <HStack
                    justify="space-between"
                    w="100%"
                    flexWrap="wrap"
                    gap={2}
                  >
                    <Box>
                      <Heading fontSize="md" fontWeight={600}>
                        {exp.role}
                      </Heading>
                      <HStack spacing={2} mt={1}>
                        <Text
                          fontSize="sm"
                          color={c.accent}
                          fontWeight={500}
                        >
                          {exp.company}
                        </Text>
                        <Text fontSize="sm" color={c.textSecondary}>
                          · {exp.location}
                        </Text>
                      </HStack>
                    </Box>
                    <Badge
                      bg="rgb(var(--fg) / 0.08)"
                      color={c.textSecondary}
                      fontWeight={500}
                      fontSize="xs"
                      px={3}
                      py={1}
                      borderRadius="full"
                    >
                      {exp.period}
                    </Badge>
                  </HStack>

                  <List spacing={2} mt={2}>
                    {exp.highlights.map((h, j) => (
                      <ListItem
                        key={j}
                        fontSize="sm"
                        color={c.textSecondary}
                        display="flex"
                        alignItems="flex-start"
                      >
                        <ListIcon
                          as={FiChevronRight}
                          color={c.accent}
                          mt={1}
                        />
                        {h}
                      </ListItem>
                    ))}
                  </List>
                </VStack>
              </MotionBox>
            ))}
          </VStack>
        </VStack>
      </Container>
    </Box>
  );
}
