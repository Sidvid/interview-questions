const prom1 = Promise.resolve("Hello this is first promise");
const prom3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("THis is promise Three");
  }, 2000);
});
const prom2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("THis is promise two");
  }, 6000);
});
const seriesManager = (allTasks = []) => {
  allTasks.forEach(async (promise, index) => {
    try {
      const response = await promise;
      console.log("R->", response);
    } catch (error) {}
  });
};
seriesManager([prom1, prom2, prom3]);
