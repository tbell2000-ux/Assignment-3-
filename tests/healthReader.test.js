const path = require("path");
const fs = require("fs/promises");
const { healthMetricsCounter } = require("../healthReader");

const TEST_FILE = path.join(__dirname, "test-health.json");

beforeAll(async () => {
  const testData = [
    { type: "heart rate", value: 72 },
    { type: "steps", value: 8000 },
    { type: "sleep", value: 7 }
  ];

  await fs.writeFile(TEST_FILE, JSON.stringify(testData));
});

afterAll(async () => {
  try {
    await fs.unlink(TEST_FILE);
  } catch {
    
  }
});

describe("healthMetricsCounter", () => {
  test("reads a valid JSON file", async () => {
    const result = await healthMetricsCounter(TEST_FILE);

    expect(result).not.toBeNull();
    expect(result.totalHealthEntries).toBe(3);
  });

  test("returns null when JSON file is missing", async () => {
    const result = await healthMetricsCounter("missing.json");
    expect(result).toBeNull();
  });
});
