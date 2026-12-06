"use client";

import { Box, Flex, HStack, SimpleGrid, Text } from "@chakra-ui/react";
import { useState, type ComponentType } from "react";
import { FiBookOpen, FiBox, FiCheckSquare, FiCloud, FiCode, FiCpu, FiDatabase, FiGitBranch, FiGrid, FiHash, FiLayers, FiServer, FiShare2, FiSmartphone, FiZap } from "react-icons/fi";
import {
  SiBrevo,
  SiGooglechrome,
  SiChakraui,
  SiFastapi,
  SiFirebase,
  SiGooglemaps,
  SiHuggingface,
  SiJira,
  SiLinux,
  SiMocha,
  SiPostman,
  SiPytest,
  SiRazorpay,
  SiTailwindcss,
  SiVite,
  SiClaude,
  SiCplusplus,
  SiDart,
  SiDocker,
  SiExpress,
  SiFlutter,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiSpringboot,
  SiStreamlit,
  SiSqlite,
  SiKeras,
  SiPhp,
  SiAxios,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import { siteConfig } from "@/config/site";

const c = siteConfig.colors;

type Icon = ComponentType<{ size?: number; color?: string }>;

// Brand icon and colour per skill name. Anything missing falls back to a generic icon.
const icons: Record<string, [Icon, string]> = {
  JavaScript: [SiJavascript, "#F7DF1E"],
  Python: [SiPython, "#3776AB"],
  Dart: [SiDart, "#0175C2"],
  Java: [SiOpenjdk, "#E76F00"],
  "C/C++": [SiCplusplus, "#00599C"],
  TypeScript: [SiTypescript, "#3178C6"],
  Flutter: [SiFlutter, "#02569B"],
  React: [SiReact, "#61DAFB"],
  "Next.js": [SiNextdotjs, "currentColor"],
  "HTML/CSS": [SiHtml5, "#E34F26"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
  "Express.js": [SiExpress, "currentColor"],
  "Spring Boot": [SiSpringboot, "#6DB33F"],
  WebSockets: [SiSocketdotio, "currentColor"],
  MongoDB: [SiMongodb, "#47A248"],
  MySQL: [SiMysql, "#5B9BD5"],
  PostgreSQL: [SiPostgresql, "#6B8FE6"],
  Redis: [SiRedis, "#FF4438"],
  Docker: [SiDocker, "#2496ED"],
  "Git/GitHub": [SiGit, "#F05032"],
  LangChain: [SiLangchain, "#7FD3C0"],
  "Claude AI": [SiClaude, "#D97757"],
  "Deep Learning (VGG, Inception)": [SiTensorflow, "#FF6F00"],
  Streamlit: [SiStreamlit, "#FF4B4B"],
  GetX: [FiZap, "#9F7AEA"],
  Patrol: [FiCheckSquare, "#48BB78"],
  Axios: [SiAxios, "#7B68EE"],
  PHP: [SiPhp, "#8892BF"],
  SQLite: [SiSqlite, "#4FA3D8"],
  "Oracle Database": [FiDatabase, "#F80000"],
  Keras: [SiKeras, "#D00000"],
  "REST APIs": [FiServer, "#A0AEC0"],
  BullMQ: [FiLayers, "#E53E3E"],
  ChromaDB: [FiDatabase, "#F6AD55"],
  "AWS (EC2, S3, Lambda)": [FiCloud, "#FF9900"],
  "Data Structures & Algorithms": [FiHash, "#A0AEC0"],
  "System Design": [FiGitBranch, "#A0AEC0"],
  "React Native": [SiReact, "#61DAFB"],
  "Tailwind CSS": [SiTailwindcss, "#06B6D4"],
  "Chakra UI": [SiChakraui, "#319795"],
  Vite: [SiVite, "#646CFF"],
  FastAPI: [SiFastapi, "#009688"],
  Firebase: [SiFirebase, "#FFCA28"],
  Microservices: [FiShare2, "#A0AEC0"],
  Razorpay: [SiRazorpay, "#3395FF"],
  "Google Places API": [SiGooglemaps, "#4285F4"],
  "Sendinblue (Brevo)": [SiBrevo, "#0B996E"],
  "Mocha & Chai": [SiMocha, "#8D6748"],
  Pytest: [SiPytest, "#0A9EDC"],
  Neo4j: [FiShare2, "#4581C3"],
  Linux: [SiLinux, "#FCC624"],
  Postman: [SiPostman, "#FF6C37"],
  Jira: [SiJira, "#2684FF"],
  "RAG Pipelines": [FiBookOpen, "#7FD3C0"],
  "Sentence Transformers": [SiHuggingface, "#FFD21E"],
  "Chrome Extensions": [SiGooglechrome, "#4285F4"],
  "OpenAI API": [FiCpu, "#10A37F"],
};

const categoryIcons: Record<string, Icon> = {
  "Languages & Core": FiCode,
  "Frontend & Mobile": FiSmartphone,
  "Backend & APIs": FiServer,
  "Databases & DevOps": FiDatabase,
  "AI & ML": FiCpu,
};

const categories = Object.keys(siteConfig.skills) as (keyof typeof siteConfig.skills)[];
const all = categories.flatMap((cat) => siteConfig.skills[cat].map((name) => ({ name, category: cat })));

function Pill({ active, onClick, icon: IconC, label }: { active: boolean; onClick: () => void; icon: Icon; label: string }) {
  return (
    <HStack
      as="button"
      type="button"
      onClick={onClick}
      aria-pressed={active}
      spacing="6px"
      fontSize="14px"
      fontWeight={600}
      lineHeight="21px"
      px="12px"
      py="8px"
      borderRadius="9999px"
      border="1px solid"
      borderColor={active ? c.highlight : "rgb(var(--fg) / 0.1)"}
      bg={active ? c.highlight : "rgb(var(--fg) / 0.06)"}
      color={active ? "white" : "rgb(var(--fg) / 0.48)"}
      transition="background 0.2s, color 0.2s"
      _hover={active ? undefined : { color: "rgb(var(--fg) / 0.8)" }}
    >
      <IconC size={12} />
      <span>{label}</span>
    </HStack>
  );
}

export default function Skills() {
  const [filter, setFilter] = useState<string>("All");
  const shown = filter === "All" ? all : all.filter((s) => s.category === filter);

  return (
    <Box>
      <HStack spacing="8px" flexWrap="wrap" rowGap="8px" mt="24px">
        <Pill active={filter === "All"} onClick={() => setFilter("All")} icon={FiGrid} label="All" />
        {categories.map((cat) => (
          <Pill key={cat} active={filter === cat} onClick={() => setFilter(cat)} icon={categoryIcons[cat] ?? FiBox} label={cat} />
        ))}
      </HStack>

      <SimpleGrid columns={{ base: 1, md: 3, lg: 4 }} spacing="16px" mt="24px">
        {shown.map(({ name, category }) => {
          const [IconC, color] = icons[name] ?? [FiBox, "#A0AEC0"];
          return (
            <Flex
              key={name}
              gap="12px"
              align="start"
              p="12px"
              bg="rgb(var(--fg) / 0.04)"
              border="1px solid rgb(var(--fg) / 0.08)"
              borderRadius="12px"
              boxShadow="0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)"
              transition="border-color 0.2s, transform 0.2s"
              _hover={{ borderColor: "rgb(var(--fg) / 0.18)", transform: "translateY(-2px)" }}
              sx={{ animation: "fadeInUp 0.3s ease-out both" }}
            >
              <Flex p="8px" borderRadius="8px" bg="rgb(var(--fg) / 0.06)" flexShrink={0}>
                <IconC size={24} color={color} />
              </Flex>
              <Box minW={0}>
                <Text fontSize="14px" fontWeight={700} lineHeight="21px" color={c.highlight}>
                  {name}
                </Text>
                <Text fontSize="12px" lineHeight="18px" color="rgb(var(--fg) / 0.8)">
                  {category}
                </Text>
              </Box>
            </Flex>
          );
        })}
      </SimpleGrid>
    </Box>
  );
}
