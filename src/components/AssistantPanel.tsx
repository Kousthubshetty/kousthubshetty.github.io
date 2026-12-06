"use client";

import { Box, Flex, IconButton, Input, Stack, Text } from "@chakra-ui/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FiSend } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { siteConfig } from "@/config/site";

const a = siteConfig.home.assistant;
const statusColor = a.online ? "#48BB78" : "#A0AEC0";

type Message = { from: "bot" | "user"; text: string };

// Chat UI for the "Ask my AI" assistant.
// The assistant isn't connected yet: every question gets the offline reply from site.ts.
// TODO: replace `reply()` with a call to the real backend.
export default function AssistantPanel() {
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: a.greeting }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Keep the newest message in view.
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const reply = () => {
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: a.offlineReply }]);
    }, 900);
  };

  const send = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { from: "user", text: q }]);
    setDraft("");
    reply();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };

  const started = messages.length > 1;

  return (
    <Flex
      direction="column"
      h={{ base: "auto", lg: "560px" }}
      bg="rgb(var(--fg) / 0.04)"
      border="1px solid rgb(var(--fg) / 0.1)"
      borderRadius="16px"
      boxShadow="0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)"
      overflow="hidden"
      backdropFilter="blur(8px)"
      aria-label={a.title}
      role="region"
    >
      {/* Header */}
      <Flex align="center" gap="12px" px="16px" py="12px" bg="rgb(var(--fg) / 0.06)" borderBottom="1px solid rgb(var(--fg) / 0.1)">
        <Box position="relative">
          <Flex w="32px" h="32px" borderRadius="full" bg="var(--accent)" align="center" justify="center" color="white" fontSize="16px">
            <RiRobot2Line />
          </Flex>
          <Box position="absolute" bottom="-1px" right="-1px" w="10px" h="10px" borderRadius="full" bg={statusColor} border="2px solid var(--bg)" />
        </Box>
        <Box>
          <Text fontSize="14px" fontWeight={700} lineHeight="21px">
            {a.title}
          </Text>
          <Text fontSize="12px" fontWeight={500} lineHeight="18px" color={statusColor}>
            {a.status}
          </Text>
        </Box>
      </Flex>

      {/* Messages */}
      <Stack ref={listRef} flex={1} maxH={{ base: "320px", lg: "none" }} spacing="10px" px="16px" py="16px" overflowY="auto" aria-live="polite">
        {messages.map((m, i) => (
          <Box
            key={i}
            alignSelf={m.from === "user" ? "end" : "start"}
            maxW="80%"
            bg={m.from === "user" ? "var(--accent)" : "rgb(var(--fg) / 0.08)"}
            color={m.from === "user" ? "white" : "rgb(var(--fg) / 0.92)"}
            borderRadius="12px"
            px="12px"
            py="8px"
            fontSize="14px"
            lineHeight="22.75px"
            sx={i > 0 ? { animation: "fadeInUp 0.25s ease-out" } : undefined}
          >
            {m.text}
          </Box>
        ))}

        {typing && (
          <Flex alignSelf="start" gap="4px" bg="rgb(var(--fg) / 0.08)" borderRadius="12px" px="12px" py="12px" aria-label="Assistant is typing">
            {[0, 0.15, 0.3].map((d) => (
              <Box key={d} w="6px" h="6px" borderRadius="full" bg="rgb(var(--fg) / 0.6)" animation={`bounce 1s ease-in-out ${d}s infinite`} />
            ))}
          </Flex>
        )}
      </Stack>

      {/* Suggested questions (hidden once the conversation starts) */}
      {!started && (
        <Stack spacing="6px" px="16px" pb="8px">
          {a.suggestions.map((q) => (
            <Box
              key={q}
              as="button"
              type="button"
              onClick={() => send(q)}
              textAlign="left"
              fontSize="12px"
              lineHeight="18px"
              color="rgb(var(--fg) / 0.48)"
              bg="rgb(var(--fg) / 0.06)"
              border="1px solid rgb(var(--fg) / 0.1)"
              borderRadius="8px"
              px="12px"
              py="12px"
              transition="color 0.2s, border-color 0.2s"
              _hover={{ color: "rgb(var(--fg) / 0.85)", borderColor: "rgb(var(--fg) / 0.2)" }}
            >
              {q}
            </Box>
          ))}
        </Stack>
      )}

      {/* Input */}
      <Flex as="form" onSubmit={onSubmit} gap="8px" align="center" px="16px" py="12px" borderTop="1px solid rgb(var(--fg) / 0.1)">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={a.placeholder}
          aria-label={a.placeholder}
          h="32px"
          fontSize="14px"
          px="12px"
          bg="rgb(var(--fg) / 0.06)"
          border="1px solid rgb(var(--fg) / 0.1)"
          borderRadius="12px"
          _placeholder={{ color: "rgb(var(--fg) / 0.48)" }}
          _focusVisible={{ borderColor: "var(--accent)", boxShadow: "0 0 0 1px var(--accent)" }}
        />
        <IconButton
          type="submit"
          isDisabled={!draft.trim() || typing}
          aria-label="Send"
          icon={<FiSend />}
          w="44px"
          h="44px"
          minW="44px"
          borderRadius="12px"
          bg="var(--accent)"
          color="white"
          _disabled={{ opacity: 0.6, cursor: "default" }}
          _hover={{ bg: "var(--accent)", filter: "brightness(1.1)" }}
        />
      </Flex>
    </Flex>
  );
}
