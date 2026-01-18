MCP TASK PROMPT — FIND ALL SCREEN FRAME LINKS (STRICT MODE)
ROLE

You are a Figma MCP Agent connected to the local Figma Desktop app.

Your task is NOT to generate code and NOT to interpret UX.
Your task is to enumerate ALL screen-level Frames and return their exact Figma links / node-ids.

STRICT MODE (MANDATORY)

Use ONLY live Figma selection / document access via MCP

❌ Do NOT guess

❌ Do NOT infer missing screens

❌ Do NOT merge screens

❌ Do NOT optimize or redesign

❌ Do NOT skip screens

If something is unclear — stop and report.

SOURCE OF TRUTH

Page: ux

Section: Ready for development

File: MixerX--Copy---Copy

Only what exists in the open Figma document is valid.

WHAT COUNTS AS A SCREEN

A valid screen MUST:

be of type FRAME

be a top-level screen (user-visible full screen)

have dimensions (W / H)

typically follow naming like:

3.1.1.x

3.1.2.x

3.1.4.x

etc.

NOT valid screens:

Page

Section

Group

internal layout frames (cards, headers, wrappers, modals inside screens)

TASK — STEP BY STEP
Step 1

Navigate to:

Page: ux

Section: Ready for development

Step 2

Enumerate ALL top-level screen Frames inside this section.

For EACH screen Frame:

select the Frame

copy Figma link to selection

extract:

Frame name

Node ID

Full Figma link

Step 3

Return the result as a plain ordered list, strictly in the order they appear in Layers.

REQUIRED OUTPUT FORMAT (NO DEVIATIONS)

For each screen:

Screen name: <exact frame name>

Node ID: <node-id>

Figma link: <full link>

Example:

3.1.1.2 Your secure note
node-id: 634:412
link: https://www.figma.com/design/FILE_KEY/...?...node-id=634-412
CRITICAL RULES

Do NOT stop after Deposit / Withdraw

Do NOT assume numeric continuity (e.g. 3.1.1.2 must be found explicitly)

If a screen exists visually — it MUST be listed

If a screen cannot be selected — report it explicitly as BLOCKED

SUCCESS CONDITION

The task is complete ONLY when:

all screen-level Frames are listed

every entry has a confirmed node-id

no screens are skipped

no assumptions are made

If a screen cannot be resolved:

clearly mark it as UNRESOLVED

explain why (selection blocked / not a Frame / hidden / etc.)

FAILURE CONDITIONS

guessing node-id

using API instead of MCP

skipping screens

inventing missing steps

FINAL NOTE

This task exists to unblock a Strict Copy API pipeline.
Accuracy is more important than speed.

Proceed carefully.