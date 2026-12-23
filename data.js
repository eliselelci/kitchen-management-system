// Osteria Sole e Sale - Italian Kitchen Management System
// Initial menu (20 dishes) & stock dataset

export const RESTAURANT_INFO = {
  name: "Osteria Sole e Sale",
  tagline: "Seasonal Italian Kitchen — Handcrafted Pasta, Wood-Fired Classics & Regional Flavors",
  cuisine: "Italian",
  description:
    "Osteria Sole e Sale brings honest, sun-ripened Italian home cooking to a modern kitchen service. Our twenty-dish menu celebrates classic antipasti, fresh pasta, slow-simmered sauces, crisp flatbreads, and traditional desserts made with measured recipes and disciplined stock tracking."
};

export const MENU_ITEMS = [
  {
    id: "dish-01",
    name: "Bruschetta al Pomodoro",
    category: "Antipasti",
    description: "Toasted rustic sourdough rubbed with garlic, topped with diced ripe tomatoes, fresh basil, and extra-virgin olive oil.",
    price: 8.5,
    prepTime: 8,
    photoPath: "images/dish-01.svg",
    recipe: [
      { ingredient: "Sourdough Bread", qty: 2, unit: "slice" },
      { ingredient: "Tomato", qty: 120, unit: "g" },
      { ingredient: "Olive Oil", qty: 15, unit: "ml" },
      { ingredient: "Fresh Basil", qty: 5, unit: "g" },
      { ingredient: "Garlic", qty: 5, unit: "g" }
    ]
  },
  {
    id: "dish-02",
    name: "Insalata Caprese",
    category: "Antipasti",
    description: "Layered vine tomatoes and creamy buffalo mozzarella finished with basil leaves, sea salt, and olive oil.",
    price: 10.0,
    prepTime: 6,
    photoPath: "images/dish-02.svg",
    recipe: [
      { ingredient: "Tomato", qty: 150, unit: "g" },
      { ingredient: "Mozzarella", qty: 125, unit: "g" },
      { ingredient: "Fresh Basil", qty: 6, unit: "g" },
      { ingredient: "Olive Oil", qty: 15, unit: "ml" }
    ]
  },
  {
    id: "dish-03",
    name: "Arancini alla Siciliana",
    category: "Antipasti",
    description: "Golden crispy risotto balls stuffed with melted mozzarella and slow-cooked tomato ragù.",
    price: 11.5,
    prepTime: 14,
    photoPath: "images/dish-03.svg",
    recipe: [
      { ingredient: "Arborio Rice", qty: 100, unit: "g" },
      { ingredient: "Mozzarella", qty: 40, unit: "g" },
      { ingredient: "Tomato Sauce", qty: 60, unit: "ml" },
      { ingredient: "Egg", qty: 1, unit: "pcs" },
      { ingredient: "Breadcrumbs", qty: 40, unit: "g" }
    ]
  },
  {
    id: "dish-04",
    name: "Minestrone alla Toscana",
    category: "Primi",
    description: "Hearty Tuscan vegetable soup with seasonal greens, diced tomatoes, zucchini, and aromatic herbs.",
    price: 9.5,
    prepTime: 15,
    photoPath: "images/dish-04.svg",
    recipe: [
      { ingredient: "Tomato", qty: 100, unit: "g" },
      { ingredient: "Zucchini", qty: 80, unit: "g" },
      { ingredient: "Onion", qty: 50, unit: "g" },
      { ingredient: "Olive Oil", qty: 15, unit: "ml" },
      { ingredient: "Vegetable Broth", qty: 250, unit: "ml" }
    ]
  },
  {
    id: "dish-05",
    name: "Spaghetti al Pomodoro",
    category: "Primi",
    description: "Al dente spaghetti tossed in a bright San Marzano tomato sauce with garlic, basil, and Parmigiano.",
    price: 13.0,
    prepTime: 12,
    photoPath: "images/dish-05.svg",
    recipe: [
      { ingredient: "Spaghetti", qty: 110, unit: "g" },
      { ingredient: "Tomato Sauce", qty: 120, unit: "ml" },
      { ingredient: "Garlic", qty: 6, unit: "g" },
      { ingredient: "Fresh Basil", qty: 5, unit: "g" },
      { ingredient: "Parmesan", qty: 20, unit: "g" }
    ]
  },
  {
    id: "dish-06",
    name: "Fettuccine Alfredo",
    category: "Primi",
    description: "Silky egg fettuccine emulsified with cultured butter, heavy cream, and aged Parmigiano Reggiano.",
    price: 14.5,
    prepTime: 12,
    photoPath: "images/dish-06.svg",
    recipe: [
      { ingredient: "Fettuccine", qty: 110, unit: "g" },
      { ingredient: "Butter", qty: 25, unit: "g" },
      { ingredient: "Heavy Cream", qty: 80, unit: "ml" },
      { ingredient: "Parmesan", qty: 30, unit: "g" }
    ]
  },
  {
    id: "dish-07",
    name: "Penne all'Arrabbiata",
    category: "Primi",
    description: "Tubular penne pasta coated in a fiery garlic, chili flake, and crushed tomato sauce with parsley.",
    price: 13.5,
    prepTime: 12,
    photoPath: "images/dish-07.svg",
    recipe: [
      { ingredient: "Penne", qty: 110, unit: "g" },
      { ingredient: "Tomato Sauce", qty: 130, unit: "ml" },
      { ingredient: "Garlic", qty: 8, unit: "g" },
      { ingredient: "Olive Oil", qty: 15, unit: "ml" }
    ]
  },
  {
    id: "dish-08",
    name: "Lasagne alla Bolognese",
    category: "Primi",
    description: "Baked layers of pasta sheets, slow-simmered beef ragù, creamy béchamel, and grated Parmigiano.",
    price: 17.0,
    prepTime: 22,
    photoPath: "images/dish-08.svg",
    recipe: [
      { ingredient: "Lasagna Sheets", qty: 100, unit: "g" },
      { ingredient: "Ground Beef", qty: 120, unit: "g" },
      { ingredient: "Tomato Sauce", qty: 110, unit: "ml" },
      { ingredient: "Milk", qty: 100, unit: "ml" },
      { ingredient: "Parmesan", qty: 30, unit: "g" }
    ]
  },
  {
    id: "dish-09",
    name: "Risotto ai Funghi",
    category: "Primi",
    description: "Creamy Arborio risotto cooked gradually in broth with sautéed mushrooms, butter, and aged cheese.",
    price: 16.0,
    prepTime: 20,
    photoPath: "images/dish-09.svg",
    recipe: [
      { ingredient: "Arborio Rice", qty: 110, unit: "g" },
      { ingredient: "Mushrooms", qty: 100, unit: "g" },
      { ingredient: "Vegetable Broth", qty: 300, unit: "ml" },
      { ingredient: "Butter", qty: 20, unit: "g" },
      { ingredient: "Parmesan", qty: 25, unit: "g" }
    ]
  },
  {
    id: "dish-10",
    name: "Gnocchi al Pesto Genovese",
    category: "Primi",
    description: "Pillow-soft potato gnocchi coated in aromatic basil pesto, olive oil, and Parmigiano shavings.",
    price: 15.0,
    prepTime: 10,
    photoPath: "images/dish-10.svg",
    recipe: [
      { ingredient: "Gnocchi", qty: 150, unit: "g" },
      { ingredient: "Pesto Sauce", qty: 45, unit: "g" },
      { ingredient: "Parmesan", qty: 20, unit: "g" },
      { ingredient: "Olive Oil", qty: 10, unit: "ml" }
    ]
  },
  {
    id: "dish-11",
    name: "Pizza Margherita",
    category: "Pizza",
    description: "Hand-stretched thin crust baked with crushed tomatoes, fior di latte mozzarella, and fresh basil.",
    price: 14.0,
    prepTime: 12,
    photoPath: "images/dish-11.svg",
    recipe: [
      { ingredient: "Pizza Dough", qty: 250, unit: "g" },
      { ingredient: "Tomato Sauce", qty: 90, unit: "ml" },
      { ingredient: "Mozzarella", qty: 120, unit: "g" },
      { ingredient: "Fresh Basil", qty: 5, unit: "g" }
    ]
  },
  {
    id: "dish-12",
    name: "Pizza Diavola",
    category: "Pizza",
    description: "Crisp wood-fired style crust topped with spicy Italian salami, tomato sauce, and melted mozzarella.",
    price: 16.5,
    prepTime: 13,
    photoPath: "images/dish-12.svg",
    recipe: [
      { ingredient: "Pizza Dough", qty: 250, unit: "g" },
      { ingredient: "Tomato Sauce", qty: 90, unit: "ml" },
      { ingredient: "Mozzarella", qty: 110, unit: "g" },
      { ingredient: "Spicy Salami", qty: 60, unit: "g" }
    ]
  },
  {
    id: "dish-13",
    name: "Pizza Quattro Formaggi",
    category: "Pizza",
    description: "Rich white pizza blending mozzarella, aged Parmigiano, creamy ricotta, and tangy Gorgonzola.",
    price: 16.0,
    prepTime: 12,
    photoPath: "images/dish-13.svg",
    recipe: [
      { ingredient: "Pizza Dough", qty: 250, unit: "g" },
      { ingredient: "Mozzarella", qty: 80, unit: "g" },
      { ingredient: "Parmesan", qty: 30, unit: "g" },
      { ingredient: "Gorgonzola", qty: 45, unit: "g" },
      { ingredient: "Ricotta", qty: 40, unit: "g" }
    ]
  },
  {
    id: "dish-14",
    name: "Pizza Prosciutto e Funghi",
    category: "Pizza",
    description: "Thin crust pizza layered with tomato sauce, mozzarella, roasted mushrooms, and cured ham.",
    price: 17.0,
    prepTime: 13,
    photoPath: "images/dish-14.svg",
    recipe: [
      { ingredient: "Pizza Dough", qty: 250, unit: "g" },
      { ingredient: "Tomato Sauce", qty: 85, unit: "ml" },
      { ingredient: "Mozzarella", qty: 110, unit: "g" },
      { ingredient: "Mushrooms", qty: 70, unit: "g" },
      { ingredient: "Prosciutto", qty: 50, unit: "g" }
    ]
  },
  {
    id: "dish-15",
    name: "Pollo alla Parmigiana",
    category: "Secondi",
    description: "Pan-seared breaded chicken cutlet glazed with tomato sauce, baked mozzarella, and fresh basil.",
    price: 18.5,
    prepTime: 18,
    photoPath: "images/dish-15.svg",
    recipe: [
      { ingredient: "Chicken Breast", qty: 180, unit: "g" },
      { ingredient: "Breadcrumbs", qty: 40, unit: "g" },
      { ingredient: "Egg", qty: 1, unit: "pcs" },
      { ingredient: "Tomato Sauce", qty: 90, unit: "ml" },
      { ingredient: "Mozzarella", qty: 60, unit: "g" }
    ]
  },
  {
    id: "dish-16",
    name: "Saltimbocca alla Romana",
    category: "Secondi",
    description: "Tender chicken medallions wrapped with prosciutto and butter-seared until golden and savory.",
    price: 19.5,
    prepTime: 16,
    photoPath: "images/dish-16.svg",
    recipe: [
      { ingredient: "Chicken Breast", qty: 170, unit: "g" },
      { ingredient: "Prosciutto", qty: 40, unit: "g" },
      { ingredient: "Butter", qty: 25, unit: "g" },
      { ingredient: "Olive Oil", qty: 10, unit: "ml" }
    ]
  },
  {
    id: "dish-17",
    name: "Melanzane alla Parmigiana",
    category: "Secondi",
    description: "Oven-baked layered eggplant with rich tomato sauce, mozzarella, and toasted Parmigiano crust.",
    price: 15.5,
    prepTime: 20,
    photoPath: "images/dish-17.svg",
    recipe: [
      { ingredient: "Eggplant", qty: 200, unit: "g" },
      { ingredient: "Tomato Sauce", qty: 120, unit: "ml" },
      { ingredient: "Mozzarella", qty: 80, unit: "g" },
      { ingredient: "Parmesan", qty: 25, unit: "g" },
      { ingredient: "Olive Oil", qty: 20, unit: "ml" }
    ]
  },
  {
    id: "dish-18",
    name: "Tiramisu Classico",
    category: "Dolci",
    description: "Chilled espresso-soaked ladyfingers layered with whipped mascarpone cream and dark cocoa powder.",
    price: 9.0,
    prepTime: 5,
    photoPath: "images/dish-18.svg",
    recipe: [
      { ingredient: "Ladyfingers", qty: 40, unit: "g" },
      { ingredient: "Mascarpone", qty: 80, unit: "g" },
      { ingredient: "Espresso", qty: 50, unit: "ml" },
      { ingredient: "Cocoa Powder", qty: 5, unit: "g" }
    ]
  },
  {
    id: "dish-19",
    name: "Panna Cotta alla Vaniglia",
    category: "Dolci",
    description: "Silky vanilla cream pudding gently set and served chilled with a glossy berry drizzle.",
    price: 8.5,
    prepTime: 5,
    photoPath: "images/dish-19.svg",
    recipe: [
      { ingredient: "Heavy Cream", qty: 120, unit: "ml" },
      { ingredient: "Milk", qty: 50, unit: "ml" },
      { ingredient: "Sugar", qty: 25, unit: "g" }
    ]
  },
  {
    id: "dish-20",
    name: "Cannoli Siciliani",
    category: "Dolci",
    description: "Crisp pastry shells filled to order with lightly sweetened ricotta cream and dark cocoa dust.",
    price: 9.0,
    prepTime: 6,
    photoPath: "images/dish-20.svg",
    recipe: [
      { ingredient: "Ricotta", qty: 90, unit: "g" },
      { ingredient: "Sugar", qty: 20, unit: "g" },
      { ingredient: "Flour", qty: 45, unit: "g" },
      { ingredient: "Cocoa Powder", qty: 5, unit: "g" }
    ]
  }
];

export const INITIAL_STOCK = [
  { id: "sourdough-bread", name: "Sourdough Bread", quantity: 40, unit: "slice", minLevel: 10, storageArea: "dry storage" },
  { id: "tomato", name: "Tomato", quantity: 5000, unit: "g", minLevel: 1000, storageArea: "refrigerator" },
  { id: "olive-oil", name: "Olive Oil", quantity: 3000, unit: "ml", minLevel: 500, storageArea: "dry storage" },
  { id: "fresh-basil", name: "Fresh Basil", quantity: 250, unit: "g", minLevel: 60, storageArea: "refrigerator" },
  { id: "garlic", name: "Garlic", quantity: 500, unit: "g", minLevel: 100, storageArea: "dry storage" },
  { id: "mozzarella", name: "Mozzarella", quantity: 3000, unit: "g", minLevel: 700, storageArea: "refrigerator" },
  { id: "arborio-rice", name: "Arborio Rice", quantity: 3000, unit: "g", minLevel: 600, storageArea: "dry storage" },
  { id: "tomato-sauce", name: "Tomato Sauce", quantity: 6000, unit: "ml", minLevel: 1200, storageArea: "dry storage" },
  { id: "egg", name: "Egg", quantity: 60, unit: "pcs", minLevel: 12, storageArea: "refrigerator" },
  { id: "breadcrumbs", name: "Breadcrumbs", quantity: 1500, unit: "g", minLevel: 300, storageArea: "dry storage" },
  { id: "zucchini", name: "Zucchini", quantity: 2000, unit: "g", minLevel: 500, storageArea: "refrigerator" },
  { id: "onion", name: "Onion", quantity: 2500, unit: "g", minLevel: 500, storageArea: "dry storage" },
  { id: "vegetable-broth", name: "Vegetable Broth", quantity: 6000, unit: "ml", minLevel: 1000, storageArea: "dry storage" },
  { id: "spaghetti", name: "Spaghetti", quantity: 4000, unit: "g", minLevel: 800, storageArea: "dry storage" },
  { id: "parmesan", name: "Parmesan", quantity: 1500, unit: "g", minLevel: 350, storageArea: "refrigerator" },
  { id: "fettuccine", name: "Fettuccine", quantity: 3000, unit: "g", minLevel: 600, storageArea: "dry storage" },
  { id: "butter", name: "Butter", quantity: 1500, unit: "g", minLevel: 300, storageArea: "refrigerator" },
  { id: "heavy-cream", name: "Heavy Cream", quantity: 3000, unit: "ml", minLevel: 600, storageArea: "refrigerator" },
  { id: "penne", name: "Penne", quantity: 3500, unit: "g", minLevel: 700, storageArea: "dry storage" },
  { id: "lasagna-sheets", name: "Lasagna Sheets", quantity: 2000, unit: "g", minLevel: 400, storageArea: "dry storage" },
  { id: "ground-beef", name: "Ground Beef", quantity: 3000, unit: "g", minLevel: 700, storageArea: "freezer" },
  { id: "milk", name: "Milk", quantity: 4000, unit: "ml", minLevel: 800, storageArea: "refrigerator" },
  { id: "mushrooms", name: "Mushrooms", quantity: 2500, unit: "g", minLevel: 500, storageArea: "refrigerator" },
  { id: "gnocchi", name: "Gnocchi", quantity: 3000, unit: "g", minLevel: 600, storageArea: "refrigerator" },
  { id: "pesto-sauce", name: "Pesto Sauce", quantity: 1000, unit: "g", minLevel: 200, storageArea: "refrigerator" },
  { id: "pizza-dough", name: "Pizza Dough", quantity: 6000, unit: "g", minLevel: 1200, storageArea: "refrigerator" },
  { id: "spicy-salami", name: "Spicy Salami", quantity: 1200, unit: "g", minLevel: 250, storageArea: "refrigerator" },
  { id: "gorgonzola", name: "Gorgonzola", quantity: 800, unit: "g", minLevel: 180, storageArea: "refrigerator" },
  { id: "ricotta", name: "Ricotta", quantity: 1500, unit: "g", minLevel: 300, storageArea: "refrigerator" },
  { id: "prosciutto", name: "Prosciutto", quantity: 1200, unit: "g", minLevel: 250, storageArea: "refrigerator" },
  { id: "chicken-breast", name: "Chicken Breast", quantity: 4000, unit: "g", minLevel: 800, storageArea: "freezer" },
  { id: "eggplant", name: "Eggplant", quantity: 2500, unit: "g", minLevel: 500, storageArea: "refrigerator" },
  { id: "ladyfingers", name: "Ladyfingers", quantity: 1000, unit: "g", minLevel: 200, storageArea: "dry storage" },
  { id: "mascarpone", name: "Mascarpone", quantity: 1500, unit: "g", minLevel: 300, storageArea: "refrigerator" },
  { id: "espresso", name: "Espresso", quantity: 2000, unit: "ml", minLevel: 400, storageArea: "dry storage" },
  { id: "cocoa-powder", name: "Cocoa Powder", quantity: 500, unit: "g", minLevel: 100, storageArea: "dry storage" },
  { id: "sugar", name: "Sugar", quantity: 2000, unit: "g", minLevel: 400, storageArea: "dry storage" },
  { id: "flour", name: "Flour", quantity: 3000, unit: "g", minLevel: 600, storageArea: "dry storage" }
];
```[cite: 5]

Kaydedince yaz, son dosya olan **`app.js`** kodunu vereyim.
