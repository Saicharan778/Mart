const data = [
  {
    img: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/3dbe4c89fbf0003d.png?q=100",
    name: "Minutes",
  },
  {
    img: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/cd6aca4f61e8ea95.png?q=100",
    name: "Mobiles",
  },
  {
    img: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/9c64dfa667885ca9.png?q=100",
    name: "Appliances",
  },
  {
    img: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/4d6b13d5a0e0724a.png?q=100",
    name: "Electronics",
  },
  {
    img: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/ec2982e5564fe07c.png?q=100",
    name: "Fashion",
  },
  {
    img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/febcb9896245caf4.png?q=100",
    name: "Kitchen",
  },
  {
    img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/3d7144345bbcf2e4.png?q=100",
    name: "Beauty & Toys",
  },
  {
    img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/cddd92e134ba3ea9.png?q=100",
    name: "Furniture",
  },
  {
    img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/d9eea6cd0e7b68bb.png?q=100",
    name: "Flight Bookings",
  },
  {
    img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/2ebb95ec20eae8f1.png?q=100",
    name: "Grocery",
  },
];
const pData = [
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/mobile/o/d/1/-original-imahggetmzzanrty.jpeg?q=80",
    name: "Apple Iphone 16",
    price: "From $799",
  },
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/mobile/f/a/6/-original-imahfz2tnafhmagr.jpeg?q=80",
    name: "Galaxy S24",
    price: "From $669",
  },
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/mobile/z/u/l/-original-imahhqjwyzsjyfvn.jpeg?q=80",
    name: "MotoRola G57 Power",
    price: "From $200",
  },
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/mobile/m/n/v/-original-imahavdveeghweea.jpeg?q=80",
    name: "Vivo T4x 5G",
    price: "From $450",
  },
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/mobile/o/2/g/-original-imahbr2cz5apcwze.jpeg?q=80",
    name: "Poco x7 pro",
    price: "From $299",
  },
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/mobile/t/m/g/-original-imahcfwmrnwy9zgn.jpeg?q=80",
    name: "Galaxy S24 FE",
    price: "From $499",
  },
];
const iData = [
  {
    img4: "https://rukminim1.flixcart.com/fk-p-flap/520/280/image/0a995f7e8c353c78.jpg?q=80",
  },
  {
    img4: "https://rukminim1.flixcart.com/fk-p-flap/520/280/image/92f0ef4ce3c47d5e.jpg?q=80",
  },
  {
    img4: "https://rukminim1.flixcart.com/fk-p-flap/520/280/image/e8b5fedc1c57580a.jpg?q=80",
  },
  {
    img4: "https://rukminim1.flixcart.com/fk-p-flap/520/280/image/bc43b7fa7bfe6e0d.jpg?q=80",
  },
  {
    img4: "https://rukminim1.flixcart.com/fk-p-flap/520/280/image/bd31c8f12ab4f72d.jpg?q=80",
  },
  {
    img4: "https://rukminim1.flixcart.com/fk-p-flap/520/280/image/ebdb4531357c9328.png?q=80",
  },
];
const sData = [
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/television/l/o/i/-original-imahdztawzu8ups9.jpeg?q=80",
    name: "55'' 4k TV's",
    price: "From $378",
  },
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/refrigerator-new/q/5/g/-original-imahg65j3ryrsfyt.jpeg?q=80",
    name: "Refrigirator",
    price: "From $465",
  },
  {
    img: "https://rukminim1.flixcart.com/image/120/120/xif0q/microwave-new/s/x/b/-original-imahd82ez72afreh.jpeg?q=80",
    name: "Micro-Owens",
    price: "From $159",
  },
  {
    img: "https://rukminim1.flixcart.com/fk-p-flap/120/120/image/8db7cd543e40cdff.jpg?q=80",
    name: "kitchen-essentials",
    price: "From $378",
  },
  {
    img: "https://rukminim1.flixcart.com/fk-p-flap/120/120/image/48c63704ed615114.jpg?q=80",
    name: "Water Purifiers",
    price: "From $99",
  },
  {
    img: "https://rukminim1.flixcart.com/fk-p-flap/120/120/image/c737b14d75765a95.jpg?q=80",
    name: "Fans-Geysers",
    price: "From $50",
  },
];
export function getImgData(setImageData) {
  return setImageData(data);
}
export function getPhoneData(setPhoneData) {
  return setPhoneData(pData);
}
export function getSection_4_Data(setSection_4) {
  return setSection_4(iData);
}
export function getSection_5_Data(setSection_5) {
  return setSection_5(sData);
}
