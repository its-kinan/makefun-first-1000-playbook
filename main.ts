import { mkdirSync, writeFileSync } from "node:fs";

// The First $1,000 Playbook: one short plan, written to /output/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness.
const ENTRY =
  "Day 1: pick one trade — dentists. Your agent finds 100 local dentists with no online booking, checks each website, and drafts an email offering an AI receptionist that answers calls, books appointments, and replies to reviews. Cost to start: $0 — free trials only, no ads. Day 2: send all 100 emails; agent tracks opens and replies. Day 3: agent builds each replier a live demo chatbot on their booking page in under an hour. Day 4-5: offer setup at $250, paid by card before you build: close 4 of 10. Day 6: agent installs the 4 bots and writes their reply scripts. Day 7: collect payment, ask each for one referral. Maths: 4 x $250 = $1,000. Allow 90 emails ignored and 6 demos lost — you still only need 4 yeses. First action today: tell your agent \"find 100 dentists near me with no online booking.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
