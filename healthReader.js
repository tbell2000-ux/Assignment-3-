const fs = require("fs").promises;

async function healthMetricsCounter(filePath) {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    const jsonData = JSON.parse(data);

    // Determine the array to count
    let metricsArray = [];
    if (Array.isArray(jsonData)) {
      
      metricsArray = jsonData;
    } else if (Array.isArray(jsonData.metrics)) {
      
      metricsArray = jsonData.metrics;
    }

    const totalHealthEntries = metricsArray.length;
    return { totalHealthEntries };
  } catch (error) {
    
    return null;
  }
}

module.exports = { healthMetricsCounter };
