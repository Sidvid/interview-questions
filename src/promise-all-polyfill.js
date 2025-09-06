const prom1 = Promise.resolve("Hello this is first promise");
const prom2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("THis is promise two");
  }, 1000);
});
const prom3 = "This is not a promise";
Function.prototype.myAll = function (allTasks = []) {
  return new Promise((resolve, reject) => {
    const result = [];
    let count = 0;
    allTasks.forEach(async (promise, index) => {
      try {
        const response = await promise;
        result.push(response);
        count++;
        if (count === allTasks.length) {
          resolve(result);
        }
      } catch (error) {
        reject(error);
      }
    });
  });
};
Promise.myAll([prom1, prom2, prom3])
  .then((m) => {
    console.log("S", m);
  })
  .catch((error) => {
    console.log("E", error);
  });
