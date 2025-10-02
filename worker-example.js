// worker-example.js
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

if (isMainThread) {
  console.log("Main thread: Starting worker...");

  const worker = new Worker(__filename, { workerData: 10 });
  worker.on("message", (result) => {
    console.log("Result from worker:", result);
  });

  console.log("Main thread continues...");
} else {
  // Simulate CPU-heavy task (factorial)
  const number = workerData;
  let result = 1;
  for (let i = 1; i <= number; i++) result *= i;

  parentPort.postMessage(result);
}
