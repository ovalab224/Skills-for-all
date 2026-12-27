---
name: update-plan
description: Incrementally updates existing task plans, roadmaps, and todo checklists without rewriting from scratch. Preserves completed tasks, untouched sections, and existing structure while applying targeted modifications.
---

# Update Plan (Surgical Delta Protocol)

A specialized skill for maintaining and updating execution plans, roadmaps, polishing checklists, and specification documents without destructive rewrites.

## Core Mandates

1. **Never Rewrite from Scratch**:
   - Do NOT replace the whole document with a newly generated plan.
   - Existing headings, structure, original tasks, phase names, and metadata MUST remain intact.

2. **Absolute Preservation of Unchanged Content**:
   - **Completed Items `[x]`**: Never uncheck or omit completed tasks unless explicitly instructed to revert them.
   - **Unrelated Sections**: If a phase, module, or backlog list is not affected by the new change, keep it 100% verbatim. Do not rephrase, summarize, or discard it.

3. **Surgical Delta (Point-Targeted Updates)**:
   - Identify the exact section, bullet, or phase where changes occur.
   - Apply edits strictly to the affected lines:
     - Mark superseded tasks as deprecated or modified (e.g., `~~old task~~` or updated description).
     - Insert newly required subtasks directly under their respective parent milestones.
     - Adjust pending `[ ]` tasks to align with the new requirement.

4. **Diff Transparency**:
   - When presenting the updated plan, always highlight the specific changes made (e.g., "Added 2 tasks under Phase 3", "Updated requirement in Task 4.2").

---

## Execution Workflow

### Step 1: Read and Anchor the Existing Plan
- Locate the active plan document (e.g., `polishing.md`, `plan.md`, `ROADMAP.md`).
- View the file using line ranges or exact inspection to understand its structure and completed milestones.

### Step 2: Isolate the Delta
- Determine strictly what needs to change:
  - *New requirement introduced?* -> Insert new checklist item in the appropriate section.
  - *Requirement pivoted/cancelled?* -> Update or strike out that specific bullet.
  - *Scope increased?* -> Add child bullets or refine the specific task description.
  - *Unrelated phases?* -> Leave completely untouched.

### Step 3: Apply Targeted Patching
- Use surgical tools like `replace_file_content` or `multi_replace_file_content`.
- Avoid overwriting the entire file unless structurally unavoidable.

### Step 4: Verification Checklist
Before completing the update, verify:
- [ ] Are all previously checked `[x]` tasks still checked?
- [ ] Are all unrelated phases/sections still present verbatim?
- [ ] Were modifications restricted solely to the requested changes?
- [ ] Is the document syntax (markdown checklists, headings) preserved cleanly?

---

## Anti-Patterns (STRICTLY FORBIDDEN)

- ❌ **The Clean Slate Fallacy**: Deleting an entire 150-line plan and outputting a generic 20-line replacement.
- ❌ **Silent Loss of History**: Dropping completed tasks, previous notes, or context that was already documented.
- ❌ **Unnecessary Rephrasing**: Rewording headings or bullets that have nothing to do with the requested change.
