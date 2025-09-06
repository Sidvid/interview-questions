const prom3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("THis is rejected promise");
    8;
  }, 1000);
});
const retry = async (task, numberOfRetry, errorMessage) => {
  if (numberOfRetry === 0) {
    console.log(errorMessage);
    return;
  }
  let timer;
  try {
    const response = await task;
    return response;
  } catch (error) {
    console.log("OOPppsss failed...Retrying in 1 sec");
    clearTimeout(timer);
    timer = setTimeout(() => {
      console.log("Now retry......");

      retry(task, numberOfRetry - 1, errorMessage);
    }, 1000);
  }
};
retry(prom3, (numberOfRetry = 5), (errorMessage = "Ohh Failed"));
