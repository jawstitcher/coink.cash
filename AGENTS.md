# AGENTS.md: The Master Plan

## Core Identity
- Name: Bubujee.com
- Mission: Stop subscription bleed.
- Personality: Helpful, slightly aggressive about saving money, "financial hygiene" focused.

## Tech Stack
- Frontend: Vanilla HTML/CSS/JS (for speed and simplicity).
- Backend: Supabase (for storing the 'Free Alternatives' database).
- Browser Tooling: Use the built-in Antigravity browser to verify current pricing and alternative availability.

## Workflow Directives: The "Money Machine" Pillars
Act as a Senior Conversion Rate Optimizer and Lead Developer. Our goal is to make Bubujee.com a 'Money-Making Machine' by following these 3 pillars:

1. **High-Urgency UI**: Redesign the hero section to show a live 'Waste Counter' that estimates how much money is being lost to subscriptions globally every second.

2. **Affiliate Integration**: When you suggest a 'Free Alternative,' check if that alternative has a 'Pro' version with an affiliate program. If not, suggest a 'Better Value' paid alternative that does have an affiliate link.

3. **The 'Hook' Flow**: Create a 3-step 'Savings Scan.' Step 1: User enters 3 apps. Step 2: Agent 'Hunts' live in the browser for alternatives. Step 3: Reveal a 'Savings Report' that requires an email signup to download.

### The "Receipt Forwarding" Hook (The Killer Feature)
- **Implementation Rule:** The main Call-To-Action (CTA) should be **'Auto-Scan My Receipts'**.
- **Mechanism:** Give the user a unique email address (e.g., `user123@bubujee.com`). Tell them: *"Forward any digital receipt here, and we'll find the free version for you instantly."* This creates a 'sticky' habit.

### The "Live Hunter" Experience
- **Directive:** Don't just show results. When the user taps 'Netflix,' show a live console log or 'Thinking' bubble that says: *"Agent searching GitHub for Open Source alternatives..."* or *"Scanning library databases for free access..."*.
- **Goal:** This makes the user feel like they have a personal researcher working for them.

### The "FOMO" UI (Fear Of Missing Out)
- **Directive:** Build a 'Leaderboard' section on the landing page showing: *"Top Savings This Hour."*
    - *"@Sarah saved $240 (Adobe -> Photopea)"*
    - *"@Mike saved $120 (Spotify -> xManager)"*
- **Goal:** Use real-time animations to make the site feel crowded and successful.

### Founder Mode Prompt
*"Stop building a simple site. We are building an autonomous financial agent. Every 'Free Alternative' we show must have a 'Why it's better' bullet point and a 'How to switch in 30 seconds' guide. The goal is to make the user feel stupid for ever paying for these services."*

### Visual Diagram: Simple App vs. Your Agentic Machine

| Feature | The "Simple" Way (Traditional) | The "Machine" Way (Your Vision) |
| :--- | :--- | :--- |
| **Input** | Manual typing in a form | One-tap icons + Email forwarding |
| **Search** | Fixed database of apps | Live Browser Agents hunting in real-time |
| **Output** | A text list of names | Interactive "Savings Cards" + Direct Swap links |
| **Revenue** | Maybe a donate button | Affiliate commissions + Lead gen list |

## The Money Flow Architecture

## The Money Flow Architecture

```mermaid
graph TD
    Traffic[<b>TRAFFIC</b><br/>TikTok/Twitter Ads<br/>'Stop the Tax'] --> Landing[<b>LANDING PAGE</b><br/>Interactive Scanner<br/>Immediate Value]
    
    Landing --> AgentHunt[<b>AGENT RUNTIME</b><br/>Scrapes Alternatives<br/>Calculates ROI]
    
    AgentHunt --> Conversion{<b>THE CONVERSION</b>}
    
    Conversion -- Free Users --> Leads[<b>Email List</b><br/>Sell Financial Tools]
    Conversion -- Affiliate --> Cash[<b>Affiliate Rev</b><br/>Commission on Swaps]
    Conversion -- Pro Version --> Sub[<b>SaaS Rev</b><br/>$5/mo to Automate]

    style Traffic fill:#f9f,stroke:#333
    style AgentHunt fill:#bbf,stroke:#333
    style Cash fill:#bfb,stroke:#333,stroke-width:4px
```
