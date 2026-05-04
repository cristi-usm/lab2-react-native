// Static image map.
// React Native's require() does NOT accept dynamic strings,
// so we map JSON image keys to static require() calls here.

const imageMap = {
  item1: require('../../assets/items/item1.png'),
  item2: require('../../assets/items/item2.png'),
  item3: require('../../assets/items/item3.png'),
  item4: require('../../assets/items/item4.png'),
  item5: require('../../assets/items/item5.png'),
  item6: require('../../assets/items/item6.png'),
  item7: require('../../assets/items/item7.png'),
  item8: require('../../assets/items/item8.png'),
};

export default imageMap;
