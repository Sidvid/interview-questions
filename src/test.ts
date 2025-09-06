const prom = (count: number) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Resolved ${count}`);
    }, 5000);
  });
async function send() {
  for (let i = 0; i < 10; i++) {
    try {
      const response = await prom(i);
      console.log(response);
    } catch (error) {}
  }
}
send();
