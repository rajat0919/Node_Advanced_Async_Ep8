// simple-queue.js
class TaskQueue {
  constructor() {
    this.queue = [];
    this.running = false;
  }

  addTask(task) {
    this.queue.push(task);
    this.runNext();
  }

  async runNext() {
    if (this.running || this.queue.length === 0) return;
    this.running = true;
    const task = this.queue.shift();
    await task();
    this.running = false;
    this.runNext();
  }
}

const queue = new TaskQueue();

function asyncTask(id, delay) {
  return async () => {
    console.log(`Starting task ${id}`);
    await new Promise((r) => setTimeout(r, delay));
    console.log(`Completed task ${id}`);
  };
}

queue.addTask(asyncTask(1, 1000));
queue.addTask(asyncTask(2, 2000));
queue.addTask(asyncTask(3, 1500));
