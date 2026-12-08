/* Central menu data. Edit here to add/remove products.
   status: "listed" = price from Swiggy listing; "proposed" = awaiting bakery confirmation (not added to cart). */
const U = id => `https://images.unsplash.com/photo-${id}?w=700&q=70&auto=format&fit=crop`;
const IMG = {
  choc: U("1578985545062-69928b1d9587"), layer: U("1606313564200-e75d5e30476c"), cream: U("1464349095431-e9a21285b5f3"),
  fruit: U("1565958011703-44f9829ba187"), deco: U("1535141192574-5d4897c12636"), slice: U("1571115177098-24ec42ed204d"),
  red: U("1586985289688-ca3cf47d3e6e"), straw: U("1563729784474-d77dbb933a9e"), dessert: U("1488477181946-6428a0291777"),
  pastry: U("1551024601-bec78aea704b"), pizza: U("1513104890138-7c749659a591"), bread: U("1509440159596-0249088772ff"),
  burger: U("1568901346375-23c9450c58cd"), fries: U("1573080496219-bb080dd4f877"), pasta: U("1621996346565-e3dbc646d9a9"),
  momos: U("1534422298391-e4f8c172dddb"), sandwich: U("1528735602780-2552fd46c7af"), garlic: U("1509440159596-0249088772ff"), shake: U("1572490122747-3968b75cc699"),
  coffee: U("1495474472287-4d71bcdd2085"), iced: U("1461023058943-07fcbe16d735")
};
const CATS = [["all","All"],["cakes","Celebration cakes"],["chocolate","Chocolate cakes"],["fruit","Fruit & cream"],["desserts","Pastries & desserts"],["savoury","Pizza & savoury"],["fastfood","Fast food & dine-in"],["drinks","Beverages"]];
const L = (id,name,cat,price,weight,img,desc,featured) => ({id,name,cat,price,weight,img,desc,featured,veg:true,status:"listed"});
const P = (id,name,cat,img,desc) => ({id,name,cat,price:null,img,desc,status:"proposed"});
const PRODUCTS = [
  L("royal-belgian","Royal Belgian Cake","chocolate",589,"½ kg",IMG.choc,"Rich chocolate truffle-style cake with soft sponge, smooth cream and a dark chocolate finish.",1),
  L("choco-truffle","Choco Truffle Cake","chocolate",779,"½ kg",IMG.layer,"Deep chocolate flavour with soft layers and a truffle-inspired finish.",1),
  L("black-forest","Black Forest Cake","chocolate",499,"½ kg",IMG.slice,"Chocolate sponge, cream and cherry decoration in a classic combination.",1),
  L("red-velvet","Red Velvet Cake","cakes",589,"",IMG.red,"A red velvet-style cake with a smooth, creamy finish.",1),
  L("fresh-fruits","Fresh Fruits Cake","fruit",789,"½ kg",IMG.fruit,"Light cream, soft sponge and a colourful fruit topping.",1),
  L("butterscotch","Butterscotch Cake","cakes",479,"",IMG.cream,"Soft layers with creamy butterscotch flavour and caramel notes.",1),
  L("white-forest","White Forest Cake","cakes",489,"½ kg",IMG.deco,"Vanilla-style layers finished with cream and white chocolate-inspired decoration."),
  L("choco-almonds","Choco Almonds","chocolate",589,"",IMG.layer,"Chocolate-forward cake with the crunch of almonds."),
  L("pineapple","Pineapple Cake","fruit",449,"250 g",IMG.cream,"A light, fruity cake with a creamy finish."),
  L("vanilla","Vanilla Cake","cakes",449,"",IMG.deco,"A familiar, soft and creamy cake for simple celebrations."),
  L("strawberry","Strawberry Cake","fruit",479,"½ kg",IMG.straw,"Soft layers with strawberry flavour and a light cream finish."),
  L("choco-chips","Choco Chips Cake","chocolate",499,"½ kg",IMG.choc,"Chocolate layers topped with chocolate chips."),
  L("choco-fudge","Choco Fudge Cake","chocolate",549,"½ kg",IMG.slice,"A dense, indulgent chocolate fudge-style cake."),
  L("mango","Mango Cake","fruit",479,"½ kg",IMG.fruit,"A fruity mango-flavoured cake with creamy layers."),
  L("oreo","Oreo Cake","cakes",499,"½ kg",IMG.layer,"A chocolate-and-cookie cake with a creamy finish."),
  L("special-oreo","Special Oreo Cake","cakes",600,"½ kg",IMG.choc,"A special chocolate-and-cookie cake for dessert lovers."),
  L("special-kitkat","Special Kit Kat Cake","cakes",600,"½ kg",IMG.deco,"A chocolate-forward celebration cake with Kit Kat-style decoration."),
  P("choc-pastry","Chocolate Pastry","desserts",IMG.slice,"A single slice for an everyday chocolate craving."),
  P("brownie","Chocolate Brownie","desserts",IMG.dessert,"Fudgy, chocolatey and good with coffee."),
  P("cupcakes","Cupcakes","desserts",IMG.pastry,"Small treats, easy to share."),
  P("cookies","Assorted Cookies","desserts",IMG.bread,"A mixed box for gifting or snacking."),
  P("margherita","Margherita Pizza","savoury",IMG.pizza,"Simple, cheesy and comforting."),
  P("garlic-bread","Cheese Garlic Bread","savoury",IMG.garlic,"Warm, buttery and best shared."),
  P("veg-sandwich","Grilled Veg Sandwich","savoury",IMG.sandwich,"A quick savoury bite."),
  P("farmhouse","Farmhouse Pizza","fastfood",IMG.pizza,"Loaded with vegetables and plenty of cheese."),
  P("veg-burger","Veg Burger","fastfood",IMG.burger,"A crisp patty, fresh veggies and sauce in a soft bun."),
  P("fries","French Fries","fastfood",IMG.fries,"Golden, salted and made for sharing."),
  P("peri-fries","Peri-Peri Fries","fastfood",IMG.fries,"Fries with a spicy peri-peri kick."),
  P("white-pasta","White Sauce Pasta","fastfood",IMG.pasta,"Creamy, cheesy and comforting."),
  P("red-pasta","Red Sauce Pasta","fastfood",IMG.pasta,"Tangy tomato sauce with a little spice."),
  P("veg-momos","Veg Momos","fastfood",IMG.momos,"Steamed dumplings served with chutney."),
  P("paneer-momos","Paneer Momos","fastfood",IMG.momos,"Soft dumplings with a paneer filling."),
  P("paneer-sandwich","Paneer Sandwich","fastfood",IMG.sandwich,"Grilled and filling, good with a shake."),
  P("cold-coffee","Cold Coffee","drinks",IMG.iced,"Chilled and creamy."),
  P("cappuccino","Cappuccino","drinks",IMG.coffee,"A warm cup to go with your slice."),
  P("shake","Oreo Milkshake","drinks",IMG.shake,"Thick, sweet and cookie-flavoured.")
];
const GALLERY = [IMG.choc,IMG.burger,IMG.dessert,IMG.fruit,IMG.momos,IMG.coffee,IMG.pizza,IMG.red,IMG.fries,IMG.pastry,IMG.shake,IMG.iced];
