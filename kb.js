// KNOWLEDGE BASE: facts, taxonomy, cross-reactions, swaps, rules
const ALLERGENS=[["peanut","Peanut"],["tree_nut","Tree nut"],["milk","Milk"],["egg","Egg"],["wheat","Wheat"],["soy","Soy"],["sesame","Sesame"],["fish","Fish"],["shellfish","Shellfish"],["mustard","Mustard"],["coconut","Coconut"],["legume","Legumes"],["latex","Latex"]];
const D=(id,n,e,ing,may="")=>({id,n,e,ing:ing.split(" "),may:may?may.split(" "):[]});
const DISHES=[
D("butter_chicken","Butter chicken","🍗","chicken butter cream tomato cashew_paste spices"),
D("tandoori_chicken","Tandoori chicken","🍖","chicken yogurt mustard_oil spices lemon"),
D("palak_paneer","Palak paneer","🥬","spinach paneer cream onion spices"),
D("chole_bhature","Chole bhature","🫓","chickpeas wheat_flour yogurt onion spices"),
D("masala_dosa","Masala dosa","🥞","rice urad_dal potato mustard_seeds curry_leaves coconut_chutney","peanut"),
D("idli_sambar","Idli sambar","⚪","rice urad_dal toor_dal tamarind mustard_seeds drumstick"),
D("dal_makhani","Dal makhani","🍲","black_lentils butter cream tomato spices"),
D("chicken_biryani","Chicken biryani","🍚","basmati_rice chicken yogurt saffron ghee fried_onion","tree_nut"),
D("prawn_malai_curry","Prawn malai curry","🦐","prawns coconut_milk mustard_oil onion spices","fish"),
D("goan_fish_curry","Goan fish curry","🐟","kingfish coconut_milk tamarind kokum spices","shellfish"),
D("samosa","Samosa","🥟","wheat_flour potato peas spices","peanut"),
D("egg_curry","Egg curry","🥚","egg onion tomato spices","mustard"),
D("soya_chaap","Soya chaap masala","🍢","soya_chaap yogurt onion spices"),
D("baingan_bharta","Baingan bharta","🍆","eggplant mustard_oil onion tomato"),
D("dhokla","Dhokla","🟨","besan yogurt mustard_seeds curry_leaves lemon","sesame"),
D("poha","Poha","🍛","flattened_rice peanut potato mustard_seeds curry_leaves"),
D("upma","Upma","🥣","semolina mustard_seeds cashew peas curry_leaves"),
D("fruit_chaat","Fruit chaat","🍌","banana apple pomegranate chaat_masala"),
D("gulab_jamun","Gulab jamun","🍡","khoya wheat_flour sugar_syrup cardamom","tree_nut"),
D("kheer","Kheer","🍮","rice milk sugar cashew almond cardamom"),
D("jalebi","Jalebi","🍥","wheat_flour sugar_syrup ghee saffron"),
D("til_ladoo","Til ladoo","🟤","sesame_seeds jaggery ghee","peanut"),
D("mango_lassi","Mango lassi","🥭","yogurt mango sugar cardamom")];
const G={milk:"paneer yogurt ghee butter cream khoya milk",tree_nut:"cashew cashew_paste almond pistachio",peanut:"peanut",egg:"egg",wheat:"wheat_flour semolina",soy:"soya_chaap",sesame:"sesame_seeds",fish:"kingfish",crustacean:"prawns",mustard:"mustard_seeds mustard_oil",coconut:"coconut_milk coconut_chutney",legume:"chickpeas urad_dal toor_dal black_lentils besan",latex_fruit:"banana kiwi"};
const DERIVED=Object.entries(G).flatMap(([a,l])=>l.split(" ").map(i=>[i,a]));
const ISA=[["crustacean","shellfish"],["mollusc","shellfish"]];
const CROSS=[["peanut","tree_nut"],["tree_nut","peanut"],["peanut","legume"],["latex","latex_fruit"]];
const SWAP={butter:"sunflower oil",ghee:"sunflower oil",cream:"tomato-onion gravy base",cashew_paste:"magaz (melon seed) paste",cashew:"pumpkin seeds",almond:"pumpkin seeds",peanut:"sunflower seeds",sesame_seeds:"sunflower seeds",mustard_oil:"sunflower oil",mustard_seeds:"cumin seeds",coconut_chutney:"mint chutney",coconut_milk:"tomato-onion gravy base",wheat_flour:"rice flour",semolina:"rice rava",besan:"rice flour"};
const RULES=[
{id:"R1",say:"A dish contains what its ingredients are derived from.",t:"contains(D, A) :- has(D, I), derived(I, A).",head:["contains","D","A"],body:[["has","D","I"],["derived","I","A"]]},
{id:"R2",say:"If a dish contains a kind of thing, it contains the broader group.",t:"contains(D, P) :- contains(D, C), is_a(C, P).",head:["contains","D","P"],body:[["contains","D","C"],["is_a","C","P"]]},
{id:"R3",say:"Unsafe: the dish contains something you avoid.",t:"unsafe(D, A) :- allergic(A), contains(D, A).",head:["unsafe","D","A"],body:[["allergic","A"],["contains","D","A"]]},
{id:"R4",say:"Caution: it contains something that cross-reacts with your allergen.",t:"caution(D, A) :- allergic(A), cross(A, B), contains(D, B).",head:["caution","D","A"],body:[["allergic","A"],["cross","A","B"],["contains","D","B"]]},
{id:"R5",say:"Caution: the kitchen says it may contain traces.",t:"caution(D, A) :- allergic(A), may_contain(D, A).",head:["caution","D","A"],body:[["allergic","A"],["may_contain","D","A"]]},
{id:"R6",say:"In severe allergy mode, every caution becomes unsafe.",t:"unsafe(D, A) :- caution(D, A), severe(on).",head:["unsafe","D","A"],body:[["caution","D","A"],["severe","on"]]}];
const BASE=[];
DISHES.forEach(d=>{d.ing.forEach(i=>BASE.push(["has",d.id,i]));d.may.forEach(a=>BASE.push(["may_contain",d.id,a]))});
DERIVED.forEach(x=>BASE.push(["derived",...x]));ISA.forEach(x=>BASE.push(["is_a",...x]));CROSS.forEach(x=>BASE.push(["cross",...x]));
