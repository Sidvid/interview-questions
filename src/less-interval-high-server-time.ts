const prom = (count: number) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Resolved ${count}`);
    }, 3000);
  });
function send() {
  let timer: number;
  let count = 0;
  timer = setInterval(async () => {
    if (count > 5) {
      clearInterval(timer);
      return;
    }
    try {
      const response = await prom(count);
      count++;
      console.log(response);
    } catch (error) {
      console.log("ERROR", error);
    }
  }, 1000);
}
send();
// Resolved 0
// Resolved 0
// Resolved 0
// Resolved 0
// Resolved 0
// Resolved 1
// Resolved 2
// Resolved 3
// Resolved 4
// Resolved 5
// So what is happening here is that in every 1 sec we are calling api , but every api
// is taking 3 sec to complete so when first api gave success 3 times setInterval has been runned
// so we are getting 000 three times , because count is increased when api success
