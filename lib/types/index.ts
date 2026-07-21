export type Role = "client" | "vendeur" | "gerant" | "caissier" | "admin";

export type UserStatus = "actif" | "suspendu" | "en_attente";

export interface Address {
  id: string;
  label: string;
  ville: string;
  commune: string;
  rue: string;
  indications?: string;
  parDefaut?: boolean;
}

export interface User {
  id: string;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  role: Role;
  statut: UserStatus;
  avatarSeed?: string;
  dateInscription: string;
  adresses?: Address[];
}

export type ShopStatus = "actif" | "en_attente" | "suspendu";

export interface Shop {
  id: string;
  nom: string;
  slug: string;
  proprietaireId: string;
  proprietaireNom: string;
  description: string;
  logoSeed: string;
  statut: ShopStatus;
  commissionPct: number;
  chiffreAffaires: number;
  nbMagasins: number;
  dateCreation: string;
  ville: string;
}

export interface Store {
  id: string;
  nom: string;
  boutiqueId: string;
  boutiqueNom: string;
  ville: string;
  adresse: string;
  horaires: string;
  statut: "ouvert" | "ferme";
  nbEmployes: number;
}

export interface Employee {
  id: string;
  prenom: string;
  nom: string;
  role: Extract<Role, "gerant" | "vendeur" | "caissier">;
  magasinId: string;
  magasinNom: string;
  statut: UserStatus;
  telephone: string;
  permissions: string[];
  dateEmbauche: string;
}

export interface Category {
  id: string;
  nom: string;
  slug: string;
  description: string;
  imageSeed: string;
  statut: "actif" | "inactif";
  nbProduits: number;
}

export interface Subcategory {
  id: string;
  nom: string;
  slug: string;
  categorieId: string;
  categorieNom: string;
  statut: "actif" | "inactif";
  nbProduits: number;
}

export interface ProductVariant {
  id: string;
  nom: string;
  prix: number;
  stock: number;
}

export interface Product {
  id: string;
  nom: string;
  slug: string;
  categorieId: string;
  sousCategorieId?: string;
  boutiqueId: string;
  boutiqueNom: string;
  prix: number;
  prixBarre?: number;
  description: string;
  imageSeed: string;
  galerie: string[];
  note: number;
  nbAvis: number;
  stockTotal: number;
  enLigne: boolean;
  populaire?: boolean;
  nouveau?: boolean;
  variantes?: ProductVariant[];
  dateAjout: string;
}

export interface StockEntry {
  produitId: string;
  produitNom: string;
  magasinId: string;
  magasinNom: string;
  quantite: number;
  seuilAlerte: number;
}

export type OrderStatus =
  | "en_attente"
  | "confirmee"
  | "preparee"
  | "expediee"
  | "livree"
  | "annulee";

export interface OrderItem {
  produitId: string;
  produitNom: string;
  imageSeed: string;
  prixUnitaire: number;
  quantite: number;
}

export interface OrderEvent {
  statut: OrderStatus;
  date: string;
  note?: string;
}

export interface Order {
  id: string;
  numero: string;
  clientId: string;
  clientNom: string;
  boutiqueId: string;
  boutiqueNom: string;
  articles: OrderItem[];
  sousTotal: number;
  livraison: number;
  total: number;
  statut: OrderStatus;
  adresseLivraison: string;
  moyenPaiement: PaymentMethod;
  date: string;
  historique: OrderEvent[];
}

export type PaymentMethod = "orange_money" | "mtn_momo" | "wave" | "carte" | "especes";
export type PaymentStatus = "reussi" | "echoue" | "en_attente" | "rembourse";

export interface Payment {
  id: string;
  commandeId: string;
  commandeNumero: string;
  moyen: PaymentMethod;
  montant: number;
  statut: PaymentStatus;
  date: string;
}

export interface Commission {
  boutiqueId: string;
  boutiqueNom: string;
  tauxPct: number;
  chiffreAffaires: number;
  montantPreleve: number;
  periode: string;
}

export interface AccountingEntry {
  id: string;
  libelle: string;
  type: "debit" | "credit";
  montant: number;
  categorie: string;
  date: string;
}

export interface Payout {
  id: string;
  boutiqueId: string;
  boutiqueNom: string;
  montant: number;
  periode: string;
  statut: "verse" | "en_attente";
  dateVersement?: string;
}

export interface POSSale {
  id: string;
  numero: string;
  magasinId: string;
  magasinNom: string;
  caissierNom: string;
  articles: OrderItem[];
  total: number;
  moyenPaiement: PaymentMethod;
  date: string;
}

export interface Promotion {
  id: string;
  nom: string;
  type: "pourcentage" | "montant";
  valeur: number;
  cible: "produits" | "categorie";
  cibleLabel: string;
  dateDebut: string;
  dateFin: string;
  statut: "planifiee" | "active" | "expiree";
}

export interface Review {
  id: string;
  produitId: string;
  produitNom: string;
  clientNom: string;
  note: number;
  commentaire: string;
  date: string;
  statut: "en_attente" | "approuve" | "rejete";
}

export type NotificationType = "commande" | "promotion" | "litige" | "systeme";

export interface AppNotification {
  id: string;
  type: NotificationType;
  titre: string;
  message: string;
  date: string;
  lue: boolean;
}

export type ReturnStatus = "en_cours" | "rembourse" | "echange" | "refuse";

export interface ReturnRequest {
  id: string;
  commandeId: string;
  commandeNumero: string;
  clientNom: string;
  motif: string;
  description: string;
  statut: ReturnStatus;
  date: string;
  messages: { auteur: string; texte: string; date: string }[];
}

export type DisputeSeverity = "faible" | "moyenne" | "haute";
export type DisputeStatus = "ouvert" | "en_cours" | "resolu" | "clos";

export interface Dispute {
  id: string;
  commandeId: string;
  commandeNumero: string;
  clientNom: string;
  boutiqueNom: string;
  gravite: DisputeSeverity;
  statut: DisputeStatus;
  sujet: string;
  date: string;
  messages: { auteur: string; texte: string; date: string }[];
}

export interface CartItem {
  produitId: string;
  nom: string;
  imageSeed: string;
  prix: number;
  quantite: number;
  boutiqueNom: string;
}

export interface Toast {
  id: string;
  titre: string;
  description?: string;
  variant: "default" | "success" | "error" | "warning";
}
