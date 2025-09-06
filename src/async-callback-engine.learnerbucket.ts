class Engine {
  private count = 0;
  private engineType: "LIFO" | "FIFO";
  private queue: (() => Promise<any>)[] = [];
  constructor(engineType: "LIFO" | "FIFO" = "FIFO") {
    this.engineType = engineType;
  }
  process(callback: () => Promise<any>) {
    if (this.count < 2) {
      this.runTask(callback);
    } else {
      if (this.engineType === "FIFO") {
        this.queue.push(callback);
      } else {
        this.queue.unshift(callback);
      }
    }
  }
  async runTask(task: () => Promise<any>) {
    this.count++;

    task()
      .then((message) => {
        console.log("Task executed", message);
      })
      .catch()
      .finally(() => {
        this.count--;
        this.runNext();
      });
  }
  async runNext() {
    if (this.count < 2 && this.queue.length > 0) {
      const next =
        this.engineType === "FIFO" ? this.queue.shift()! : this.queue.pop()!;
      this.runTask(next as any);
    }
  }
}
const callAPI = (index: number) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(index);
    }, 1000 * index);
  });
const eng = new Engine();
eng.process(() => callAPI(1));
eng.process(() => callAPI(2));
eng.process(() => callAPI(3));
eng.process(() => callAPI(4));
eng.process(() => callAPI(5));
eng.process(() => callAPI(6));
eng.process(() => callAPI(7));
eng.process(() => callAPI(8));
eng.process(() => callAPI(9));
eng.process(() => callAPI(10));
