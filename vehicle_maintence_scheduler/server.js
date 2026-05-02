
const logMsg = (msg) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${msg}`);
};
const getLocalData = () => {
  logMsg("Preparing local dataset (API requires auth token)");
  return {
    depotInfo: [{ depotCode: "D1", hours: 10 }],
    vehicleTasks: [
      { vid: 1, time: 2, score: 10 },
      { vid: 2, time: 4, score: 20 },
      { vid: 3, time: 6, score: 30 },
      { vid: 4, time: 3, score: 15 }
    ]
  };
};
const buildSchedule = (taskList, limit) => {
  logMsg("Computing optimal schedule");
  const enriched = taskList.map(task => ({
    ...task,
    efficiency: task.score / task.time
  }));
  const sorted = enriched.sort((a, b) => b.efficiency - a.efficiency);
  let used = 0;
  let totalScore = 0;
  const finalSet = sorted.filter(task => {
    if (used + task.time <= limit) {
      used += task.time;
      totalScore += task.score;
      return true;
    }
    return false;
  });
  return {
    tasks: finalSet,
    usedTime: used,
    gainedScore: totalScore
  };
};
const execute = () => {
  logMsg("Scheduler execution started");
  const { depotInfo, vehicleTasks } = getLocalData();
  if (!depotInfo.length) {
    logMsg("No depot available");
    return;
  }
  const capacity = depotInfo[0].hours;
  const output = buildSchedule(vehicleTasks, capacity);
  console.log("\n******** VEHICLE MAINTENANCE PLAN ********\n");
  console.log(`Available Capacity : ${capacity} hrs\n`);
  console.log("Chosen Tasks:");
  console.log("------------------------------------------");
  output.tasks.forEach((t, i) => {
    console.log(
      `${i + 1}) ID:${t.vid} | Duration:${t.time} | Impact:${t.score}`
    );
  });

  console.log("------------------------------------------");

  console.log(`Time Consumed : ${output.usedTime}`);
  console.log(`Impact Gained : ${output.gainedScore}`);

  console.log("\n*****************************************\n");
};

// Start program
execute();