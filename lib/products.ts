export type CategoryId =
  | "fouille"
  | "repos"
  | "hydratation"
  | "coffrets";

export type RabbitId = "ashura" | "athena" | "freya";

export type SupplierChannel =
  | "DSers"
  | "CJdropshipping"
  | "Kerbl-Van der Meer UE"
  | "Qingdao BANABA (échantillon)";

export type RabbitProfile = {
  id: RabbitId;
  name: string;
  shortLabel: string;
  avatar: string;
  avatarAlt: string;
  avatarPosition: string;
};

export const RABBIT_PROFILES: Record<RabbitId, RabbitProfile> = {
  ashura: {
    id: "ashura",
    name: "Ashura",
    shortLabel: "Curieux et affectueux",
    avatar: "/images/rabbits/ashura-debout.jpg",
    avatarAlt: "Portrait d'Ashura, lapin bélier brun foncé",
    avatarPosition: "object-[50%_22%]",
  },
  athena: {
    id: "athena",
    name: "Athéna",
    shortLabel: "Indépendante et exigeante",
    avatar: "/images/rabbits/athena.jpg",
    avatarAlt: "Portrait d'Athéna, lapine bélier noir et blanc",
    avatarPosition: "object-[50%_38%]",
  },
  freya: {
    id: "freya",
    name: "Freya",
    shortLabel: "Douce et observatrice",
    avatar: "/images/rabbits/freya.jpg",
    avatarAlt: "Portrait de Freya, lapine bélier brun clair",
    avatarPosition: "object-[50%_34%]",
  },
};

export type Product = {
  handle: string;
  title: string;
  sku: string;
  price: number;
  compareAt: number;
  grams: number;
  type: string;
  category: CategoryId;
  material: string;
  testedBy: RabbitId[];
  rabbitNote: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageRatio: "square" | "landscape";
  lead: string;
  why: string[];
  safety: string;
  margaux: string;
  tips: string[];
  bundleNote?: string;
  badge?: "Best-seller" | "Édition numérotée" | "Nouveauté phare";
  contents?: string[];
  complementaryHandle?: string;
  seoTitle: string;
  seoDescription: string;
  /** Estimated purchase cost for the internal manager view. Not a supplier quote. */
  estimatedCost: number;
  supplier: SupplierChannel;
};

export const CATEGORIES: { id: "tous" | CategoryId; label: string }[] = [
  { id: "tous", label: "Toute la sélection" },
  { id: "fouille", label: "Fouiller & ronger" },
  { id: "repos", label: "Repos & cabanes" },
  { id: "hydratation", label: "Hydratation & repas" },
  { id: "coffrets", label: "Coffrets" },
];

export const FREE_SHIPPING_THRESHOLD = 55;

const WHY = [
  "Il les occupe et réduit l'ennui (moins de bêtises, plus de câlins)",
  "Il respecte leurs besoins naturels : fouiller, ronger, se cacher",
  "Il crée un moment de complicité avec vous",
];

const SAFETY =
  "Matières naturelles non traitées (bois brut sans vernis, fibres végétales, tissu lavable ou inox 304), garanti zéro plastique et zéro silicone. Ce produit ne remplace pas le foin à volonté.";

const MARGAUX =
  "J'ai 3 lapins à la maison, et je sais à quel point c'est exigeant au quotidien. Chez Maison Clapier, je ne garde que ce qui a passé leur test, pour que vos lapins soient doux, sociables et surtout très heureux. — Margaux — Maison Clapier";

const TIPS = [
  "Présentez-le près de sa zone de vie, avec quelques brins de persil ou d'herbes séchées pour attirer sa curiosité",
  "Changez-le de place chaque semaine pour garder l'effet nouveauté",
  "Vérifiez son usure régulièrement et remplacez les parties trop rongées",
];

export const products: Product[] = [{handle:"fontaine-eau-sans-fil-inox",title:"Fontaine à eau sans fil inox 304",sku:"MC-FONT-304",price:59.9,compareAt:69.9,grams:1150,type:"Hydratation sans fil",category:"hydratation",material:"Acier inoxydable 304 alimentaire, batterie 4000 mAh",testedBy:["athena","ashura","freya"],rabbitNote:"Zéro câble au sol à ronger : Athéna boit sans méfiance dans une eau fraîche qui circule en silence.",tags:["hydratation","fontaine","inox","sans-fil","phare","maison-clapier"],image:"/images/products/fontaine-eau-sans-fil-inox.jpg",imageAlt:"Fontaine à eau sans fil en acier inoxydable 304 brossé posée sur un sol clair en travertin et bois naturel",imageRatio:"landscape",lead:"Conçue sans aucun câble électrique au sol pour éviter tout risque de rongement. Cuve en acier inoxydable 304 alimentaire, pompe silencieuse et autonomie longue durée sur batterie rechargeable.",why:["Aucun fil au sol : élimine le danger numéro un des fontaines classiques avec des lapins en liberté","Eau filtrée et oxygénée en continu pour encourager une bonne hydratation quotidienne","Inox 304 brossé hygiénique, sans plastique qui retient les odeurs, facile à rincer"],safety:"Acier inoxydable 304 apte au contact alimentaire, fonctionnement basse tension sur batterie sans fil secteur. Nettoyez la cuve deux fois par semaine et remplacez le filtre selon la dureté de l'eau.",margaux:"Avec trois lapins en liberté au salon, une fontaine branchée sur secteur était impensable. Le sans-fil en inox 304 coche enfin sécurité, silence et hygiène — nos échantillons sont en cours de test final.",tips:["Installez-la près du bac à foin, sur un sol plat loin des courants d'air","Laissez sa gamelle habituelle à côté les deux premiers jours le temps qu'il adopte le filet d'eau","Rechargez le module batterie hors de portée des lapins"],badge:"Nouveauté phare",complementaryHandle:"coffret-athena-la-fine-bouche",seoTitle:"Fontaine à eau sans fil inox 304 pour lapins | Maison Clapier",seoDescription:"Fontaine à eau sans fil en acier inoxydable 304 pour lapins : zéro câble à ronger, batterie 4000 mAh, pompe silencieuse et eau fraîche filtrée.",estimatedCost:23.5,supplier:"Qingdao BANABA (échantillon)"},{handle:"tapis-de-fouille-potager",title:"Tapis de fouille Potager",sku:"MC-FOUIL-01",price:19.9,compareAt:24.9,grams:350,type:"Jouets d'enrichissement",category:"fouille",material:"Feutre épais lavable sans teinture toxique",testedBy:["ashura","freya"],rabbitNote:"Le favori d'Ashura dès le matin : il y cherche ses herbes séchées et quelques brins de persil.",tags:["fouille","enrichissement","top5","maison-clapier"],image:"/images/products/tapis-de-fouille-potager.jpg",imageAlt:"Tapis de fouille en feutre en forme de potager, avec des carottes",imageRatio:"square",lead:"Tapis de fouille lavable en forme de potager : on cache les granulés ou les herbes séchées dans les carottes en feutre, et votre lapin cherche comme il le ferait dans la nature.",why:WHY,safety:SAFETY,margaux:MARGAUX,tips:TIPS,badge:"Best-seller",complementaryHandle:"coffret-ashura-le-curieux",seoTitle:"Tapis de fouille Potager | Maison Clapier",seoDescription:"Tapis de fouille lavable en forme de potager : on cache les granulés ou les herbes séchées dans les carottes en feutre, et votre lapin cherche comme il le ferait dans la nature.",estimatedCost:6.4,supplier:"CJdropshipping"},{handle:"chateau-bois-etages",title:"Château en bois à étages",sku:"MC-CHAT-01",price:39.9,compareAt:49.9,grams:1650,type:"Cabanes & tunnels",category:"repos",material:"Épicéa massif non traité, assemblage sans colle toxique",testedBy:["athena","ashura"],rabbitNote:"Le perchoir d'Athéna : elle domine le salon depuis la terrasse tout en gardant deux sorties au sol.",tags:["cabane","chateau","bois","top5","maison-clapier"],image:"/images/products/chateau-bois-etages.jpg",imageAlt:"Château en bois naturel clair à deux étages avec rampe",imageRatio:"square",lead:"Cabane en bois naturel non traité, à deux étages avec rampe et cachettes. Le vrai poste d'observation d'un lapin heureux en liberté.",why:WHY,safety:SAFETY,margaux:MARGAUX,tips:TIPS,badge:"Best-seller",complementaryHandle:"coffret-freya-la-timide",seoTitle:"Château en bois à étages | Maison Clapier",seoDescription:"Cabane en bois naturel non traité, à deux étages avec rampe et cachettes. Le vrai poste d'observation d'un lapin heureux en liberté.",estimatedCost:15.8,supplier:"Kerbl-Van der Meer UE"},{handle:"cabane-jonc-de-mer",title:"Cabane tressée en jonc de mer",sku:"MC-CABA-01",price:17.9,compareAt:22.9,grams:480,type:"Cabanes & tunnels",category:"repos",material:"Jonc de mer naturel tressé main, 100 % grignotable",testedBy:["freya"],rabbitNote:"Le refuge préféré de Freya pour ses siestes : une fibre douce qui rassure et se grignote sans risque.",tags:["cabane","naturel","top5","maison-clapier"],image:"/images/products/cabane-jonc-de-mer.jpg",imageAlt:"Cabane ronde tressée en jonc de mer naturel sur un tapis de lin",imageRatio:"square",lead:"Cabane 100 % jonc de mer naturel, tressée à la main. Votre lapin s'y cache, s'y repose et peut la grignoter sans danger.",why:WHY,safety:SAFETY,margaux:MARGAUX,tips:TIPS,complementaryHandle:"coffret-freya-la-timide",seoTitle:"Cabane tressée en jonc de mer | Maison Clapier",seoDescription:"Cabane 100 % jonc de mer naturel, tressée à la main. Votre lapin s'y cache, s'y repose et peut la grignoter sans danger.",estimatedCost:5.9,supplier:"CJdropshipping"},{handle:"tunnel-pliable-3-voies",title:"Tunnel pliable 3 voies",sku:"MC-TUNN-03",price:22.9,compareAt:29.9,grams:520,type:"Cabanes & tunnels",category:"repos",material:"Toile coton-lin résistante, armature souple pliable",testedBy:["ashura","athena"],rabbitNote:"Idéal pour les courses du soir d'Ashura : trois sorties pour ne jamais se sentir coincé.",tags:["tunnel","jeu","top5","maison-clapier"],image:"/images/products/tunnel-pliable-3-voies.jpg",imageAlt:"Tunnel en tissu naturel à trois entrées, posé sur du parquet",imageRatio:"square",lead:"Tunnel en tissu résistant avec 3 entrées et une fenêtre centrale. Se plie en deux secondes pour le rangement.",why:WHY,safety:SAFETY,margaux:MARGAUX,tips:TIPS,complementaryHandle:"coffret-freya-la-timide",seoTitle:"Tunnel pliable 3 voies | Maison Clapier",seoDescription:"Tunnel en tissu résistant avec 3 entrées et une fenêtre centrale. Se plie en deux secondes pour le rangement.",estimatedCost:7.5,supplier:"CJdropshipping"},{handle:"gobelets-empilables-8",title:"Gobelets empilables d'éveil (x8)",sku:"MC-GOBE-08",price:12.9,compareAt:15.9,grams:180,type:"Jouets d'enrichissement",category:"fouille",material:"Bois naturel poncé, bords arrondis sans vernis",testedBy:["ashura"],rabbitNote:"Ashura adore les faire tomber un par un pour trouver la friandise cachée dessous.",tags:["eveil","enrichissement","top5","maison-clapier"],image:"/images/products/gobelets-empilables-8.jpg",imageAlt:"Huit gobelets en bois naturel, empilés et renversés",imageRatio:"square",lead:"Huit gobelets à empiler, renverser et pousser. Votre lapin joue avec et vous pouvez y cacher une friandise.",why:WHY,safety:SAFETY,margaux:MARGAUX,tips:TIPS,complementaryHandle:"coffret-ashura-le-curieux",seoTitle:"Gobelets empilables d'éveil (x8) | Maison Clapier",seoDescription:"Huit gobelets à empiler, renverser et pousser. Votre lapin joue avec et vous pouvez y cacher une friandise.",estimatedCost:3.1,supplier:"DSers"},{handle:"balles-herbe-a-rouler-8",title:"Balles d'herbe à rouler (x8)",sku:"MC-BALL-08",price:11.9,compareAt:14.9,grams:220,type:"Jouets à ronger",category:"fouille",material:"Herbe naturelle séchée, tressage sans ficelle synthétique",testedBy:["freya","ashura"],rabbitNote:"Silencieuses sur le parquet : Freya les grignote au calme près de sa cabane.",tags:["ronger","naturel","maison-clapier"],image:"/images/products/balles-herbe-a-rouler-8.jpg",imageAlt:"Huit balles tressées en herbe naturelle séchée",imageRatio:"square",lead:"Lot de 8 balles tressées en herbe naturelle. À faire rouler, lancer et ronger pour user les dents sainement.",why:WHY,safety:SAFETY,margaux:MARGAUX,tips:TIPS,complementaryHandle:"coffret-ashura-le-curieux",seoTitle:"Balles d'herbe à rouler (x8) | Maison Clapier",seoDescription:"Lot de 8 balles tressées en herbe naturelle. À faire rouler, lancer et ronger pour user les dents sainement.",estimatedCost:2.9,supplier:"DSers"},{handle:"balles-osier-rotin-3",title:"Balles osier et rotin (x3)",sku:"MC-OSIE-03",price:12.9,compareAt:15.9,grams:160,type:"Jouets à ronger",category:"fouille",material:"Osier et rotin bruts non traités",testedBy:["ashura","freya"],rabbitNote:"On y glisse deux brins de foin ou de persil pour prolonger le jeu sans bruit.",tags:["ronger","naturel","maison-clapier"],image:"/images/products/balles-osier-rotin-3.jpg",imageAlt:"Trois balles tressées en osier et rotin naturel",imageRatio:"square",lead:"Trois balles en osier et rotin non traités. Idéales pour y glisser un peu de foin et stimuler le jeu.",why:WHY,safety:SAFETY,margaux:MARGAUX,tips:TIPS,complementaryHandle:"coffret-athena-la-fine-bouche",seoTitle:"Balles osier et rotin (x3) | Maison Clapier",seoDescription:"Trois balles en osier et rotin non traités. Idéales pour y glisser un peu de foin et stimuler le jeu.",estimatedCost:3.3,supplier:"DSers"},{handle:"ratelier-3-en-1-bois",title:"Râtelier 3-en-1 en bois",sku:"MC-RATE-01",price:34.9,compareAt:42.9,grams:1350,type:"Confort & repas",category:"hydratation",material:"Bois massif naturel et deux bols en céramique mate",testedBy:["athena","freya"],rabbitNote:"Athéna refuse le foin piétiné : ce râtelier garde les brins propres juste au-dessus de son bac.",tags:["repas","foin","bois","maison-clapier"],image:"/images/products/ratelier-3-en-1-bois.jpg",imageAlt:"Râtelier à foin en bois naturel avec deux gamelles en céramique",imageRatio:"square",lead:"Râtelier à foin en bois naturel combiné à deux gamelles et un bac propre. Le coin repas propre et joli dans le salon.",why:WHY,safety:SAFETY,margaux:MARGAUX,tips:TIPS,complementaryHandle:"coffret-freya-la-timide",seoTitle:"Râtelier 3-en-1 en bois | Maison Clapier",seoDescription:"Râtelier à foin en bois naturel combiné à deux gamelles et un bac propre. Le coin repas propre et joli dans le salon.",estimatedCost:13.5,supplier:"Kerbl-Van der Meer UE"},{"handle":"coffret-athena-la-fine-bouche","title":"Coffret Athéna la fine bouche","sku":"MC-COFF-ATH","price":99.9,"compareAt":114.7,"grams":2900,"type":"Coffret nominatif","category":"coffrets","material":"Feutre lavable, bois massif naturel non traité et inox 304 — zéro plastique, zéro silicone","testedBy":["athena"],"rabbitNote":"Athéna, notre déesse grecque noire et blanche, ne mange pas n'importe comment : elle fouille, choisit, puis boit à sa fontaine.","tags":["coffret","athena","fouille","repas","hydratation","maison-clapier"],"image":"/images/products/coffret-athena-la-fine-bouche.jpg","imageAlt":"Coffret en bois naturel brut à compartiments avec tapis de fouille et accessoires de repas","imageRatio":"landscape","lead":"L'univers fouille, repas et hydratation d'Athéna : 1 tapis de fouille lavable Potager + 1 râtelier 3-en-1 tout en bois + 1 fontaine sans fil en inox 304, présentés dans leur coffret en bois naturel brut à compartiments.","why":WHY,"safety":SAFETY,"margaux":MARGAUX,"tips":TIPS,"bundleNote":"Le coin repas complet des fines bouches : chercher sa ration, picorer son foin et boire une eau fraîche. Près de 15 € d'économie par rapport aux pièces séparées.","badge":"Nouveauté phare","contents":["1 tapis de fouille lavable Potager","1 râtelier 3-en-1 tout en bois","1 fontaine sans fil en inox 304","1 coffret en bois naturel brut à compartiments","1 carte illustrée signée Margaux"],"complementaryHandle":"coffret-freya-la-timide","seoTitle":"Coffret Athéna la fine bouche — fouille, repas et hydratation | Maison Clapier","seoDescription":"Tapis de fouille Potager, râtelier 3-en-1 tout en bois et fontaine sans fil inox 304 dans un coffret en bois brut. Zéro plastique.","estimatedCost":52,"supplier":"CJdropshipping"},{"handle":"coffret-ashura-le-curieux","title":"Coffret Ashura le curieux","sku":"MC-COFF-ASH","price":42.9,"compareAt":48.7,"grams":1100,"type":"Coffret nominatif","category":"coffrets","material":"Bois naturel brut non traité, coton-lin, osier et rotin — zéro plastique, zéro silicone","testedBy":["ashura"],"rabbitNote":"Ashura, notre bélier brun foncé, fourre son nez partout : ce coffret, c'est son terrain d'exploration (et il y cache volontiers son persil).","tags":["coffret","ashura","exploration","eveil","maison-clapier"],"image":"/images/products/coffret-ashura-le-curieux.jpg","imageAlt":"Coffret en bois naturel brut à compartiments avec gobelets en bois et balles en fibres naturelles","imageRatio":"landscape","lead":"L'univers exploration, jeu et éveil d'Ashura : 1 tunnel naturel 3 voies + 8 gobelets empilables 100 % bois brut + 3 balles à ronger en osier et rotin, présentés dans leur coffret en bois naturel brut à compartiments.","why":WHY,"safety":SAFETY,"margaux":MARGAUX,"tips":TIPS,"bundleNote":"Pour les lapins curieux qui veulent tout explorer : de quoi courir, chercher et ronger, sans une once de plastique. Près de 6 € d'économie par rapport aux pièces séparées.","badge":"Best-seller","contents":["1 tunnel naturel 3 voies en coton-lin","8 gobelets empilables 100 % bois brut","3 balles à ronger en osier et rotin","1 coffret en bois naturel brut à compartiments","1 carte illustrée signée Margaux"],"complementaryHandle":"coffret-athena-la-fine-bouche","seoTitle":"Coffret Ashura le curieux — exploration et éveil | Maison Clapier","seoDescription":"Tunnel naturel 3 voies, gobelets 100 % bois brut et balles en osier dans un coffret en bois brut à compartiments. Zéro plastique.","estimatedCost":17.5,"supplier":"CJdropshipping"},{"handle":"coffret-freya-la-timide","title":"Coffret Freya la timide","sku":"MC-COFF-FRE","price":34.9,"compareAt":39.7,"grams":900,"type":"Coffret nominatif","category":"coffrets","material":"Jonc de mer tressé, herbe séchée et fibres naturelles non traitées — zéro plastique, zéro silicone","testedBy":["freya"],"rabbitNote":"Freya, notre déesse nordique marron clair, aime d'abord observer : il lui faut un cocon pour se sentir en sécurité.","tags":["coffret","freya","cocon","douceur","maison-clapier"],"image":"/images/products/coffret-freya-la-timide.jpg","imageAlt":"Coffret en bois naturel brut à compartiments avec cabane en jonc de mer et balles d'herbe","imageRatio":"landscape","lead":"L'univers cocon, cachette et douceur de Freya : 1 cabane tressée en jonc de mer + 8 balles d'herbe douce à ronger + 3 balles en osier apaisantes, 100 % fibres naturelles non traitées, présentées dans leur coffret en bois naturel brut à compartiments.","why":WHY,"safety":SAFETY,"margaux":MARGAUX,"tips":TIPS,"bundleNote":"Pour les lapins timides qui ont besoin d'un refuge : se cacher, se rassurer, grignoter en paix. Près de 5 € d'économie par rapport aux pièces séparées.","contents":["1 cabane tressée en jonc de mer","8 balles d'herbe douce à ronger","3 balles en osier et rotin brut","1 coffret en bois naturel brut à compartiments","1 carte illustrée signée Margaux"],"complementaryHandle":"coffret-ashura-le-curieux","seoTitle":"Coffret Freya la timide — cocon et douceur | Maison Clapier","seoDescription":"Cabane en jonc de mer, balles d'herbe douce et balles en osier dans un coffret en bois brut à compartiments. 100 % fibres naturelles.","estimatedCost":15,"supplier":"CJdropshipping"}];

export function getProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export function formatPrice(amount: number): string {
  return amount.toFixed(2).replace(".", ",") + " €";
}

export function savings(product: Product): number {
  return Math.max(0, Number((product.compareAt - product.price).toFixed(2)));
}

export function marginPercent(product: Product): number {
  return ((product.price - product.estimatedCost) / product.price) * 100;
}

export function formatPercent(value: number): string {
  return Math.round(value) + " %";
}

export function getCoffretsInOrder(): Product[] {
  const order = [
    "coffret-ashura-le-curieux",
    "coffret-athena-la-fine-bouche",
    "coffret-freya-la-timide",
  ];
  return order
    .map((handle) => products.find((p) => p.handle === handle))
    .filter((p): p is Product => Boolean(p));
}
