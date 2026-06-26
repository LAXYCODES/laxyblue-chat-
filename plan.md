# Implementation Plan: Paid Chat Application

Building a web-based chat interface where users must complete a payment step before entering the chat room. Payments are handled via a manual verification/instruction flow directing funds to +256742841546 (Uganda Mobile Money context).

## Scope Summary
- **Landing/Payment Wall**: A gateway page explaining the cost and providing payment instructions.
- **Payment Verification Simulation**: A UI for users to "submit" payment proof (since we have no backend to verify real-time bank/telecom APIs).
- **Chat Interface**: A functional real-time-like chat UI (using local state/mocking for session persistence).
- **Tech Stack**: React, Tailwind CSS, Lucide Icons, Shadcn UI components.
- **Persistence**: `localStorage` to remember if a user has "paid" during their browser session.

## Non-Goals
- Real-time backend (no Supabase/Postgres).
- Real payment gateway integration (Stripe/Flutterwave) - we will use a manual instruction flow as requested.
- User accounts/authentication (session-based via `localStorage`).

## Assumptions
- The number `+256742841546` is for MTN/Airtel Mobile Money in Uganda.
- The "Payment" will be a manual step where the user confirms they've sent the money.

## Affected Areas
- `src/App.tsx`: Main routing logic between Paywall and Chat.
- `src/components/Paywall.tsx`: Payment instructions and verification form.
- `src/components/ChatRoom.tsx`: The actual chatting interface.
- `src/hooks/useChatState.ts`: Managing chat messages and payment status.

## Phases

### Phase 1: Setup & Layout (frontend_engineer)
- Define basic theme and layout.
- Create the `Paywall` component with the specific phone number +256742841546.
- Create a basic `ChatRoom` component.

### Phase 2: Payment Logic (frontend_engineer)
- Implement `localStorage` check to see if `hasPaid` is true.
- Build a "Verify Payment" flow where users enter a Transaction ID (simulated).
- Transition user from Paywall to Chat upon "successful" verification.

### Phase 3: Chat Interface (frontend_engineer)
- Build a responsive chat UI with message bubbles.
- Implement auto-reply or mock messages to make the chat feel "alive".
- Add "Clear Session" button for testing.

### Phase 4: Final Polish (quick_fix_engineer)
- Ensure the phone number is prominent.
- Add mobile-responsive adjustments.
- Fix any UI inconsistencies.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core Paywall and Chat components and logic.
2. quick_fix_engineer — Refine text, styles, and ensure the phone number is correctly formatted.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3
- **Scope:** 
    - Create `src/components/Paywall.tsx`: Show instructions for paying to `+256742841546`. Include a form for "Transaction ID".
    - Create `src/components/ChatRoom.tsx`: A standard chat interface with an input and message list.
    - Update `src/App.tsx`: Conditional rendering based on a `paid` state (persisted in `localStorage`).
- **Files:** `src/App.tsx`, `src/components/Paywall.tsx`, `src/components/ChatRoom.tsx`
- **Depends on:** none
- **Acceptance criteria:** App opens to a paywall. Clicking "Verify" (with any input) unlocks the ChatRoom. Refreshing the page keeps the user in the ChatRoom.

### 2. quick_fix_engineer
- **Phases:** 4
- **Scope:** 
    - Review text for clarity.
    - Ensure the payment number `+256742841546` is highlighted (bold/primary color).
    - Check mobile responsiveness of the chat bubbles.
- **Files:** `src/components/Paywall.tsx`, `src/components/ChatRoom.tsx`, `src/index.css`
- **Depends on:** frontend_engineer
- **Acceptance criteria:** UI looks professional and the payment instructions are unmistakable.

**Do not dispatch:** supabase_engineer (No backend allowed in this session).
