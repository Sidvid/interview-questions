function sampler(callback: (count: number) => void, retry: number) {
  let count = 1;
  return function () {
    if (count % retry === 0) {
      callback(count);
    }
    count++;
  };
}
function callMe(count: number) {
  console.log("This is function", count);
}
const sample = sampler(callMe, 5);
sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
