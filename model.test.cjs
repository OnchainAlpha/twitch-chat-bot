const test = require("node:test");
const assert = require("node:assert/strict");
const { replay, messages, replies } = require("./model.js");
test("viewers have independent clocks shared across commands", () => {
  const run = replay(messages, 20);
  assert.equal(run[1].remaining, 16);
  assert.equal(run[2].reply, replies["!gear"]);
  assert.equal(run[5].remaining, 9);
  assert.equal(run.filter((row) => row.status === "preview").length, 4);
});
test("blocked and unknown messages do not reset the clock", () => {
  const run = replay(messages, 20);
  assert.equal(run[4].status, "ignored");
  assert.equal(run[6].status, "preview");
  assert.equal(run[7].status, "preview");
});
test("zero delay permits simultaneous recognized requests", () => {
  const run = replay(
    [
      [0, "Fern", " !TOPIC "],
      [0, "Fern", "!gear"],
      [0, "Fern", "constructor"],
    ],
    0,
  );
  assert.deepEqual(
    run.map((row) => row.status),
    ["preview", "preview", "ignored"],
  );
});
test("chronology and cooldown values are validated", () => {
  assert.throws(
    () =>
      replay(
        [
          [3, "Fern", "!gear"],
          [2, "Fern", "!gear"],
        ],
        10,
      ),
    RangeError,
  );
  assert.throws(() => replay(messages, -1), RangeError);
});
