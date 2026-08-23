# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q230: Why should form state remain separate from saved node configuration?**

Mental model: Typing is a draft. The graph is the last committed configuration. Separating them gives you dirty detection, cancel, and a graph that stays valid while the user is mid-sentence.

Example: FlowOps drawer uses React Hook Form. Save copies values into `editorReducer`. The canvas badge reads `validateWorkflow` on reducer state, not on each keystroke.

Failure / tradeoff: Binding inputs directly to the node makes cancel impossible and can publish half an email address. The opposite extreme, never writing until publish, hides mistakes until too late. Commit on Save is the middle.

**Q231: How would you type different configurations for different node types?**

Mental model: A discriminated union on `type`. Each member lists the fields that type needs. Zod's matching discriminated union validates at runtime. After `if (node.type === "delay")`, `duration` exists.

Example: `TriggerConfig` with `eventName`; `DelayConfig` with `duration` and `unit`. Not one interface with every field optional.

Failure / tradeoff: Optional fields on a single blob compile, then you read `target` on a trigger and get `undefined`. A `switch` without `never` in the default branch will miss a new type.

**Q232: What should happen when selection changes while a configuration form is dirty?**

Mental model: Stop. Ask save, discard, or stay. Save validates then commits and continues. Discard `reset`s and continues. Stay leaves selection and form as they are.

Example: Editing a delay duration, then clicking an action node. FlowOps modal blocks the selection action until the choice.

Failure / tradeoff: Auto-save on blur can store invalid values. Auto-discard is silent data loss. Queuing the selection without asking looks like a freeze.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open `handbook/fixtures/persist-react-flow-internals.md` after day-05 `learn.md`

## If you missed this day

Resume with this day folder. Do not skip ahead.
