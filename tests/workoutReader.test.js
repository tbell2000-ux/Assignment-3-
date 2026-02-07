const path = require("path");
const fs = require("fs/promises");
const { workoutCalculator } = require("../workoutReader");

const TEST_FILE = path.join(__dirname, "test-workouts.csv");

beforeAll(async () => {
  const csvData = `date,minutes
2024-01-01,30
2024-01-02,45
2024-01-03,25`;

  await fs.writeFile(TEST_FILE, csvData);
});

afterAll(async () => {
  try {
    await fs.unlink(TEST_FILE);
  } catch {
    
  }
});

describe("workoutCalculator", () => {
  test("reads a valid CSV file", async () => {
    const result = await workoutCalculator(TEST_FILE);

    expect(result).not.toBeNull();
    expect(result.totalWorkouts).toBe(3);
    expect(result.totalMinutes).toBe(100);
  });

  test("returns null when CSV file is missing", async () => {
    const result = await workoutCalculator("missing.csv");
    expect(result).toBeNull();
  });
});
