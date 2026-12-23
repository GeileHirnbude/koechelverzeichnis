const RECIPES = [
  {
    title: {
      de: "Knusprige Sesam-Edamame",
      en: "Crispy Sesame Edamame",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Snack", "Pflanzliches Protein", "Ballaststoffe", "Vegetarisch"],
      en: ["Snack", "Plant Protein", "Fibre", "Vegetarian"],
    },
    description: {
      de: "Geschälte Edamame mit Sesamöl, Sojasauce, Maisstärke und Gewürzen vermengen. Im Heißluftgerät knusprig frittieren.",
      en: "Toss shelled edamame with sesame oil, soy sauce, cornflour and spices. Air-fry until crispy.",
    },
    ingredients: {
      de: ["200 g geschälte Edamame", "1 EL Sesamöl", "1 EL Sojasauce", "1 EL Maisstärke", "Gewürze nach Wahl"],
      en: ["200 g shelled edamame", "1 tbsp sesame oil", "1 tbsp soy sauce", "1 tbsp cornflour", "Spices to taste"],
    },
  },
  {
    title: {
      de: "Eier-Bites mit Hüttenkäse",
      en: "Cottage Cheese Egg Bites",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Snack", "Proteinreich", "Kalzium", "Gefriergeeignet"],
      en: ["Snack", "Protein", "Calcium", "Freezer-Friendly"],
    },
    description: {
      de: "Eier, Hüttenkäse, Cheddar und Putenwurst mit Gewürzen vermengen. In einer Muffinform backen. Optional Spinat hinzufügen.",
      en: "Combine eggs, cottage cheese, cheddar, turkey sausage and seasoning. Bake in a muffin tin. You could also add spinach.",
    },
    ingredients: {
      de: ["4 Eier", "250 g Hüttenkäse", "100 g Cheddar", "80 g Putenwurst", "Salz & Pfeffer", "Optional: Spinat"],
      en: ["4 eggs", "250 g cottage cheese", "100 g cheddar", "80 g turkey sausage", "Salt & pepper", "Optional: spinach"],
    },
  },
  {
    title: {
      de: "Scones mit Hüttenkäse & Cheddar",
      en: "Cottage Cheese and Cheddar Scones",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Snack", "Kalzium", "Proteinreich"],
      en: ["Snack", "Calcium", "Protein"],
    },
    description: {
      de: "Hüttenkäse, Ei, Mehl, Backpulver und Cheddar vermengen. Zu Portionen abstechen und backen.",
      en: "Mix cottage cheese, egg, flour, baking powder and cheddar. Scoop into individual portions and bake.",
    },
    ingredients: {
      de: ["250 g Hüttenkäse", "1 Ei", "200 g Mehl", "2 TL Backpulver", "120 g Cheddar"],
      en: ["250 g cottage cheese", "1 egg", "200 g flour", "2 tsp baking powder", "120 g cheddar"],
    },
  },
  {
    title: {
      de: "Tomaten-Sesam-Hafer-Cracker",
      en: "Tomato and Sesame Oat Crackers",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Snack", "Ballaststoffe", "Für unterwegs"],
      en: ["Snack", "Fibre", "Bag-Friendly"],
    },
    description: {
      de: "Tomaten und Haferflocken pürieren, mit Olivenöl, Kräutern und Sesam vermengen. In dünnen Schichten im Heißluftgerät backen und zu Crackern schneiden.",
      en: "Blend tomatoes and oats, mix with olive oil, herbs and sesame seeds, then air-fry in thin sheets and cut into crackers.",
    },
    ingredients: {
      de: ["2 Tomaten", "150 g Haferflocken", "1 EL Olivenöl", "Kräuter nach Wahl", "1 EL Sesam"],
      en: ["2 tomatoes", "150 g oats", "1 tbsp olive oil", "Herbs to taste", "1 tbsp sesame seeds"],
    },
  },
  {
    title: {
      de: "Kerniges Snackbrot",
      en: "Multiseed Snack Bread",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Snack", "Omega-3 ALA", "Magnesium", "Ballaststoffe", "Batch-Prep"],
      en: ["Snack", "Omega-3 ALA", "Magnesium", "Fibre", "Batch-Prep"],
    },
    description: {
      de: "Ein Brot aus Hafer, Buchweizen, Leinsamen, Kürbiskernen, Chia und Sonnenblumenkernen backen. In portable snack-Scheiben schneiden.",
      en: "Bake a loaf using oats, buckwheat, flaxseeds, pumpkin seeds, chia and sunflower seeds. Cut into portable snack-sized slices.",
    },
    ingredients: {
      de: ["Haferflocken", "Buchweizen", "Leinsamen", "Kürbiskerne", "Chiasamen", "Sonnenblumenkerne", "Wasser & Salz"],
      en: ["Oats", "Buckwheat", "Flaxseeds", "Pumpkin seeds", "Chia seeds", "Sunflower seeds", "Water & salt"],
    },
  },
  {
    title: {
      de: "Air-Fryer-Falafel-Bites",
      en: "Air-Fried Falafel Bites",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Snack", "Pflanzliches Protein", "Eisen", "Ballaststoffe", "Vegan"],
      en: ["Snack", "Plant Protein", "Iron", "Fibre", "Vegan"],
    },
    description: {
      de: "Gekochte Kichererbsen, Zwiebel, Kräuter, Kreuzkümmel und Kichererbsenmehl pürieren. Kleine Patties formen und im Heißluftgerät frittieren. Allein oder im Mini-Hummus-Wrap genießen.",
      en: "Blend cooked chickpeas, onion, herbs, cumin and chickpea flour. Shape into little patties and air-fry. Eat alone or in a mini hummus wrap.",
    },
    ingredients: {
      de: ["400 g gekochte Kichererbsen", "1 Zwiebel", "Kräuter nach Wahl", "1 TL Kreuzkümmel", "2 EL Kichererbsenmehl"],
      en: ["400 g cooked chickpeas", "1 onion", "Herbs to taste", "1 tsp cumin", "2 tbsp chickpea flour"],
    },
  },
  {
    title: {
      de: "Apfel-Ahorn-Salsa-Lachs-Bites",
      en: "Apple-Maple Glazed Salmon Bites",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Snack", "Omega-3 EPA/DHA", "Vitamin D", "Proteinreich"],
      en: ["Snack", "Omega-3 EPA/DHA", "Vitamin D", "Protein"],
    },
    description: {
      de: "Lachs würfeln und in der Pfanne braten, bis er durchgegart ist. Mit einer Glasur aus Apfel, Ahornsirup, Senf und Sojasauce überziehen. In einer Snackbox gekühlt servieren.",
      en: "Pan-fry salmon cubes until cooked through, then coat with an apple, maple, mustard and soy glaze. Pack into a chilled snack box.",
    },
    ingredients: {
      de: ["400 g Lachsfilet", "1 Apfel", "1 EL Ahornsirup", "1 TL Senf", "1 EL Sojasauce"],
      en: ["400 g salmon fillet", "1 apple", "1 tbsp maple syrup", "1 tsp mustard", "1 tbsp soy sauce"],
    },
  },
  {
    title: {
      de: "Kichererbsen-Erdnussbutter-Cookies",
      en: "Chickpea Peanut Butter Cookies",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Süßigkeit", "Pflanzliches Protein", "Ballaststoffe", "Vegan"],
      en: ["Sweet Snack", "Plant Protein", "Fibre", "Vegan"],
    },
    description: {
      de: "Gekochte Kichererbsen mit Erdnussbutter, Banane, Haferflocken, gemahlenen Mandeln und Ahornsirup pürieren. Schokodrops unterheben und backen.",
      en: "Blend cooked chickpeas with peanut butter, banana, oats, ground almonds and maple syrup. Fold in chocolate chips and bake.",
    },
    ingredients: {
      de: ["400 g gekochte Kichererbsen", "120 g Erdnussbutter", "1 Banane", "100 g Haferflocken", "50 g gemahlene Mandeln", "2 EL Ahornsirup", "Schokodrops"],
      en: ["400 g cooked chickpeas", "120 g peanut butter", "1 banana", "100 g oats", "50 g ground almonds", "2 tbsp maple syrup", "Chocolate chips"],
    },
  },
  {
    title: {
      de: "Banana-Bread-Brownies",
      en: "Banana Bread Brownies",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Süßigkeit", "Proteinreich", "Vollkorn"],
      en: ["Sweet Snack", "Protein", "Whole Grains"],
    },
    description: {
      de: "Bananen, Datteln, Eier, Milch, Kakao, Hafer, Molkenprotein und Blaubeeren zu einem Teig mixen. Backen und in Stücke schneiden.",
      en: "Blend bananas, dates, eggs, milk, cocoa, oats, whey protein and blueberries into a batter. Bake and slice into squares.",
    },
    ingredients: {
      de: ["2 Bananen", "4 Datteln", "2 Eier", "100 ml Milch", "2 EL Kakao", "80 g Haferflocken", "1 Portion Molkenprotein", "Handvoll Blaubeeren"],
      en: ["2 bananas", "4 dates", "2 eggs", "100 ml milk", "2 tbsp cocoa", "80 g oats", "1 scoop whey protein", "Handful of blueberries"],
    },
  },
  {
    title: {
      de: "Griechisch-Joghurt-Beer-Muffins",
      en: "Greek Yoghurt and Berry Muffins",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Süßigkeit", "Kalzium", "Proteinreich", "Gefriergeeignet"],
      en: ["Sweet Snack", "Calcium", "Protein", "Freezer-Friendly"],
    },
    description: {
      de: "150 g Haferflocken, 200 g Joghurt, zwei Bananen, zwei Eier und Backpulver mixen. Beeren untermischen und in einer Muffinform backen.",
      en: "Blend 150 g oats, 200 g yoghurt, two bananas, two eggs and baking powder. Add berries and bake in a muffin tin.",
    },
    ingredients: {
      de: ["150 g Haferflocken", "200 g griechischer Joghurt", "2 Bananen", "2 Eier", "1 TL Backpulver", "Beeren nach Wahl"],
      en: ["150 g oats", "200 g Greek yoghurt", "2 bananas", "2 eggs", "1 tsp baking powder", "Berries to taste"],
    },
  },
  {
    title: {
      de: "Schoko-Mandel-Energiebällchen",
      en: "Chocolate Almond Energy Balls",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Süßigkeit", "Magnesium", "Ohne Backen", "Für unterwegs"],
      en: ["Sweet Snack", "Magnesium", "No Baking", "Bag-Friendly"],
    },
    description: {
      de: "Mandeln, Medjool-Datteln, Kakaopulver, Mandelmus und etwas koffeinfreien Kaffee verarbeiten. Zu kleinen Bällchen rollen.",
      en: "Process almonds, Medjool dates, cocoa powder, almond butter and a little decaf coffee. Roll into bite-sized balls.",
    },
    ingredients: {
      de: ["150 g Mandeln", "200 g Medjool-Datteln", "2 EL Kakaopulver", "2 EL Mandelmus", "1 TL koffeinfreier Kaffee"],
      en: ["150 g almonds", "200 g Medjool dates", "2 tbsp cocoa powder", "2 tbsp almond butter", "1 tsp decaf coffee"],
    },
  },
  {
    title: {
      de: "Apfelkuchen-Protein-Cookies",
      en: "Apple Pie Protein Cookies",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Süßigkeit", "Proteinreich", "Ballaststoffe"],
      en: ["Sweet Snack", "Protein", "Fibre"],
    },
    description: {
      de: "Äpfel mit Zimt und Ahornsirup kochen, dann mit Haferflocken, Hafermehl, griechischem Joghurt und Vanille-Proteinpulver zu einem Teig verarbeiten und backen.",
      en: "Cook chopped apples with cinnamon and maple syrup, then combine with oats, oat flour, Greek yoghurt and vanilla protein powder before baking.",
    },
    ingredients: {
      de: ["2 Äpfel", "1 TL Zimt", "2 EL Ahornsirup", "100 g Haferflocken", "100 g Hafermehl", "150 g griechischer Joghurt", "1 Portion Vanille-Proteinpulver"],
      en: ["2 apples", "1 tsp cinnamon", "2 tbsp maple syrup", "100 g oats", "100 g oat flour", "150 g Greek yoghurt", "1 scoop vanilla protein powder"],
    },
  },
  {
    title: {
      de: "Erdbeer-Kiwi-Joghurt-Mochi",
      en: "Strawberry and Kiwi Yoghurt Mochis",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Süßigkeit", "Vitamin C", "Kalzium", "Ohne Backen"],
      en: ["Sweet Snack", "Vitamin C", "Calcium", "No Baking"],
    },
    description: {
      de: "Reispapier weich machen und kleine Portionen griechischen Joghurt, gemischt mit Erdbeeren, Kiwi und Banane, einwickeln. Gekühlt aufbewahren.",
      en: "Soften rice paper and wrap little portions of Greek yoghurt mixed with strawberries, kiwi and banana. Keep chilled.",
    },
    ingredients: {
      de: ["Reispapier", "200 g griechischer Joghurt", "Erdbeeren", "1 Kiwi", "1 Banane"],
      en: ["Rice paper", "200 g Greek yoghurt", "Strawberries", "1 kiwi", "1 banana"],
    },
  },
  {
    title: {
      de: "Himbeer-Soja-Chia-Pudding",
      en: "Raspberry and Soy Chia Pudding",
    },
    image: "images/placeholder.svg",
    categories: {
      de: ["Süßigkeit", "Omega-3 ALA", "Ballaststoffe", "Pflanzliches Protein", "Vegan", "Ohne Kochen"],
      en: ["Sweet Snack", "Omega-3 ALA", "Fibre", "Plant Protein", "Vegan", "No Cooking"],
    },
    description: {
      de: "Himbeeren mit Sojamilch pürieren, Chiasamen einrühren, in vier Gläser füllen und über Nacht kühlen. Kalziumangereicherte Sojamilch wählen für einen zusätzlichen gesundheitlichen Nutzen.",
      en: "Blend raspberries with soy milk. Stir in chia seeds, divide between four jars and refrigerate overnight. Choose calcium-fortified soy milk for an additional nutritional benefit.",
    },
    ingredients: {
      de: ["245 g Himbeeren", "475 ml Sojamilch", "60 g Chiasamen"],
      en: ["245 g raspberries", "475 ml soy milk", "60 g chia seeds"],
    },
  },
  {
    title: {
      de: "Zimt-Ahorn geröstete Mandeln",
      en: "Cinnamon Maple Roasted Almonds",
    },
    image: "images/cinnamon-maple-almonds.jpg",
    instagram: "https://www.instagram.com/reels/DCXQEIiSu1x/",
    categories: {
      de: ["Snack", "Nüsse", "Proteinreich", "Ballaststoffe", "Ungesättigte Fette", "Vegetarisch"],
      en: ["Snack", "Nuts", "High-Protein", "High-Fibre", "Unsaturated Fats", "Vegetarian"],
    },
    description: {
      de: "Die einfachsten, leckersten gerösteten Mandeln mit nur vier Zutaten und ohne raffinierten Zucker. Ofen auf 175 °C vorheizen, Mandeln 5 Minuten backen, mit den restlichen Zutaten vermischen und weitere 12–15 Minuten backen, bis sie goldbraun und duftend sind. Rezept von @perchancetocook.",
      en: "The easiest, most delicious roasted almonds with only four ingredients and no refined sugar. Set the oven to 350°F, bake the almonds for 5 minutes, mix with the remaining ingredients and bake for another 12–15 minutes until golden and fragrant. Recipe from @perchancetocook.",
    },
    ingredients: {
      de: [
        "1 Tasse Mandeln",
        "1 EL Ahornsirup",
        "1/2 TL Zimt",
        "1 Prise Muskatnuss",
      ],
      en: [
        "1 cup almonds",
        "1 tbsp maple syrup",
        "1/2 tsp cinnamon",
        "pinch of nutmeg",
      ],
    },
  },
  {
    title: { de: "Schoko-Pudding aus Sharon-Frucht", en: "Chocolate Pudding from Sharon Fruit" },
    image: "images/persimmon-pudding.jpg",
    instagram: "https://www.instagram.com/reel/DhSLjt6Iry5/",
    categories: {
      de: ["Dessert", "No-Bake", "Ballaststoffreich", "Vegetarisch"],
      en: ["Dessert", "No-Bake", "High-Fibre", "Vegetarian"],
    },
    description: {
      de: "Seidiger No-Bake-Schokoladenpudding aus nur vier Zutaten. Sharon-Frucht (reife Kaki) schälen und klein schneiden, zusammen mit Kakaopulver und Wasser im Mixer glatt pürieren. In ein kleines Glas, eine Schüssel oder Förmchen füllen und idealerweise über Nacht kühlen, bis der Pudding gestockt ist. Mit einem Messer den Rand lösen, auf einen Teller stürzen und genießen.",
      en: "Silky no-bake chocolate pudding from just four ingredients. Peel the Sharon fruit (ripe persimmon) and chop it into small pieces. Blend together with cocoa powder and water until completely smooth. Pour into a small glass, bowl or mould and refrigerate, ideally overnight, until the pudding is set. Gently run a knife around the edges to loosen before turning upside down onto a serving plate.",
    },
    ingredients: {
      de: [
        "1 sehr reife Sharon-Frucht (Persimone)",
        "1 1/2 EL Kakaopulver",
        "2 EL Honig",
        "1 EL Wasser",
      ],
      en: [
        "1 very ripe Sharon fruit (persimmon)",
        "1 1/2 tbsp cocoa powder",
        "2 tbsp honey",
        "1 tbsp water",
      ],
    },
  },
];