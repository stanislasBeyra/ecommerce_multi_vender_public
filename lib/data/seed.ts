import type {
  Product,
  Category,
  Subcategory,
  Shop,
  Store,
  Employee,
  User,
  Order,
  Payment,
  Commission,
  AccountingEntry,
  Payout,
  POSSale,
  Promotion,
  Review,
  AppNotification,
  ReturnRequest,
  Dispute,
  StockEntry,
  OrderStatus,
  PaymentMethod,
} from "@/lib/types";

const VILLES = ["Abidjan", "Bouaké", "Yamoussoukro", "San-Pédro", "Korhogo"];
const COMMUNES = ["Cocody", "Yopougon", "Marcory", "Plateau", "Treichville", "Adjamé", "Koumassi", "Abobo"];

export const CATEGORIES: Category[] = [
  { id: "cat-1", nom: "Mode & Vêtements", slug: "mode-vetements", description: "Prêt-à-porter homme, femme et enfant, wax et tenues traditionnelles.", imageSeed: "mode", statut: "actif", nbProduits: 6 },
  { id: "cat-2", nom: "Électronique", slug: "electronique", description: "Téléphones, accessoires et objets connectés.", imageSeed: "electronique", statut: "actif", nbProduits: 5 },
  { id: "cat-3", nom: "Maison & Cuisine", slug: "maison-cuisine", description: "Ustensiles, décoration et électroménager.", imageSeed: "maison", statut: "actif", nbProduits: 4 },
  { id: "cat-4", nom: "Beauté & Bien-être", slug: "beaute-bien-etre", description: "Cosmétiques, soins capillaires et parfums.", imageSeed: "beaute", statut: "actif", nbProduits: 4 },
  { id: "cat-5", nom: "Alimentation", slug: "alimentation", description: "Produits locaux, épices et boissons.", imageSeed: "alimentation", statut: "actif", nbProduits: 4 },
  { id: "cat-6", nom: "Enfants & Bébés", slug: "enfants-bebes", description: "Vêtements, jouets et puériculture.", imageSeed: "enfants", statut: "actif", nbProduits: 3 },
  { id: "cat-7", nom: "Sport & Loisirs", slug: "sport-loisirs", description: "Équipements sportifs et loisirs de plein air.", imageSeed: "sport", statut: "actif", nbProduits: 3 },
  { id: "cat-8", nom: "Artisanat local", slug: "artisanat-local", description: "Bogolan, bijoux et objets d'art ivoiriens.", imageSeed: "artisanat", statut: "inactif", nbProduits: 3 },
];

export const SUBCATEGORIES: Subcategory[] = [
  { id: "sub-1", nom: "Homme", slug: "homme", categorieId: "cat-1", categorieNom: "Mode & Vêtements", statut: "actif", nbProduits: 3 },
  { id: "sub-2", nom: "Femme", slug: "femme", categorieId: "cat-1", categorieNom: "Mode & Vêtements", statut: "actif", nbProduits: 3 },
  { id: "sub-3", nom: "Téléphones", slug: "telephones", categorieId: "cat-2", categorieNom: "Électronique", statut: "actif", nbProduits: 2 },
  { id: "sub-4", nom: "Accessoires tech", slug: "accessoires-tech", categorieId: "cat-2", categorieNom: "Électronique", statut: "actif", nbProduits: 3 },
  { id: "sub-5", nom: "Cuisine", slug: "cuisine", categorieId: "cat-3", categorieNom: "Maison & Cuisine", statut: "actif", nbProduits: 2 },
  { id: "sub-6", nom: "Décoration", slug: "decoration", categorieId: "cat-3", categorieNom: "Maison & Cuisine", statut: "actif", nbProduits: 2 },
  { id: "sub-7", nom: "Soins capillaires", slug: "soins-capillaires", categorieId: "cat-4", categorieNom: "Beauté & Bien-être", statut: "actif", nbProduits: 2 },
  { id: "sub-8", nom: "Parfums", slug: "parfums", categorieId: "cat-4", categorieNom: "Beauté & Bien-être", statut: "actif", nbProduits: 2 },
];

export const SHOPS: Shop[] = [
  { id: "shop-1", nom: "Ivoire Mode", slug: "ivoire-mode", proprietaireId: "user-2", proprietaireNom: "Aïcha Koné", description: "Prêt-à-porter et wax haut de gamme depuis Abidjan.", logoSeed: "ivoire-mode", statut: "actif", commissionPct: 8, chiffreAffaires: 4820000, nbMagasins: 2, dateCreation: "2024-02-11", ville: "Abidjan" },
  { id: "shop-2", nom: "TechCI Store", slug: "techci-store", proprietaireId: "user-3", proprietaireNom: "Yao Kouadio", description: "Téléphones et accessoires électroniques garantis.", logoSeed: "techci", statut: "actif", commissionPct: 10, chiffreAffaires: 7120000, nbMagasins: 2, dateCreation: "2023-11-02", ville: "Abidjan" },
  { id: "shop-3", nom: "Kaba Déco", slug: "kaba-deco", proprietaireId: "user-4", proprietaireNom: "Fatou Diabaté", description: "Décoration et arts de la table pour la maison.", logoSeed: "kaba-deco", statut: "actif", commissionPct: 7, chiffreAffaires: 2140000, nbMagasins: 1, dateCreation: "2024-06-20", ville: "Yamoussoukro" },
  { id: "shop-4", nom: "Belle Peau Cosmétiques", slug: "belle-peau", proprietaireId: "user-5", proprietaireNom: "Nafissatou Bamba", description: "Cosmétiques naturels et soins capillaires africains.", logoSeed: "belle-peau", statut: "en_attente", commissionPct: 9, chiffreAffaires: 980000, nbMagasins: 1, dateCreation: "2026-05-14", ville: "Abidjan" },
  { id: "shop-5", nom: "Marché Frais CI", slug: "marche-frais-ci", proprietaireId: "user-6", proprietaireNom: "Ibrahim Ouattara", description: "Produits alimentaires et épices locales.", logoSeed: "marche-frais", statut: "actif", commissionPct: 6, chiffreAffaires: 1560000, nbMagasins: 1, dateCreation: "2024-09-03", ville: "Bouaké" },
  { id: "shop-6", nom: "Artisanat d'Abidjan", slug: "artisanat-abidjan", proprietaireId: "user-7", proprietaireNom: "Marie-Claire Gnahoré", description: "Bijoux, bogolan et objets d'art faits main.", logoSeed: "artisanat-abidjan", statut: "suspendu", commissionPct: 8, chiffreAffaires: 430000, nbMagasins: 1, dateCreation: "2023-08-19", ville: "Abidjan" },
];

export const STORES: Store[] = [
  { id: "store-1", nom: "Ivoire Mode — Cocody", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", ville: "Abidjan", adresse: "Rue des Jardins, Cocody", horaires: "8h – 19h", statut: "ouvert", nbEmployes: 3 },
  { id: "store-2", nom: "Ivoire Mode — Yopougon", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", ville: "Abidjan", adresse: "Marché de Yopougon", horaires: "8h – 18h", statut: "ouvert", nbEmployes: 2 },
  { id: "store-3", nom: "TechCI — Plateau", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", ville: "Abidjan", adresse: "Immeuble Alpha 2000, Plateau", horaires: "9h – 19h", statut: "ouvert", nbEmployes: 3 },
  { id: "store-4", nom: "TechCI — Marcory", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", ville: "Abidjan", adresse: "Zone 4, Marcory", horaires: "9h – 18h", statut: "ouvert", nbEmployes: 2 },
  { id: "store-5", nom: "Kaba Déco — Yamoussoukro", boutiqueId: "shop-3", boutiqueNom: "Kaba Déco", ville: "Yamoussoukro", adresse: "Avenue Houphouët-Boigny", horaires: "8h30 – 18h", statut: "ouvert", nbEmployes: 2 },
  { id: "store-6", nom: "Belle Peau — Adjamé", boutiqueId: "shop-4", boutiqueNom: "Belle Peau Cosmétiques", ville: "Abidjan", adresse: "Marché Adjamé", horaires: "8h – 19h", statut: "ferme", nbEmployes: 1 },
  { id: "store-7", nom: "Marché Frais — Bouaké", boutiqueId: "shop-5", boutiqueNom: "Marché Frais CI", ville: "Bouaké", adresse: "Grand marché, Bouaké", horaires: "7h – 17h", statut: "ouvert", nbEmployes: 2 },
  { id: "store-8", nom: "Artisanat — Treichville", boutiqueId: "shop-6", boutiqueNom: "Artisanat d'Abidjan", ville: "Abidjan", adresse: "Marché de Treichville", horaires: "9h – 17h", statut: "ferme", nbEmployes: 1 },
];

export const EMPLOYEES: Employee[] = [
  { id: "emp-1", prenom: "Salif", nom: "Traoré", role: "gerant", magasinId: "store-1", magasinNom: "Ivoire Mode — Cocody", statut: "actif", telephone: "0102030405", permissions: ["gerer_stock", "gerer_employes", "voir_ventes"], dateEmbauche: "2024-03-01" },
  { id: "emp-2", prenom: "Josiane", nom: "Kacou", role: "vendeur", magasinId: "store-1", magasinNom: "Ivoire Mode — Cocody", statut: "actif", telephone: "0102030406", permissions: ["voir_ventes"], dateEmbauche: "2024-04-15" },
  { id: "emp-3", prenom: "Bakary", nom: "Sanogo", role: "caissier", magasinId: "store-1", magasinNom: "Ivoire Mode — Cocody", statut: "actif", telephone: "0102030407", permissions: ["encaisser"], dateEmbauche: "2024-05-20" },
  { id: "emp-4", prenom: "Awa", nom: "Coulibaly", role: "vendeur", magasinId: "store-2", magasinNom: "Ivoire Mode — Yopougon", statut: "actif", telephone: "0102030408", permissions: ["voir_ventes"], dateEmbauche: "2024-06-10" },
  { id: "emp-5", prenom: "Kader", nom: "Diomandé", role: "gerant", magasinId: "store-3", magasinNom: "TechCI — Plateau", statut: "actif", telephone: "0102030409", permissions: ["gerer_stock", "gerer_employes", "voir_ventes"], dateEmbauche: "2023-12-01" },
  { id: "emp-6", prenom: "Chantal", nom: "Yao", role: "caissier", magasinId: "store-3", magasinNom: "TechCI — Plateau", statut: "actif", telephone: "0102030410", permissions: ["encaisser"], dateEmbauche: "2024-01-18" },
  { id: "emp-7", prenom: "Moussa", nom: "Fofana", role: "vendeur", magasinId: "store-4", magasinNom: "TechCI — Marcory", statut: "suspendu", telephone: "0102030411", permissions: ["voir_ventes"], dateEmbauche: "2024-02-25" },
  { id: "emp-8", prenom: "Adjoua", nom: "N'Guessan", role: "gerant", magasinId: "store-5", magasinNom: "Kaba Déco — Yamoussoukro", statut: "actif", telephone: "0102030412", permissions: ["gerer_stock", "voir_ventes"], dateEmbauche: "2024-07-02" },
  { id: "emp-9", prenom: "Habib", nom: "Cissé", role: "caissier", magasinId: "store-7", magasinNom: "Marché Frais — Bouaké", statut: "actif", telephone: "0102030413", permissions: ["encaisser"], dateEmbauche: "2024-09-15" },
  { id: "emp-10", prenom: "Rokia", nom: "Bakayoko", role: "vendeur", magasinId: "store-5", magasinNom: "Kaba Déco — Yamoussoukro", statut: "en_attente", telephone: "0102030414", permissions: ["voir_ventes"], dateEmbauche: "2026-04-01" },
];

export const USERS: User[] = [
  { id: "user-1", prenom: "Beyra", nom: "Stanislas", email: "beyrastanislas@gmail.com", telephone: "0708091011", role: "client", statut: "actif", avatarSeed: "beyra", dateInscription: "2025-01-10" },
  { id: "user-2", prenom: "Aïcha", nom: "Koné", email: "aicha.kone@ivoiremode.ci", telephone: "0102030201", role: "vendeur", statut: "actif", avatarSeed: "aicha", dateInscription: "2024-02-11" },
  { id: "user-3", prenom: "Yao", nom: "Kouadio", email: "yao.kouadio@techci.ci", telephone: "0102030202", role: "vendeur", statut: "actif", avatarSeed: "yao", dateInscription: "2023-11-02" },
  { id: "user-4", prenom: "Fatou", nom: "Diabaté", email: "fatou.diabate@kabadeco.ci", telephone: "0102030203", role: "vendeur", statut: "actif", avatarSeed: "fatou", dateInscription: "2024-06-20" },
  { id: "user-5", prenom: "Nafissatou", nom: "Bamba", email: "nafi.bamba@bellepeau.ci", telephone: "0102030204", role: "vendeur", statut: "en_attente", avatarSeed: "nafi", dateInscription: "2026-05-14" },
  { id: "user-6", prenom: "Ibrahim", nom: "Ouattara", email: "ibrahim.ouattara@marchefrais.ci", telephone: "0102030205", role: "vendeur", statut: "actif", avatarSeed: "ibrahim", dateInscription: "2024-09-03" },
  { id: "user-7", prenom: "Marie-Claire", nom: "Gnahoré", email: "mc.gnahore@artisanat.ci", telephone: "0102030206", role: "vendeur", statut: "suspendu", avatarSeed: "mc", dateInscription: "2023-08-19" },
  { id: "user-8", prenom: "Admin", nom: "CIDevMarket", email: "admin@cidevmarket.ci", telephone: "0700000000", role: "admin", statut: "actif", avatarSeed: "admin", dateInscription: "2023-01-01" },
  { id: "user-9", prenom: "Sarah", nom: "Kragbé", email: "sarah.kragbe@gmail.com", telephone: "0708091012", role: "client", statut: "actif", avatarSeed: "sarah", dateInscription: "2025-03-22" },
  { id: "user-10", prenom: "Didier", nom: "Assamoi", email: "didier.assamoi@gmail.com", telephone: "0708091013", role: "client", statut: "actif", avatarSeed: "didier", dateInscription: "2025-06-05" },
  { id: "user-11", prenom: "Grace", nom: "Amoin", email: "grace.amoin@gmail.com", telephone: "0708091014", role: "client", statut: "suspendu", avatarSeed: "grace", dateInscription: "2025-08-17" },
  { id: "user-12", prenom: "Salif", nom: "Traoré", email: "salif.traore@ivoiremode.ci", telephone: "0102030405", role: "gerant", statut: "actif", avatarSeed: "salif", dateInscription: "2024-03-01" },
];

const PRODUCT_BASE: Array<Omit<Product, "note" | "nbAvis" | "galerie" | "dateAjout">> = [
  { id: "prod-1", nom: "Boubou wax homme brodé", slug: "boubou-wax-homme-brode", categorieId: "cat-1", sousCategorieId: "sub-1", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", prix: 28000, prixBarre: 35000, description: "Boubou traditionnel en wax premium, broderie main, coupe moderne.", imageSeed: "boubou-homme", stockTotal: 34, enLigne: true, populaire: true },
  { id: "prod-2", nom: "Robe wax femme ajustée", slug: "robe-wax-femme-ajustee", categorieId: "cat-1", sousCategorieId: "sub-2", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", prix: 22000, description: "Robe cintrée en wax coloré, doublure satinée.", imageSeed: "robe-femme", stockTotal: 21, enLigne: true, nouveau: true },
  { id: "prod-3", nom: "Ensemble pagne 2 pièces", slug: "ensemble-pagne-2-pieces", categorieId: "cat-1", sousCategorieId: "sub-2", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", prix: 31000, prixBarre: 39000, description: "Ensemble haut + jupe en pagne tissé, finitions soignées.", imageSeed: "pagne-ensemble", stockTotal: 12, enLigne: true },
  { id: "prod-4", nom: "Chemise homme col mao", slug: "chemise-homme-col-mao", categorieId: "cat-1", sousCategorieId: "sub-1", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", prix: 15000, description: "Chemise coton léger, coupe droite, idéale climat tropical.", imageSeed: "chemise-homme", stockTotal: 40, enLigne: true },
  { id: "prod-5", nom: "Sandales cuir artisanales", slug: "sandales-cuir-artisanales", categorieId: "cat-1", sousCategorieId: "sub-1", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", prix: 12000, description: "Sandales en cuir véritable fabriquées à Abidjan.", imageSeed: "sandales", stockTotal: 18, enLigne: true },
  { id: "prod-6", nom: "Sac à main tissage raphia", slug: "sac-main-raphia", categorieId: "cat-1", sousCategorieId: "sub-2", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", prix: 18500, description: "Sac à main en raphia tissé, doublure intérieure.", imageSeed: "sac-raphia", stockTotal: 9, enLigne: true, nouveau: true },
  { id: "prod-7", nom: "Smartphone Infinix Note 40", slug: "smartphone-infinix-note-40", categorieId: "cat-2", sousCategorieId: "sub-3", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", prix: 145000, prixBarre: 165000, description: "128 Go, écran AMOLED 6.7\", charge rapide 45W.", imageSeed: "infinix-note40", stockTotal: 27, enLigne: true, populaire: true },
  { id: "prod-8", nom: "Smartphone Tecno Spark 20", slug: "smartphone-tecno-spark-20", categorieId: "cat-2", sousCategorieId: "sub-3", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", prix: 98000, description: "6 Go RAM, 128 Go, double SIM.", imageSeed: "tecno-spark20", stockTotal: 33, enLigne: true },
  { id: "prod-9", nom: "Écouteurs sans fil Pro", slug: "ecouteurs-sans-fil-pro", categorieId: "cat-2", sousCategorieId: "sub-4", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", prix: 12500, description: "Réduction de bruit active, autonomie 24h avec boîtier.", imageSeed: "ecouteurs", stockTotal: 60, enLigne: true, populaire: true },
  { id: "prod-10", nom: "Power bank 20000mAh", slug: "power-bank-20000mah", categorieId: "cat-2", sousCategorieId: "sub-4", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", prix: 9500, description: "Charge rapide double USB-C, indicateur LED.", imageSeed: "powerbank", stockTotal: 45, enLigne: true },
  { id: "prod-11", nom: "Montre connectée Fit 3", slug: "montre-connectee-fit-3", categorieId: "cat-2", sousCategorieId: "sub-4", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", prix: 21000, prixBarre: 27000, description: "Suivi santé, notifications, étanche IP68.", imageSeed: "montre-connectee", stockTotal: 15, enLigne: true, nouveau: true },
  { id: "prod-12", nom: "Service à café en céramique", slug: "service-cafe-ceramique", categorieId: "cat-3", sousCategorieId: "sub-5", boutiqueId: "shop-3", boutiqueNom: "Kaba Déco", prix: 17500, description: "Set de 6 tasses et sous-tasses, motifs peints main.", imageSeed: "service-cafe", stockTotal: 14, enLigne: true },
  { id: "prod-13", nom: "Lampe de salon fibre naturelle", slug: "lampe-salon-fibre", categorieId: "cat-3", sousCategorieId: "sub-6", boutiqueId: "shop-3", boutiqueNom: "Kaba Déco", prix: 26000, description: "Abat-jour tressé, lumière chaleureuse tamisée.", imageSeed: "lampe-salon", stockTotal: 8, enLigne: true, populaire: true },
  { id: "prod-14", nom: "Set de couteaux de cuisine", slug: "set-couteaux-cuisine", categorieId: "cat-3", sousCategorieId: "sub-5", boutiqueId: "shop-3", boutiqueNom: "Kaba Déco", prix: 19000, description: "5 couteaux acier inoxydable + bloc de rangement.", imageSeed: "couteaux", stockTotal: 22, enLigne: true },
  { id: "prod-15", nom: "Coussins décoratifs bogolan (x2)", slug: "coussins-bogolan", categorieId: "cat-3", sousCategorieId: "sub-6", boutiqueId: "shop-3", boutiqueNom: "Kaba Déco", prix: 13500, description: "Housses en tissu bogolan authentique, garnissage inclus.", imageSeed: "coussins-bogolan", stockTotal: 17, enLigne: true },
  { id: "prod-16", nom: "Beurre de karité brut 500g", slug: "beurre-karite-500g", categorieId: "cat-4", sousCategorieId: "sub-7", boutiqueId: "shop-4", boutiqueNom: "Belle Peau Cosmétiques", prix: 4500, description: "100% naturel, pressé à froid, non raffiné.", imageSeed: "karite", stockTotal: 70, enLigne: true, populaire: true },
  { id: "prod-17", nom: "Huile de coco vierge 250ml", slug: "huile-coco-vierge-250ml", categorieId: "cat-4", sousCategorieId: "sub-7", boutiqueId: "shop-4", boutiqueNom: "Belle Peau Cosmétiques", prix: 3800, description: "Extraction à froid, idéale cheveux et peau.", imageSeed: "huile-coco", stockTotal: 55, enLigne: true },
  { id: "prod-18", nom: "Parfum ambré Terre d'Ivoire", slug: "parfum-ambre-terre-ivoire", categorieId: "cat-4", sousCategorieId: "sub-8", boutiqueId: "shop-4", boutiqueNom: "Belle Peau Cosmétiques", prix: 15500, prixBarre: 19000, description: "Eau de parfum 50ml, notes boisées et épicées.", imageSeed: "parfum-ambre", stockTotal: 20, enLigne: true, nouveau: true },
  { id: "prod-19", nom: "Savon noir gommant artisanal", slug: "savon-noir-gommant", categorieId: "cat-4", sousCategorieId: "sub-7", boutiqueId: "shop-4", boutiqueNom: "Belle Peau Cosmétiques", prix: 2500, description: "Gomme et purifie en douceur, fabrication traditionnelle.", imageSeed: "savon-noir", stockTotal: 90, enLigne: true },
  { id: "prod-20", nom: "Attiéké premium 2kg", slug: "attieke-premium-2kg", categorieId: "cat-5", boutiqueId: "shop-5", boutiqueNom: "Marché Frais CI", prix: 2800, description: "Semoule de manioc fermentée, séchage traditionnel.", imageSeed: "attieke", stockTotal: 120, enLigne: true, populaire: true },
  { id: "prod-21", nom: "Café Robusta moulu 1kg", slug: "cafe-robusta-moulu-1kg", categorieId: "cat-5", boutiqueId: "shop-5", boutiqueNom: "Marché Frais CI", prix: 6200, description: "Torréfaction artisanale, arôme intense.", imageSeed: "cafe-robusta", stockTotal: 65, enLigne: true },
  { id: "prod-22", nom: "Piment moulu séché 200g", slug: "piment-moulu-seche-200g", categorieId: "cat-5", boutiqueId: "shop-5", boutiqueNom: "Marché Frais CI", prix: 1500, description: "Piment local séché au soleil, moulu fin.", imageSeed: "piment", stockTotal: 150, enLigne: true },
  { id: "prod-23", nom: "Jus de bissap artisanal 1L", slug: "jus-bissap-1l", categorieId: "cat-5", boutiqueId: "shop-5", boutiqueNom: "Marché Frais CI", prix: 2000, description: "Boisson à l'hibiscus, sans conservateurs.", imageSeed: "bissap", stockTotal: 80, enLigne: true, nouveau: true },
  { id: "prod-24", nom: "Body bébé coton bio (lot de 3)", slug: "body-bebe-coton-bio", categorieId: "cat-6", boutiqueId: "shop-1", boutiqueNom: "Ivoire Mode", prix: 9500, description: "Coton doux hypoallergénique, tailles 0-12 mois.", imageSeed: "body-bebe", stockTotal: 28, enLigne: true },
  { id: "prod-25", nom: "Poussette légère pliable", slug: "poussette-legere-pliable", categorieId: "cat-6", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", prix: 68000, prixBarre: 79000, description: "Châssis aluminium, pliage compact, panier de rangement.", imageSeed: "poussette", stockTotal: 6, enLigne: true, populaire: true },
  { id: "prod-26", nom: "Jouet éducatif en bois", slug: "jouet-educatif-bois", categorieId: "cat-6", boutiqueId: "shop-6", boutiqueNom: "Artisanat d'Abidjan", prix: 7500, description: "Fabriqué localement, peinture non toxique.", imageSeed: "jouet-bois", stockTotal: 19, enLigne: true },
  { id: "prod-27", nom: "Ballon de football officiel", slug: "ballon-football-officiel", categorieId: "cat-7", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", prix: 8500, description: "Taille 5, revêtement PU résistant.", imageSeed: "ballon-foot", stockTotal: 40, enLigne: true },
  { id: "prod-28", nom: "Tapis de yoga antidérapant", slug: "tapis-yoga-antiderapant", categorieId: "cat-7", boutiqueId: "shop-3", boutiqueNom: "Kaba Déco", prix: 11000, description: "Épaisseur 6mm, sangle de transport incluse.", imageSeed: "tapis-yoga", stockTotal: 24, enLigne: true },
  { id: "prod-29", nom: "Gourde isotherme 1L", slug: "gourde-isotherme-1l", categorieId: "cat-7", boutiqueId: "shop-2", boutiqueNom: "TechCI Store", prix: 6500, description: "Garde le froid 24h, acier inoxydable.", imageSeed: "gourde", stockTotal: 38, enLigne: true },
  { id: "prod-30", nom: "Collier perles bogolan", slug: "collier-perles-bogolan", categorieId: "cat-8", boutiqueId: "shop-6", boutiqueNom: "Artisanat d'Abidjan", prix: 8500, description: "Perles peintes main, fermoir laiton.", imageSeed: "collier-bogolan", stockTotal: 11, enLigne: false },
  { id: "prod-31", nom: "Masque décoratif Baoulé", slug: "masque-decoratif-baoule", categorieId: "cat-8", boutiqueId: "shop-6", boutiqueNom: "Artisanat d'Abidjan", prix: 24000, description: "Sculpture bois d'ébène, pièce unique.", imageSeed: "masque-baoule", stockTotal: 4, enLigne: true },
  { id: "prod-32", nom: "Panier tressé multiusage", slug: "panier-tresse-multiusage", categorieId: "cat-8", boutiqueId: "shop-6", boutiqueNom: "Artisanat d'Abidjan", prix: 6800, description: "Fibres végétales tressées à la main.", imageSeed: "panier-tresse", stockTotal: 16, enLigne: true },
];

export const PRODUCTS: Product[] = PRODUCT_BASE.map((p, i) => ({
  ...p,
  note: Number((3.6 + ((i * 7) % 14) / 10).toFixed(1)),
  nbAvis: 4 + ((i * 11) % 60),
  galerie: [p.imageSeed, `${p.imageSeed}-2`, `${p.imageSeed}-3`],
  dateAjout: `2026-0${1 + (i % 6)}-${String(3 + (i % 24)).padStart(2, "0")}`,
}));

const ORDER_STATUSES: OrderStatus[] = ["en_attente", "confirmee", "preparee", "expediee", "livree", "annulee"];
const PAY_METHODS: PaymentMethod[] = ["orange_money", "mtn_momo", "wave", "carte"];
const CLIENT_USERS = USERS.filter((u) => u.role === "client");

function buildHistorique(statut: OrderStatus, baseDate: string): Order["historique"] {
  const steps: OrderStatus[] = ["confirmee", "preparee", "expediee", "livree"];
  const idx = steps.indexOf(statut);
  const active = idx === -1 ? [] : steps.slice(0, idx + 1);
  return active.map((s, i) => ({
    statut: s,
    date: `${baseDate}T${String(9 + i * 3).padStart(2, "0")}:00:00`,
  }));
}

export const ORDERS: Order[] = Array.from({ length: 18 }).map((_, i) => {
  const client = CLIENT_USERS[i % CLIENT_USERS.length];
  const p1 = PRODUCTS[i % PRODUCTS.length];
  const p2 = PRODUCTS[(i + 5) % PRODUCTS.length];
  const statut = ORDER_STATUSES[i % ORDER_STATUSES.length];
  const qte1 = 1 + (i % 3);
  const qte2 = i % 4 === 0 ? 1 : 0;
  const sousTotal = p1.prix * qte1 + (qte2 ? p2.prix * qte2 : 0);
  const livraison = 1500;
  const date = `2026-07-${String(1 + (i % 20)).padStart(2, "0")}`;
  const articles = [
    { produitId: p1.id, produitNom: p1.nom, imageSeed: p1.imageSeed, prixUnitaire: p1.prix, quantite: qte1 },
    ...(qte2 ? [{ produitId: p2.id, produitNom: p2.nom, imageSeed: p2.imageSeed, prixUnitaire: p2.prix, quantite: qte2 }] : []),
  ];
  return {
    id: `order-${i + 1}`,
    numero: `CDM-2026-${1000 + i}`,
    clientId: client.id,
    clientNom: `${client.prenom} ${client.nom}`,
    boutiqueId: p1.boutiqueId,
    boutiqueNom: p1.boutiqueNom,
    articles,
    sousTotal,
    livraison,
    total: sousTotal + livraison,
    statut,
    adresseLivraison: `${COMMUNES[i % COMMUNES.length]}, ${VILLES[i % VILLES.length]}`,
    moyenPaiement: PAY_METHODS[i % PAY_METHODS.length],
    date,
    historique: buildHistorique(statut, date),
  };
});

export const PAYMENTS: Payment[] = ORDERS.map((o, i) => ({
  id: `pay-${i + 1}`,
  commandeId: o.id,
  commandeNumero: o.numero,
  moyen: o.moyenPaiement,
  montant: o.total,
  statut: o.statut === "annulee" ? "rembourse" : i % 9 === 0 ? "echoue" : "reussi",
  date: o.date,
}));

export const COMMISSIONS: Commission[] = SHOPS.map((s) => ({
  boutiqueId: s.id,
  boutiqueNom: s.nom,
  tauxPct: s.commissionPct,
  chiffreAffaires: s.chiffreAffaires,
  montantPreleve: Math.round((s.chiffreAffaires * s.commissionPct) / 100),
  periode: "Juillet 2026",
}));

export const ACCOUNTING_ENTRIES: AccountingEntry[] = [
  { id: "acc-1", libelle: "Ventes en ligne — juillet", type: "credit", montant: 5230000, categorie: "Ventes", date: "2026-07-05" },
  { id: "acc-2", libelle: "Commission plateforme — Ivoire Mode", type: "credit", montant: 385600, categorie: "Commission", date: "2026-07-06" },
  { id: "acc-3", libelle: "Reversement boutique TechCI Store", type: "debit", montant: 640800, categorie: "Reversement", date: "2026-07-07" },
  { id: "acc-4", libelle: "Frais Mobile Money (Orange Money)", type: "debit", montant: 28500, categorie: "Frais", date: "2026-07-08" },
  { id: "acc-5", libelle: "Ventes caisse magasin — Cocody", type: "credit", montant: 312000, categorie: "Ventes", date: "2026-07-09" },
  { id: "acc-6", libelle: "Remboursement client — commande annulée", type: "debit", montant: 47000, categorie: "Remboursement", date: "2026-07-10" },
  { id: "acc-7", libelle: "Commission plateforme — Kaba Déco", type: "credit", montant: 149800, categorie: "Commission", date: "2026-07-11" },
  { id: "acc-8", libelle: "Frais hébergement & infrastructure", type: "debit", montant: 95000, categorie: "Frais", date: "2026-07-12" },
  { id: "acc-9", libelle: "Ventes en ligne — semaine 28", type: "credit", montant: 1980000, categorie: "Ventes", date: "2026-07-13" },
  { id: "acc-10", libelle: "Reversement boutique Marché Frais CI", type: "debit", montant: 93600, categorie: "Reversement", date: "2026-07-14" },
];

export const PAYOUTS: Payout[] = SHOPS.map((s, i) => ({
  id: `payout-${i + 1}`,
  boutiqueId: s.id,
  boutiqueNom: s.nom,
  montant: Math.round(s.chiffreAffaires * ((100 - s.commissionPct) / 100) * 0.35),
  periode: "Juillet 2026",
  statut: i % 3 === 0 ? "en_attente" : "verse",
  dateVersement: i % 3 === 0 ? undefined : "2026-07-15",
}));

export const POS_SALES: POSSale[] = Array.from({ length: 10 }).map((_, i) => {
  const store = STORES[i % STORES.length];
  const employee = EMPLOYEES.find((e) => e.magasinId === store.id && e.role === "caissier") ?? EMPLOYEES[i % EMPLOYEES.length];
  const p = PRODUCTS[(i + 3) % PRODUCTS.length];
  const qte = 1 + (i % 3);
  return {
    id: `pos-${i + 1}`,
    numero: `POS-${2600 + i}`,
    magasinId: store.id,
    magasinNom: store.nom,
    caissierNom: `${employee.prenom} ${employee.nom}`,
    articles: [{ produitId: p.id, produitNom: p.nom, imageSeed: p.imageSeed, prixUnitaire: p.prix, quantite: qte }],
    total: p.prix * qte,
    moyenPaiement: i % 2 === 0 ? "especes" : PAY_METHODS[i % PAY_METHODS.length],
    date: `2026-07-${String(10 + (i % 10)).padStart(2, "0")}T${String(9 + i).padStart(2, "0")}:15:00`,
  };
});

export const PROMOTIONS: Promotion[] = [
  { id: "promo-1", nom: "Soldes Wax d'été", type: "pourcentage", valeur: 20, cible: "categorie", cibleLabel: "Mode & Vêtements", dateDebut: "2026-07-01", dateFin: "2026-07-31", statut: "active" },
  { id: "promo-2", nom: "Tech Days", type: "pourcentage", valeur: 15, cible: "categorie", cibleLabel: "Électronique", dateDebut: "2026-07-10", dateFin: "2026-07-25", statut: "active" },
  { id: "promo-3", nom: "Beauté naturelle -1000F", type: "montant", valeur: 1000, cible: "categorie", cibleLabel: "Beauté & Bien-être", dateDebut: "2026-08-01", dateFin: "2026-08-15", statut: "planifiee" },
  { id: "promo-4", nom: "Rentrée bébé", type: "pourcentage", valeur: 10, cible: "categorie", cibleLabel: "Enfants & Bébés", dateDebut: "2026-08-10", dateFin: "2026-09-05", statut: "planifiee" },
  { id: "promo-5", nom: "French Days Sport", type: "pourcentage", valeur: 25, cible: "categorie", cibleLabel: "Sport & Loisirs", dateDebut: "2026-05-01", dateFin: "2026-05-15", statut: "expiree" },
  { id: "promo-6", nom: "Ventes flash Téléphones", type: "montant", valeur: 5000, cible: "produits", cibleLabel: "3 produits sélectionnés", dateDebut: "2026-07-18", dateFin: "2026-07-23", statut: "active" },
];

export const REVIEWS: Review[] = PRODUCTS.slice(0, 14).map((p, i) => ({
  id: `rev-${i + 1}`,
  produitId: p.id,
  produitNom: p.nom,
  clientNom: `${CLIENT_USERS[i % CLIENT_USERS.length].prenom} ${CLIENT_USERS[i % CLIENT_USERS.length].nom}`,
  note: 3 + (i % 3),
  commentaire: [
    "Très bonne qualité, conforme à la description, livraison rapide.",
    "Produit correct mais la couleur diffère légèrement des photos.",
    "Excellent rapport qualité prix, je recommande cette boutique.",
    "Livraison un peu longue mais le produit est top.",
  ][i % 4],
  date: `2026-07-${String(2 + (i % 15)).padStart(2, "0")}`,
  statut: i % 5 === 0 ? "en_attente" : i % 7 === 0 ? "rejete" : "approuve",
}));

export const NOTIFICATIONS: AppNotification[] = [
  { id: "notif-1", type: "commande", titre: "Commande expédiée", message: "Votre commande CDM-2026-1002 a été expédiée.", date: "2026-07-19T10:12:00", lue: false },
  { id: "notif-2", type: "promotion", titre: "Soldes Wax d'été", message: "-20% sur toute la mode jusqu'au 31 juillet.", date: "2026-07-18T08:00:00", lue: false },
  { id: "notif-3", type: "commande", titre: "Commande livrée", message: "Votre commande CDM-2026-1005 a été livrée avec succès.", date: "2026-07-17T16:40:00", lue: true },
  { id: "notif-4", type: "litige", titre: "Réponse à votre litige", message: "Le support a répondu à votre litige #L-204.", date: "2026-07-16T09:30:00", lue: true },
  { id: "notif-5", type: "systeme", titre: "Bienvenue sur CIDevMarket", message: "Votre compte a été créé avec succès.", date: "2026-07-01T09:00:00", lue: true },
  { id: "notif-6", type: "promotion", titre: "Ventes flash Téléphones", message: "-5000F sur une sélection de smartphones.", date: "2026-07-19T07:00:00", lue: false },
];

export const RETURNS: ReturnRequest[] = [
  {
    id: "ret-1",
    commandeId: "order-3",
    commandeNumero: "CDM-2026-1002",
    clientNom: "Beyra Stanislas",
    motif: "Produit endommagé",
    description: "L'emballage était abîmé et l'article présente une rayure.",
    statut: "en_cours",
    date: "2026-07-15",
    messages: [
      { auteur: "Client", texte: "L'article est arrivé avec une rayure visible.", date: "2026-07-15T10:00:00" },
      { auteur: "Support", texte: "Merci, pouvez-vous nous envoyer une photo ?", date: "2026-07-15T14:20:00" },
    ],
  },
  {
    id: "ret-2",
    commandeId: "order-6",
    commandeNumero: "CDM-2026-1005",
    clientNom: "Sarah Kragbé",
    motif: "Taille incorrecte",
    description: "La taille reçue ne correspond pas à celle commandée.",
    statut: "echange",
    date: "2026-07-12",
    messages: [
      { auteur: "Client", texte: "J'ai reçu une taille M au lieu de L.", date: "2026-07-12T09:00:00" },
      { auteur: "Support", texte: "Un échange a été programmé, merci de votre patience.", date: "2026-07-13T11:00:00" },
    ],
  },
  {
    id: "ret-3",
    commandeId: "order-9",
    commandeNumero: "CDM-2026-1008",
    clientNom: "Didier Assamoi",
    motif: "Changement d'avis",
    description: "Je souhaite finalement retourner ce produit.",
    statut: "rembourse",
    date: "2026-07-05",
    messages: [{ auteur: "Support", texte: "Remboursement effectué sur votre moyen de paiement.", date: "2026-07-07T15:00:00" }],
  },
  {
    id: "ret-4",
    commandeId: "order-12",
    commandeNumero: "CDM-2026-1011",
    clientNom: "Grace Amoin",
    motif: "Produit non conforme",
    description: "L'article reçu ne correspond pas à la description.",
    statut: "refuse",
    date: "2026-07-02",
    messages: [{ auteur: "Support", texte: "Après vérification, le produit correspond bien à l'annonce.", date: "2026-07-04T10:00:00" }],
  },
];

export const DISPUTES: Dispute[] = [
  {
    id: "disp-1",
    commandeId: "order-4",
    commandeNumero: "CDM-2026-1003",
    clientNom: "Beyra Stanislas",
    boutiqueNom: "TechCI Store",
    gravite: "haute",
    statut: "ouvert",
    sujet: "Article jamais reçu",
    date: "2026-07-14",
    messages: [{ auteur: "Client", texte: "Ma commande est marquée livrée mais je n'ai rien reçu.", date: "2026-07-14T12:00:00" }],
  },
  {
    id: "disp-2",
    commandeId: "order-8",
    commandeNumero: "CDM-2026-1007",
    clientNom: "Sarah Kragbé",
    boutiqueNom: "Ivoire Mode",
    gravite: "moyenne",
    statut: "en_cours",
    sujet: "Retard de livraison important",
    date: "2026-07-10",
    messages: [
      { auteur: "Client", texte: "Cela fait 10 jours, toujours pas reçu.", date: "2026-07-10T08:30:00" },
      { auteur: "Admin", texte: "Nous relançons le transporteur immédiatement.", date: "2026-07-10T09:00:00" },
    ],
  },
  {
    id: "disp-3",
    commandeId: "order-11",
    commandeNumero: "CDM-2026-1010",
    clientNom: "Didier Assamoi",
    boutiqueNom: "Kaba Déco",
    gravite: "faible",
    statut: "resolu",
    sujet: "Question sur la facture",
    date: "2026-07-06",
    messages: [{ auteur: "Admin", texte: "Facture corrigée et renvoyée par email.", date: "2026-07-06T14:00:00" }],
  },
  {
    id: "disp-4",
    commandeId: "order-15",
    commandeNumero: "CDM-2026-1014",
    clientNom: "Grace Amoin",
    boutiqueNom: "Marché Frais CI",
    gravite: "moyenne",
    statut: "clos",
    sujet: "Produit périmé reçu",
    date: "2026-06-28",
    messages: [{ auteur: "Admin", texte: "Remboursement intégral effectué, dossier clos.", date: "2026-06-29T10:00:00" }],
  },
];

export const STOCK_ENTRIES: StockEntry[] = PRODUCTS.slice(0, 20).flatMap((p, i) => {
  const stores = STORES.filter((s) => s.boutiqueId === p.boutiqueId);
  const targets = stores.length ? stores : [STORES[i % STORES.length]];
  return targets.map((s, j) => ({
    produitId: p.id,
    produitNom: p.nom,
    magasinId: s.id,
    magasinNom: s.nom,
    quantite: Math.max(0, Math.round(p.stockTotal / targets.length) - j * 2),
    seuilAlerte: 10,
  }));
});
