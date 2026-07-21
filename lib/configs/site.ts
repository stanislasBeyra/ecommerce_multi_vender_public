export const SITE = {
  nom: "CIDevMarket",
  baseline: "La marketplace ivoirienne",
  telephone: "+225 07 00 00 00 00",
  email: "contact@cidevmarket.ci",
  adresse: "Cocody, Abidjan, Côte d'Ivoire",
  horaires: "Lun – Sam · 8h00 – 19h00",
};

export const PUBLIC_NAV = [
  { label: "Accueil", href: "/" },
  { label: "Boutique", href: "/boutique" },
  { label: "Promotions", href: "/promotions" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  boutique: [
    { label: "Catalogue", href: "/boutique" },
    { label: "Promotions", href: "/promotions" },
    { label: "Panier", href: "/panier" },
  ],
  aide: [
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Suivi de commande", href: "/client/commandes" },
  ],
  entreprise: [
    { label: "À propos", href: "/a-propos" },
    { label: "Espace client", href: "/client/dashboard" },
    { label: "Connexion", href: "/auth/connexion" },
  ],
};

export const PAIEMENT_METHODES = [
  { id: "orange_money", label: "Orange Money" },
  { id: "mtn_momo", label: "MTN MoMo" },
  { id: "wave", label: "Wave" },
  { id: "carte", label: "CinetPay / Carte bancaire" },
] as const;
