const prom1 = Promise.resolve("Hello this is first promise");
const prom2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("THis is promise two");
  }, 4000);
});
const prom3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("THis is rejected promise");
  }, 1000);
});
Function.prototype.myAllSettled = function (allTasks = []) {
  return new Promise((resolve, reject) => {
    const result = [];
    let count = 0;
    allTasks.forEach(async (promise, index) => {
      if (count === allTasks.length) {
        resolve(result);
      }
      try {
        const response = await promise;
        result[index] = {
          response,
          index,
          status: "success",
        };
        count++;
        if (count === allTasks.length) {
          resolve(result);
        }
      } catch (error) {
        count++;
        result[index] = {
          response: error,
          index,
          status: "failed",
        };
        if (count === allTasks.length) {
          resolve(result);
        }
      }
    });
  });
};
Promise.myAllSettled([prom1, prom2, prom3]).then((message) => {
  console.log("->", message);
});
