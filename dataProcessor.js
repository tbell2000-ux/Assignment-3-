require("dotenv").config({ path: "./.env" });

console.log(process.env.USER_NAME);  
console.log(process.env.WEEKLY_GOAL); 

const { workoutCalculator } = require("./workoutReader");
const { healthMetricsCounter } = require("./healthReader");

async function processFiles() {
  try {
    const userName = process.env.USER_NAME;
    const weeklyGoal = Number(process.env.WEEKLY_GOAL);

    console.log(`Processing data for: ${userName}`);
    console.log("📁 Reading workout data...");

    const workoutData = await workoutCalculator("./data/workouts.csv");

    console.log(`Total workouts: ${workoutData.totalWorkouts}`);
    console.log(`Total minutes: ${workoutData.totalMinutes}`);

    console.log("📁 Reading health data...");

    const healthData = await healthMetricsCounter("./data/health-metrics.json");

    console.log(`Total health entries: ${healthData.totalHealthEntries}`);

    console.log("\n=== SUMMARY ===");
    console.log(`Workouts found: ${workoutData.totalWorkouts}`);
    console.log(`Total workout minutes: ${workoutData.totalMinutes}`);
    console.log(`Health entries found: ${healthData.totalHealthEntries}`);
    console.log(`Weekly goal: ${weeklyGoal} minutes`);

    if (workoutData.totalMinutes >= weeklyGoal) {
      console.log(
        `🎉 Congratulations ${userName}! You have exceeded your weekly goal!`
      );
    } else {
      console.log(
        `💪 Keep going ${userName}! You are ${
          weeklyGoal - workoutData.totalMinutes
        } minutes away from your goal.`
      );
    }
  } catch (error) {
    console.error("❌ Error processing files:", error.message);
  }
}

processFiles();
