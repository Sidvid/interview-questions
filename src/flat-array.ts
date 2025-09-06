let arr = [1, 2, [1, 2], [1, [1, 2, [6, 8]]]];
const flattenArray = (array: any[]) => {
  let newArr: any[] = [];

  array.forEach((elem) => {
    if (Array.isArray(elem)) {
      const updateArr: any = flattenArray(elem);
      newArr = [...newArr, ...updateArr];
    } else {
      newArr.push(elem);
    }
  });
  return newArr;
};
console.log(flattenArray(arr));
