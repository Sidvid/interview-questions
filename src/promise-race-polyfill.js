const prom1 = Promise.resolve("Hello this is first promise");
const prom2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("THis is promise two");
  }, 1000);
});

Function.prototype.myRace = function (allTasks = []) {
  return new Promise((resolve, reject) => {
    allTasks.forEach(async (promise) => {
      try {
        const response = await promise;
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });
  });
};
Promise.myRace([prom1, prom2])
  .then((message) => {
    console.log("This promise wins the race", message);
  })
  .catch((error) => {
    console.log("Error got in any one the api", error);
  });
