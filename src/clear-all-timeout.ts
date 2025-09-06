class Timer {
  private allTimers: number[] = [];
  setTimeout(fn: () => void, delay: number) {
    let timer = setTimeout(fn, delay);
    this.allTimers.push(timer);
  }
  clearAllTimeouts() {
    this.allTimers.forEach((item) => {
      clearTimeout(item);
    });
  }
}
const t1 = new Timer();
const fn = (index: number) => {
  console.log(`This is call ${index}`);
};
t1.setTimeout(() => fn(1), 1000);
t1.setTimeout(() => fn(2), 1000);
t1.setTimeout(() => fn(3), 1000);
t1.setTimeout(() => fn(4), 1000);
t1.setTimeout(() => fn(5), 1000);
t1.setTimeout(() => fn(7), 1000);
