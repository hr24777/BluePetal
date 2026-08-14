import candleImage from "../assets/images/Candle.png";
import resinImage from "../assets/images/Resin.png";
import giftImage from "../assets/images/Gift.jpg";

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Sunflower Candle",
    description: "A warm floral candle handmade with care.",
    price: 699,
    image: candleImage,
    category: "Candles",
  },
  {
    id: 2,
    name: "Botanical Pendant",
    description: "A delicate keepsake with a real preserved flower.",
    price: 599,
    image: resinImage,
    category: "Resin Art",
  },
  {
    id: 3,
    name: "Floral Gift Set",
    description: "A thoughtful handmade collection for someone special.",
    price: 899,
    image: giftImage,
    category: "Gifts",
  },
];