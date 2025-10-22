import fruits from "./fruits.json";
const images = {
  "apple.jpg": require("./../assets/apple.jpg"),
  "strawberry.webp": require("./../assets/strawberry.webp"),
  "blueberry.jpg": require("./../assets/blueberry.jpg"),
  "banana.webp": require("./../assets/banana.webp"),
  "mango.png": require("./../assets/mango.png"),
  "watermelon.jpg": require("./../assets/watermelon.jpg"),
  "orange.webp": require("./../assets/orange.webp"),
  "raspberry.jpg": require("./../assets/raspberry.jpg"),
};

const fruitsImages = fruits.map((fruit) => ({
  ...fruit,
  imaginea: images[fruit.file],
}));

export default fruitsImages;
