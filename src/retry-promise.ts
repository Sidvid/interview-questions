const promise = () =>
  new Promise((resolve, reject) => {
    const randomNumber = Math.floor(Math.random() * (100 + 1 - 1) + 1);
    setTimeout(() => {
      //   resolve("You got the response");
      if (randomNumber % 2 === 0) {
        resolve("You got the response");
      } else {
        reject("Opps!!!");
      }
    }, 2000);
  });
const retry = async (
  callback: () => Promise<any>,
  numberOfRetry: number,
  delay: number
) => {
  try {
    const response = await callback();
    console.log("rr", response);
    return response;
  } catch (error) {
    console.log("E", error);
    let updatedRetry = numberOfRetry - 1;
    if (updatedRetry === 0) {
      return new Error("Unable to get result....");
    }
    setTimeout(() => {
      retry(callback, updatedRetry, delay);
    }, delay);
  }
};
console.log(retry(promise, 5, 2000));
