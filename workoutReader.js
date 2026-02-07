const fs = require("fs");
const csv = require("csv-parser");

function workoutCalculator(filePath) {
  return new Promise((resolve) => {
    let workouts = [];
    let totalMinutes = 0;

    const stream = fs.createReadStream(filePath);

    stream
      .pipe(csv())
      .on("data", (row) => {
        workouts.push(row);
      })
      .on("end", () => {
        for (let i = 0; i < workouts.length; i++) {
          const minutes = Number(
            workouts[i].minutes ||
            workouts[i].duration ||
            workouts[i].workoutMinutes
          );

          if (!isNaN(minutes)) {
            totalMinutes += minutes;
          }
        }

        resolve({
          totalWorkouts: workouts.length,
          totalMinutes: totalMinutes
        });
      })
      .on("error", () => {
        resolve(null);
      });

    stream.on("error", () => {
      resolve(null);
    });
  });
}


if (require.main === module) {
  workoutCalculator("./data/workouts.csv").then((result) => {
    if (result) {
      console.log(`Total workouts: ${result.totalWorkouts}`);
      console.log(`Total minutes: ${result.totalMinutes}`);
    } else {
      console.log("Error reading workout file");
    }
  });
}

module.exports = { workoutCalculator };
