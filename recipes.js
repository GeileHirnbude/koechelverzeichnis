const RECIPES = [
  {
    title: {
      de: "Knusprige asiatische Edamame",
      en: "Crispy Asian-Style Edamame",
    },
    image: "images/edamame.jpg",
    instagram: "https://www.instagram.com/reel/De6LZPBpMdL/",
    categories: {
      de: ["Herzhaft", "Pflanzliches Protein", "Ballaststoffe", "Vegetarisch", "Vegan"],
      en: ["Savory", "Plant Protein", "Fibre", "Vegetarian", "Vegan"],
    },
    description: {
      de: "Knusprige asiatische Edamame in einer süß-scharfen Sauce, gewendet in Maisstärke und Sesam, anschließend im Heißluftgarer knusprig gebacken. Perfekt als proteinreicher Snack für Partys oder zwischendurch.",
      en: "Crispy Asian-style edamame tossed in a spicy-sweet sauce, coated with cornflour and sesame seeds, then air-fried to a crunchy snack. Perfect as a protein-rich appetizer for parties or a quick bite.",
    },
    ingredients: {
      de: ["200 g geschälte Edamame", "2 EL Maisstärke", "1 TL Sojasauce", "1 TL Sriracha", "2 TL Sesamöl", "1/2 TL Knoblauchpulver", "1/4 TL Ingwer", "1/4 TL weißer Pfeffer", "2 TL Sesamsamen", "Olivenöl-Spray"],
      en: ["7 oz shelled edamame", "2 tbsp cornflour", "1 tsp soy sauce", "1 tsp sriracha", "2 tsp sesame oil", "1/2 tsp garlic powder", "1/4 tsp ground ginger", "1/4 tsp white pepper", "2 tsp sesame seeds", "olive oil spray, to taste"],
    },
  },
  {
    title: {
      de: "Proteinreiche Eier-Bites",
      en: "High-Protein Egg Bites",
    },
    image: "images/egg-bites.jpg",
    instagram: "https://www.instagram.com/reel/DfikBtOpAj1/",
    categories: {
      de: ["Herzhaft", "Proteinreich", "Kalzium", "Gefriergeeignet"],
      en: ["Savory", "Protein", "Calcium", "Freezer-Friendly"],
    },
    description: {
      de: "Proteinreiche Eier-Bites voller Käse und Putenwurst – perfekt als Frühstücks-Mahlzeitenvorbau für unterwegs. In einer Muffinform backen.",
      en: "High-protein egg bites packed with cheese and turkey sausage, perfect for grab-and-go breakfast meal-prep.",
    },
    ingredients: {
      de: ["10 Eier", "1 Tasse Hüttenkäse", "1 Tasse geriebener Cheddar", "12 Putenwurst-Links", "1 TL Knoblauchpulver", "1 TL Zwiebelpulver", "1/2 TL Salz", "1/2 TL schwarzer Pfeffer"],
      en: ["10 eggs", "1 cup cottage cheese", "1 cup extra sharp shredded cheddar", "12 turkey sausage links", "1 tsp garlic powder", "1 tsp onion powder", "1/2 tsp salt", "1/2 tsp black pepper"],
    },
  },
  {
    title: {
      de: "Cheddar-Biscuits",
      en: "Cheddar Biscuits",
    },
    image: "images/cheddar-biscuits.jpg",
    instagram: "https://www.instagram.com/reel/DewpNNZt27D/",
    categories: {
      de: ["Herzhaft", "Proteinreich", "Kalzium", "Vegetarisch"],
      en: ["Savory", "Protein", "Calcium", "Vegetarian"],
    },
    description: {
      de: "Fluffige, käsige Cheddar-Biscuits aus Hüttenkäse und scharfem Cheddar – reichhaltig und herzhaft im Geschmack. Schnell zubereitet und perfekt zum Frühstück oder als Snack.",
      en: "Fluffy, cheesy cheddar biscuits made with cottage cheese and sharp cheddar for a rich, savory flavor. Quick to prepare and perfect for breakfast or a snack.",
    },
    ingredients: {
      de: ["1 Ei", "1 Tasse Hüttenkäse", "1 TL Apfelessig", "1 Tasse glutenfreies Mehl", "1 TL Salz", "2 TL Backpulver", "1/2 Tasse geriebener Cheddar"],
      en: ["1 egg", "1 cup cottage cheese", "1 tsp apple cider vinegar", "1 cup all-purpose gluten-free flour", "1 tsp salt", "2 tsp baking powder", "1/2 cup shredded cheddar cheese"],
    },
  },
  {
    title: {
      de: "Protein-Hafer-Cracker mit Tomaten",
      en: "High-Protein Oat Crackers",
    },
    image: "images/oat-crackers.jpg",
    instagram: "https://www.instagram.com/reel/DgPQ-oJSSru/",
    categories: {
      de: ["Herzhaft", "Ballaststoffe", "Pflanzliches Protein", "Vegetarisch", "Vegan"],
      en: ["Savory", "Fibre", "Plant Protein", "Vegetarian", "Vegan"],
    },
    description: {
      de: "Herzhafte Protein-Cracker mit Tomaten, italienischen Kräutern und Sesam. Im Heißluftgarer knusprig gebacken, ein süßungsfreier Snack mit niedrigem glykämischem Index.",
      en: "Savory, high-protein oat crackers packed with tomatoes, Italian seasoning, and sesame seeds. Air-fried to a crisp texture, they provide a low-GI, sugar-free snack.",
    },
    ingredients: {
      de: ["1 Tasse Protein-Haferflocken", "1/2 Tasse Haferflocken", "2 Tomaten", "Wasser", "Italienische Kräuter", "Knoblauchpulver", "Salz", "1 EL Olivenöl", "Weißer & schwarzer Sesam"],
      en: ["1 cup high-protein oats", "1/2 cup regular oats", "2 tomatoes", "water", "Italian seasoning", "garlic powder", "salt", "1 tbsp olive oil", "white & black sesame seeds"],
    },
  },
  {
    title: {
      de: "Samenbrot",
      en: "Seed Bread",
    },
    image: "images/seed-bread.jpg",
    instagram: "https://www.instagram.com/reel/DffUhOZsRQr/",
    categories: {
      de: ["Herzhaft", "Ballaststoffe", "Omega-3", "Magnesium", "Vegetarisch", "Vegan"],
      en: ["Savory", "Fibre", "Omega-3", "Magnesium", "Vegetarian", "Vegan"],
    },
    description: {
      de: "Herzhaftes, nussfreies Samenbrot aus Hafer, Buchweizen und einer Vielfalt an Samen. Chia und Flohsamenschalen sorgen ohne Mehl und Kneten für eine feuchte, kernige Krume. Perfekt getoastet mit Butter oder Hüttenkäse.",
      en: "A hearty, nut-free seed bread packed with oats, buckwheat, and a variety of seeds. The chia and psyllium create a moist, chewy crumb without any flour or kneading. Perfect for breakfast toasted with butter or topped with cottage cheese.",
    },
    ingredients: {
      de: ["Haferflocken", "Buchweizen", "Leinsamen", "Kürbiskerne", "Sonnenblumenkerne", "Chiasamen", "Flohsamenschalen", "Wasser", "Olivenöl"],
      en: ["oats", "buckwheat", "flaxseeds", "pumpkin seeds", "sunflower seeds", "chia seeds", "psyllium husk", "water", "olive oil"],
    },
  },
  {
    title: {
      de: "Knusprige Falafel ohne Öl",
      en: "Crispy Falafels with Zero Oil",
    },
    image: "images/falafel-bites.jpg",
    instagram: "https://www.instagram.com/reel/DcNm9k4Rtu-/",
    categories: {
      de: ["Herzhaft", "Pflanzliches Protein", "Ballaststoffe", "Vegetarisch"],
      en: ["Savory", "Plant Protein", "Fibre", "Vegetarian"],
    },
    description: {
      de: "Knusprige, ölfreie Falafel-Wraps mit knackigen Kichererbsen-Patties, frischem Gemüse, hausgemachtem Hummus und Joghurt-Knoblauchsauce – alles aus dem Heißluftgarer. Gesundes, proteinreiches vegetarisches Gericht.",
      en: "Crispy, oil-free falafel wraps packed with crunchy chickpea patties, fresh veggies, homemade hummus and a tangy garlic yogurt sauce, all cooked in an air-fryer. Healthy, high-protein vegetarian meal.",
    },
    ingredients: {
      de: ["Gekochte Kichererbsen", "1 Zwiebel", "Grüne Chili", "Koriander", "Minze", "Salz", "Kreuzkümmel", "Eiswürfel", "Natron", "Besan (Grammehl)", "Vollkorn-Fladenbrot", "Hummus", "Salat", "Rote Zwiebeln", "Gurke", "Knoblauchsauce", "Harissa"],
      en: ["boiled chickpeas", "onion", "green chilli", "coriander", "mint", "salt", "cumin", "ice cubes", "baking soda", "besan (gram flour)", "whole wheat roti or pita", "homemade hummus", "lettuce", "pickled onions", "cucumber", "garlic sauce", "harissa"],
    },
  },
  {
    title: {
      de: "Apfel-Cidre-Ahorn-Lachs-Bites",
      en: "Apple Cider Maple Glazed Salmon Bites",
    },
    image: "images/salmon-bites.jpg",
    instagram: "https://www.instagram.com/reel/DgSzLCjpub5/",
    categories: {
      de: ["Herzhaft", "Proteinreich", "Omega-3"],
      en: ["Savory", "Protein", "Omega-3"],
    },
    description: {
      de: "Süß-säuerliche, herzhafte Lachs-Bites für gemütliche Abende. Lachs in der Pfanne goldbraun gegart und in einer glänzenden Ahorn-Apfel-Glasur umhüllt – ein schnelles, beeindruckendes Gericht voller Omega-3-Fettsäuren.",
      en: "Sweet-tangy, savory salmon bites perfect for cozy evenings. Pan-seared to a golden crust and coated in a glossy maple-apple glaze, a quick yet impressive dinner packed with omega-3s.",
    },
    ingredients: {
      de: ["680 g Lachs", "1 EL Avocadoöl", "1/2 TL geräuchertes Paprikapulver", "Salz & Pfeffer", "Broccolini", "Schnittlauch", "120 ml Apfelcidre", "1 EL Ahornsirup", "2 EL Sojasauce", "1 1/2 EL Apfelessig", "1 TL Dijon-Senf", "1/4 TL Knoblauchpulver", "1 1/2 EL Maisstärke"],
      en: ["1 1/2 lb salmon", "1 tbsp avocado oil", "1/2 tsp smoked paprika", "salt & black pepper", "broccolini", "chives", "1/2 cup apple cider", "1 tbsp pure maple syrup", "2 tbsp soy sauce", "1 1/2 tbsp apple cider vinegar", "1 tsp Dijon mustard", "1/4 tsp garlic powder", "1 1/2 tbsp cornstarch"],
    },
  },
  {
    title: {
      de: "Kichererbsen-Erdnussbutter-Schoko-Cookies",
      en: "Chickpea Peanut Butter Chocolate Chip Cookies",
    },
    image: "images/chickpea-cookies.jpg",
    instagram: "https://www.instagram.com/reel/DfXTcR1Bade/",
    categories: {
      de: ["Süß", "Pflanzliches Protein", "Ballaststoffe", "Vegan"],
      en: ["Sweet", "Plant Protein", "Fibre", "Vegan"],
    },
    description: {
      de: "Weiche, proteinreiche Cookies aus cremigen Kichererbsen und Erdnussbutter mit süßem Ahornsirup und dunklen Schokodrops. Hafer und gemahlene Mandeln geben eine sättigende Textur – komplett pflanzlich.",
      en: "Soft, protein-packed cookies blending creamy chickpeas and peanut butter with sweet maple syrup and dark chocolate chips. Oats and ground almonds give a satisfying texture while keeping them completely plant-based.",
    },
    ingredients: {
      de: ["230 g gekochte Kichererbsen", "50 g Erdnussbutter", "30 ml Ahornsirup", "50 g gemahlene Mandeln", "50 g Schnellhafer", "1 Banane", "1 TL Vanilleextrakt", "1 TL Backpulver", "1 Prise Salz", "80 g vegane dunkle Schokodrops"],
      en: ["8 oz cooked chickpeas", "1.8 oz peanut butter", "1 fl oz maple syrup", "1.8 oz ground almonds", "1.8 oz quick oats", "1 banana", "1 tsp vanilla extract", "1 tsp baking powder", "a pinch salt", "2.8 oz dairy-free dark chocolate chips"],
    },
  },
  {
    title: {
      de: "Banana-Bread-Brownies",
      en: "Banana Bread Brownies",
    },
    image: "images/banana-brownies.jpg",
    instagram: "https://www.instagram.com/reel/DeXUt0Hxq6d/",
    categories: {
      de: ["Süß", "Proteinreich", "Ballaststoffe", "Vegetarisch"],
      en: ["Sweet", "Protein", "Fibre", "Vegetarian"],
    },
    description: {
      de: "Proteinreiche Banana-Bread-Brownies aus reifen Bananen, Datteln und Molkenprotein – saftig, schokoladig und mit einer leichten Blaubeersüße. Sättigendes Frühstück oder Snack, das Energie liefert.",
      en: "High-protein banana bread brownies combining ripe bananas, dates, and whey protein for a moist, chocolatey treat. A hint of blueberry sweetness makes them satisfying breakfast or a snack that fuels your day.",
    },
    ingredients: {
      de: ["2 Bananen", "3 Eier", "100 g Datteln", "5 g Kakaopulver", "1 TL Backpulver", "100 ml Milch (halbfett)", "75 g Vollkorn-Haferflocken", "60 g Molkenproteinpulver", "75 g Blaubeeren"],
      en: ["2 bananas", "3 eggs", "3.5 oz dates", "0.18 oz cocoa powder", "1 tsp baking powder", "0.42 cup semi-skimmed milk", "2.6 oz wholegrain rolled oats", "2.1 oz whey protein powder", "2.6 oz blueberries"],
    },
  },
  {
    title: {
      de: "Baby-Frucht-Muffins",
      en: "Baby Fruit Muffins",
    },
    image: "images/baby-muffins.jpg",
    instagram: "https://www.instagram.com/reel/DOMQU3aD-n4/",
    categories: {
      de: ["Süß", "Proteinreich", "Kalzium", "Gefriergeeignet", "Vegetarisch"],
      en: ["Sweet", "Protein", "Calcium", "Freezer-Friendly", "Vegetarian"],
    },
    description: {
      de: "Fluffige Baby-Frucht-Muffins mit Protein aus Hafer und griechischem Joghurt, natürlich gesüßt mit Bananen. Beeren oder Schokodrops geben den Geschmack – ein perfekter Snack für Kinder.",
      en: "Fluffy baby fruit muffins packed with protein from oats and Greek yoghurt, naturally sweetened with bananas. Optional berries or chocolate chips add flavor, making them a perfect nutritious snack or breakfast for toddlers.",
    },
    ingredients: {
      de: ["150 g Haferflocken", "200 g ungesüßter griechischer Joghurt", "2 Bananen", "2 Eier", "1 TL Backpulver", "Beeren oder Schokodrops"],
      en: ["5.3 oz oats", "7.1 oz unsweetened Greek yoghurt", "2 bananas", "2 eggs", "1 tsp baking powder", "berries or chocolate chips"],
    },
  },
  {
    title: {
      de: "Energiebällchen",
      en: "Energy Balls",
    },
    image: "images/energy-balls.jpg",
    instagram: "https://www.instagram.com/reel/De15Z3aMoO2/",
    categories: {
      de: ["Süß", "Magnesium", "Ballaststoffe", "Vegan", "Ohne Backen"],
      en: ["Sweet", "Magnesium", "Fibre", "Vegan", "No Baking"],
    },
    description: {
      de: "Pflanzliche Energiebällchen aus knackigen Mandeln, süßen Medjool-Datteln und reichhaltigem Kakao. Etwas Mandelmus und entkoffeinierter Kaffee geben Tiefe, eine Prise Salz balanciert die Aromen.",
      en: "Plant-based energy balls combining crunchy almonds, sweet Medjool dates, and rich cocoa for a nutritious snack. Almond butter and decaf coffee add depth, while a pinch of salt balances the flavors.",
    },
    ingredients: {
      de: ["140 g Mandeln", "180 g Medjool-Datteln", "50 g ungesüßtes Kakaopulver", "2 EL Mandelmus", "1 Prise Salz", "3 EL entkoffeinierter Kaffee"],
      en: ["4.9 oz almonds", "6.3 oz Medjool dates", "1.8 oz unsweetened cocoa powder", "2 tbsp almond butter", "a pinch salt", "3 tbsp decaf coffee"],
    },
  },
  {
    title: {
      de: "Apfelkuchen-Protein-Cookies",
      en: "Apple Pie Protein Cookies",
    },
    image: "images/apple-protein-cookies.jpg",
    instagram: "https://www.instagram.com/reel/DKR1PmdxRmH/",
    categories: {
      de: ["Süß", "Proteinreich", "Ballaststoffe", "Vegetarisch"],
      en: ["Sweet", "Protein", "Fibre", "Vegetarian"],
    },
    description: {
      de: "Proteinreiche Cookies, die süße, zimtige Äpfel mit einem feuchten Haferteig vereinen. Griechischer Joghurt hält sie zart – perfekt als Snack nach dem Training.",
      en: "High-protein snack blending sweet, cinnamon-spiced apples with a moist oat-based dough. Greek yoghurt keeps them tender, making them perfect for post-workout nourishment.",
    },
    ingredients: {
      de: ["2 Äpfel", "Ahornsirup", "Zimt", "Zitronensaft & -abrieb", "Salz", "Haferflocken", "Hafermehl", "Griechischer Joghurt", "Vanille-Proteinpulver"],
      en: ["2 diced apples", "maple syrup", "cinnamon", "lemon juice & zest", "salt", "oats", "oat flour", "Greek yoghurt", "vanilla protein powder"],
    },
  },
  {
    title: {
      de: "Gesunde Mochis mit Reispapier",
      en: "Healthy Mochis with Rice Paper",
    },
    image: "images/mochis.jpg",
    instagram: "https://www.instagram.com/reel/DePtMrTh3lv/",
    categories: {
      de: ["Süß", "Kalzium", "Ohne Backen", "Vegetarisch"],
      en: ["Sweet", "Calcium", "No Baking", "Vegetarian"],
    },
    description: {
      de: "Gesunde Mochi-Bites aus kauigem Reispapier mit cremiger griechischer-Joghurt-Füllung, frischer Kiwi, Erdbeere und Banane. Natürlich süß, erfrischend und perfekt als schneller, ge­wissensfreier Snack.",
      en: "Healthy mochi bites combining chewy rice paper with a creamy Greek-yoghurt filling packed with fresh kiwi, strawberry, and banana. Naturally sweet, refreshing, and perfect for a guilt-free treat.",
    },
    ingredients: {
      de: ["2 Blatt Reispapier", "Griechischer Joghurt", "Ein paar Kiwistücke", "Ein paar Erdbeerstücke", "Ein paar Bananenstücke"],
      en: ["2 rice paper sheets", "Greek yoghurt, as needed", "a few pieces kiwi", "a few pieces strawberry", "a few pieces banana"],
    },
  },
  {
    title: {
      de: "Himbeer-Chia-Pudding",
      en: "Raspberry Chia Pudding",
    },
    image: "images/chia-pudding.jpg",
    instagram: "https://www.instagram.com/reel/DZ5I_MLIHy2/",
    categories: {
      de: ["Süß", "Omega-3", "Ballaststoffe", "Pflanzliches Protein", "Vegan", "Ohne Backen"],
      en: ["Sweet", "Omega-3", "Fibre", "Plant Protein", "Vegan", "No Baking"],
    },
    description: {
      de: "Cremiger Himbeer-Chia-Pudding für den Meal-Prep: gefrorene Himbeeren mit Sojamilch pürieren, Chiasamen einrühren, in Gläser füllen und über Nacht kühlen.",
      en: "Creamy raspberry chia pudding for meal-prep: blend frozen raspberries with soy milk, stir in chia seeds, divide into jars and refrigerate overnight.",
    },
    ingredients: {
      de: ["245 g gefrorene Himbeeren", "475 ml Sojamilch", "60 g Chiasamen"],
      en: ["245 g frozen raspberries", "475 ml soy milk", "60 g chia seeds"],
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
      de: ["Süß", "Proteinreich", "Ballaststoffe", "Vegetarisch", "Vegan"],
      en: ["Sweet", "Protein", "Fibre", "Vegetarian", "Vegan"],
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
      de: ["Süß", "Ballaststoffe", "Vegetarisch", "Ohne Backen"],
      en: ["Sweet", "Fibre", "Vegetarian", "No Baking"],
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