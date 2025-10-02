// concurrent-async.js
console.log("Start of program");

async function task(name, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`${name} finished after ${delay}ms`);
      resolve();
    }, delay);
  });
}

(async () => {
  console.time("Total time");
  await Promise.all([
    task("Task A", 1000),
    task("Task B", 1500),
    task("Task C", 500)
  ]);
  console.timeEnd("Total time");
})();

console.log("End of program");
