class Shop {
  constructor() {
    this.data = [];
  }
  add(timestamp, price) {
    this.data.push([timestamp, price]);
  }
  highestPrice(timestamp) {
    let max = this.data.find((elem) => elem[0] === timestamp)[1];
    this.data.forEach((elem) => {
      if (elem[0] === timestamp) {
        if (elem[1] > max) {
          max = elem[1];
        }
      }
    });
    return max;
  }
}
const c1 = new Shop();
c1.add(1, 4);
c1.add(1, 2);
c1.add(1, 5);
c1.add(1, 1);
c1.add(1, 9);
c1.add(2, 1);
c1.add(2, 5);
console.log(c1.highestPrice(2));
