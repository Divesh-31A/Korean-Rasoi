import ramenImg from '../assets/ramen.jpg'
import paneerBowlImg from '../assets/pannerbowl.jpg'
import friedRiceImg from '../assets/kimchifiredrice.jpg'
import chickenImg from '../assets/chicken.jpeg'
import tteokbokkiImg from '../assets/tteokbokki.webp'
import manduImg from '../assets/mandu.jpg'
import strawberryMilkImg from '../assets/strawberry-milk.jpg'
import coffeeImg from '../assets/coffee.jpg'
import mochiImg from '../assets/mochi.jpg'

export const menuSections = [
  {
    id: 'main-course',
    label: 'Main Course',
    items: [
      { id: 'korean-masala-ramen', name: 'Korean Masala Ramen', description: 'Spicy ramen with Indian masala and soft noodles.', price: 249, image: ramenImg },
      { id: 'korean-paneer-bowl', name: 'Korean Paneer Bowl', description: 'Rice, paneer and bold Korean sauce in every bite.', price: 299, image: paneerBowlImg },
      { id: 'kimchi-fried-rice', name: 'Kimchi Fried Rice', description: 'Fragrant fried rice with kimchi and vegetables.', price: 279, image: friedRiceImg },
      { id: 'korean-tandoori-chicken', name: 'Korean Tandoori Chicken', description: 'Smoky chicken glazed with Korean-inspired spices.', price: 349, image: chickenImg },
      { id: 'gochujang-butter-chicken', name: 'Gochujang Butter Chicken', description: 'Tender chicken in a creamy, smoky Korean-Indian glaze.', price: 369, image: chickenImg },
      { id: 'spicy-paneer-bibimbap', name: 'Spicy Paneer Bibimbap', description: 'Steamed rice, paneer, vegetables and a fiery gochujang finish.', price: 319, image: paneerBowlImg },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks',
    items: [
      { id: 'tteokbokki', name: 'Tteokbokki', description: 'Soft rice cakes in a rich, spicy gochujang sauce.', price: 229, image: tteokbokkiImg },
      { id: 'crispy-mandu', name: 'Crispy Mandu', description: 'Golden dumplings with a crunchy outside and juicy filling.', price: 219, image: manduImg },
      { id: 'kimchi-pancakes', name: 'Kimchi Pancakes', description: 'Crisp savoury pancakes with kimchi, spring onion and sesame.', price: 199, image: friedRiceImg },
      { id: 'korean-corn-cheese', name: 'Korean Corn Cheese', description: 'Sweet corn, mozzarella and gochujang baked until golden.', price: 189, image: paneerBowlImg },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    items: [
      { id: 'korean-strawberry-milk', name: 'Korean Strawberry Milk', description: 'Creamy, sweet and chilled with fruity notes.', price: 179, image: strawberryMilkImg },
      { id: 'iced-korean-coffee', name: 'Iced Korean Coffee', description: 'Smooth chilled coffee with a subtle roasted finish.', price: 159, image: coffeeImg },
      { id: 'strawberry-yakult-fizz', name: 'Strawberry Yakult Fizz', description: 'Bright strawberry, citrus and a refreshing sparkling finish.', price: 169, image: strawberryMilkImg },
      { id: 'iced-gochujang-mocha', name: 'Iced Gochujang Mocha', description: 'Cold coffee with chocolate, cream and a tiny chilli kick.', price: 189, image: coffeeImg },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      { id: 'mochi-ice-cream', name: 'Mochi Ice Cream', description: 'Soft, chewy dessert with a creamy frozen center.', price: 199, image: mochiImg },
      { id: 'strawberry-mochi-trio', name: 'Strawberry Mochi Trio', description: 'Three soft rice cakes filled with sweet strawberry cream.', price: 229, image: mochiImg },
    ],
  },
]

export const menuItems = menuSections.flatMap((section) => section.items)