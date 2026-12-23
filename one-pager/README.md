# Asha: motor claim voice agent

**Use case.** Inbound motor claim line for Acko (Mesa School case study, mock API and mock data, not affiliated with Acko).

**What it does.** Verifies the policy holder, registers a new claim after a read-back and a clear yes, or explains an existing claim. Asks whether to proceed in Hindi or English, then stays in that language, numbers included. Hands over to a person for an injury, a dispute or two failed checks.

**Try it.** https://asha-motor-claims.vercel.app (allow the microphone)

| Part | Choice |
|---|---|
| Voice platform | Bolna |
| Speech to text | Soniox stt-rt-v6 (English and Hindi, mixed) |
| Model | OpenAI GPT-4.1 |
| Voice | Sarvam bulbul:v4-flash |
| Tools | verify_policy, get_claim_status, file_claim, plus transfer_call. In this demo the handover is spoken and logged, then the call ends, and no phone rings |
| Telegram | Opens the live voice call. Also answers text and voice notes with the same prompt and tools, using Gemini |

**Rules it follows.** Verify first. Read back, then act. Read IDs one character at a time. Say only what the API returns. Never promise money or approval. Never share a claim from another policy.

**In this folder**
- [prompt.md](prompt.md): the system prompt
- [tools.json](tools.json): the three tools in Bolna's format, with the class key removed
- [transfer.json](transfer.json): the human handoff tool
- [eval-set.md](eval-set.md): the test cases
- [test-log.md](test-log.md): text-level results
- [voice-test-log.md](voice-test-log.md): live Bolna call results
