const animalData = [
  {
    name: "dog",
    color: "black",
  },
  {
    name: "cow",
    color: "white",
  },
];
const carData = [
  {
    model: "2025",
    company: "Maruti",
  },
  {
    model: "2022",
    company: "Mahindra",
  },
];
interface Data<T> {
  allData: T[];
  key: keyof T;
}
type ReturnType<T> = T & { id: string };
const uniqueKeyAdder = <T>({ allData, key }: Data<T>): ReturnType<T>[] => {
  return allData.map((values, index) => ({ ...values, id: String(index) }));
};

uniqueKeyAdder({ allData: animalData, key: "color" });
uniqueKeyAdder({ allData: carData, key: "company" });
