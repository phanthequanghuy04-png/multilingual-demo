export type MenuCategory = "coffee" | "tea" | "food" | "dessert";

export interface MenuItem {
  id: string;
  category: MenuCategory;
  /** Price in Vietnamese dong. */
  priceVnd: number;
  name: { en: string; vi: string };
  description: { en: string; vi: string };
  popular?: boolean;
  vegetarian?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  // Coffee
  {
    id: "ca-phe-phin",
    category: "coffee",
    priceVnd: 35000,
    name: { en: "Vietnamese drip coffee", vi: "Cà phê phin" },
    description: {
      en: "Slow-drip robusta with condensed milk, served hot or iced.",
      vi: "Cà phê robusta phin chậm với sữa đặc, dùng nóng hoặc đá.",
    },
    popular: true,
  },
  {
    id: "ca-phe-muoi",
    category: "coffee",
    priceVnd: 45000,
    name: { en: "Hue salt coffee", vi: "Cà phê muối" },
    description: {
      en: "The Hue classic — coffee with a salted cream foam on top.",
      vi: "Đặc sản Huế — cà phê với lớp kem mặn béo ngậy phía trên.",
    },
    popular: true,
  },
  {
    id: "ca-phe-trung",
    category: "coffee",
    priceVnd: 45000,
    name: { en: "Egg coffee", vi: "Cà phê trứng" },
    description: {
      en: "Whipped egg yolk and condensed milk over strong black coffee.",
      vi: "Lòng đỏ trứng đánh bông với sữa đặc trên cà phê đen đậm.",
    },
  },
  {
    id: "latte",
    category: "coffee",
    priceVnd: 55000,
    name: { en: "Cafe latte", vi: "Cà phê latte" },
    description: {
      en: "Espresso with steamed milk, made with beans roasted in Hue.",
      vi: "Espresso với sữa hấp, làm từ hạt rang tại Huế.",
    },
  },
  // Tea & drinks
  {
    id: "tra-sen",
    category: "tea",
    priceVnd: 40000,
    name: { en: "Lotus tea", vi: "Trà sen" },
    description: {
      en: "Green tea scented with lotus, served in a small clay pot.",
      vi: "Trà xanh ướp sen, phục vụ trong ấm đất nhỏ.",
    },
    popular: true,
  },
  {
    id: "tra-gung",
    category: "tea",
    priceVnd: 35000,
    name: { en: "Ginger honey tea", vi: "Trà gừng mật ong" },
    description: {
      en: "Fresh ginger, honey and lime — good on rainy Hue days.",
      vi: "Gừng tươi, mật ong và chanh — hợp với những ngày mưa Huế.",
    },
  },
  {
    id: "tra-dao",
    category: "tea",
    priceVnd: 45000,
    name: { en: "Iced peach tea", vi: "Trà đào" },
    description: {
      en: "Peach tea with fresh peach slices, lightly sweet.",
      vi: "Trà đào với đào tươi, ngọt nhẹ.",
    },
  },
  {
    id: "nuoc-ep",
    category: "tea",
    priceVnd: 40000,
    name: { en: "Fresh juice of the day", vi: "Nước ép tươi trong ngày" },
    description: {
      en: "Whatever is best at the market today — ask at the counter.",
      vi: "Tùy trái cây ngon nhất ở chợ hôm nay — hỏi tại quầy nhé.",
    },
    vegetarian: true,
  },
  // Hue dishes
  {
    id: "bun-bo-hue",
    category: "food",
    priceVnd: 65000,
    name: { en: "Bun bo Hue", vi: "Bún bò Huế" },
    description: {
      en: "Hue's famous spicy beef noodle soup, with lemongrass.",
      vi: "Bún bò Huế cay nồng, thơm sả — món nổi tiếng của xứ Huế.",
    },
    popular: true,
  },
  {
    id: "banh-mi",
    category: "food",
    priceVnd: 45000,
    name: { en: "Banh mi Hue", vi: "Bánh mì Huế" },
    description: {
      en: "Crusty baguette, pate, grilled pork and pickled vegetables.",
      vi: "Bánh mì giòn, pate, thịt nướng và đồ chua.",
    },
  },
  {
    id: "com-hen",
    category: "food",
    priceVnd: 50000,
    name: { en: "Com hen (clam rice)", vi: "Cơm hến" },
    description: {
      en: "Rice with tiny river clams, herbs and crispy pork crackling.",
      vi: "Cơm với hến sông, rau thơm và tóp mỡ giòn.",
    },
  },
  {
    id: "banh-beo",
    category: "food",
    priceVnd: 40000,
    name: { en: "Banh beo", vi: "Bánh bèo" },
    description: {
      en: "Small steamed rice cakes with shrimp, served in a tray.",
      vi: "Bánh bèo chén nhỏ với tôm, dọn theo khay.",
    },
    vegetarian: true,
  },
  // Desserts
  {
    id: "che",
    category: "dessert",
    priceVnd: 30000,
    name: { en: "Che (sweet dessert soup)", vi: "Chè" },
    description: {
      en: "Sweet beans, jelly and coconut milk over crushed ice.",
      vi: "Đậu ngọt, thạch và nước cốt dừa trên đá bào.",
    },
    vegetarian: true,
  },
  {
    id: "xoi-xoai",
    category: "dessert",
    priceVnd: 55000,
    name: { en: "Mango sticky rice", vi: "Xôi xoài" },
    description: {
      en: "Sticky rice with coconut milk and ripe mango.",
      vi: "Xôi nếp với nước cốt dừa và xoài chín.",
    },
    vegetarian: true,
  },
  {
    id: "banh-flan",
    category: "dessert",
    priceVnd: 25000,
    name: { en: "Flan (caramel custard)", vi: "Bánh flan" },
    description: {
      en: "Silky caramel custard, made every morning.",
      vi: "Bánh flan mềm mịn với caramel, làm mới mỗi sáng.",
    },
    vegetarian: true,
  },
  {
    id: "kem-dua",
    category: "dessert",
    priceVnd: 40000,
    name: { en: "Coconut ice cream", vi: "Kem dừa" },
    description: {
      en: "Coconut ice cream in a young coconut, with peanuts.",
      vi: "Kem dừa trong trái dừa non, rắc đậu phộng.",
    },
    popular: true,
    vegetarian: true,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  "coffee",
  "tea",
  "food",
  "dessert",
];
