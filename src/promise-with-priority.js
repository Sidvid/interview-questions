const prom1 = Promise.resolve("Hello this is first promise");
const prom2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("THis is promise two");
  }, 4000);
});
const prom3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("THis is rejected promise");
    8;
  }, 1000);
});
const priorityPromise = (allTasks = []) => {
  const updateByPriority = allTasks.sort((a, b) => a.priority - b.priority);

  let count = 0;
  let result = [];
  updateByPriority.forEach(async (elem) => {
    try {
      const response = await elem.task;
      console.log(response);
      result.push(response);
      count++;
      if (count === updateByPriority.length) {
        return result;
      }
    } catch (error) {
      count++;
      result.push(error);
      console.log(error);

      if (count === updateByPriority.length) {
        return result;
      }
    }
  });
};
console.log(
  priorityPromise([
    { priority: 2, task: prom1 },
    { priority: 1, task: prom2 },
    { priority: 0, task: prom3 },
  ])
);
