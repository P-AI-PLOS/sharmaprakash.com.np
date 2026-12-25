# Plan: choosing a model for a CRM, two posts

Owner's request, 2026-12-25: one article on the published benchmarks, and our own evaluation as a follow-up. Sonnet writes, the owner publishes.

**Reader:** a developer or founder who adds AI features to a business app and has to pick a model without a research team.

## Post 1: What public benchmarks can tell you about a model for your CRM

- **Question answered:** can I choose from published numbers instead of paying for my own test?
- **Answer:** use them to pick three or four candidates. They cannot tell you who promised what in your meetings.
- **Shape:** the job (summaries, tasks with owners and dates) → four benchmarks, one short section each: what it measures, what it found, what it cannot tell you, licence → vendor claims → how to build a shortlist → link to post 2.
- **Must include:** the Vectara table with its date, and the surprise that cheap DeepSeek V4.1 Flash leads the larger, dearer models listed; that the board tests documents, not meetings; that newer Claude versions are not on it.

## Post 2: I tested five models on my own meetings

- **Question answered:** which one finds the tasks, owners and dates, how fast, and for how much?
- **Shape:** the test (18 invented meetings, the app's real prompts) → results table → what went wrong and whose fault it was (several were ours) → thinking on and off → what the test cannot say → how to build a small one yourself with promptfoo.
- **Waits for:** the final result files. No number goes in before that.

## Rules for both

- First person for the owner's decisions; never "I built" for what agents or upstream projects did. Say that AI agents ran the test and helped write.
- Every number has a source link and the date it was read. Copy, never round up or estimate.
- State limits next to the result, not at the end.
- Open-weights models: follow the Artificial Analysis rule in `AGENTS.md`.
- No customer data, keys, internal addresses, or what RecapCRM's production runs on.
- `draft: true` until the owner publishes.
