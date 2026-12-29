const replies = {
  "!topic": "Today’s project is a two-color print.",
  "!gear": "The desk has a brayer and a soft block.",
  "!schedule": "The next session is Sunday at 14:00 UTC.",
};
const messages = [
  [0, "Fern", "!topic"],
  [4, "Fern", "!gear"],
  [5, "Quill", "!gear"],
  [9, "Cove", "Nice colors!"],
  [11, "Fern", "!unknown"],
  [16, "Quill", "!schedule"],
  [20, "Fern", "!schedule"],
  [25, "Quill", "!topic"],
];
function replay(events, cooldown) {
  if (!Number.isInteger(cooldown) || cooldown < 0 || cooldown > 3600)
    throw new RangeError("Choose a cooldown in whole seconds.");
  let previous = -1;
  const last = new Map();
  return events.map(([second, viewer, text]) => {
    if (!Number.isInteger(second) || second < 0 || second < previous)
      throw new RangeError("Use timestamps in chronological order.");
    previous = second;
    const command = text.trim().toLowerCase();
    const event = { second, viewer, text };
    if (!Object.hasOwn(replies, command)) return { ...event, status: "ignored" };
    const ready = last.has(viewer) ? last.get(viewer) + cooldown : second;
    if (second < ready) return { ...event, status: "waiting", remaining: ready - second };
    // Only a generated preview starts a new timer.
    last.set(viewer, second);
    return { ...event, status: "preview", reply: replies[command] };
  });
}
if (typeof module !== "undefined") module.exports = { replay, messages, replies };
