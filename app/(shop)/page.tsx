import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Truck, Smartphone, RotateCcw } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { CATEGORIES, PRODUCTS } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Accueil",
};

export default function HomePage() {
  const populaires = PRODUCTS.filter((p) => p.populaire).slice(0, 8);
  const featuredCategories = CATEGORIES.filter((c) => c.statut === "actif").slice(0, 4);

  return (
    <>
      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div className="flex flex-col gap-6 reveal">
            <span className="w-fit rounded-[4px] bg-chip px-3 py-1 text-xs font-medium text-muted">
              La marketplace 100% ivoirienne
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-fg md:text-5xl">
              Achetez local, payez en Mobile Money, recevez partout en Côte d&apos;Ivoire.
            </h1>
            <p className="max-w-md text-base text-muted">
              CIDevMarket réunit des centaines de boutiques ivoiriennes vérifiées : mode, électronique, maison,
              beauté et alimentation, livrés jusqu&apos;à votre porte.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/boutique">
                <Button size="lg">
                  Découvrir la boutique
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/promotions">
                <Button size="lg" variant="outline">
                  Voir les promotions
                </Button>
              </Link>
            </div>
          </div>
          <PlaceholderImage seed="hero-marketplace" className="aspect-[4/3] w-full" />
        </Container>
      </section>

      <section className="border-b border-line py-14">
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow="Catégories" title="Achetez par catégorie" description="Explorez les rayons les plus populaires du moment." />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categorie/${cat.slug}`}
                className="group flex flex-col gap-3 reveal"
              >
                <PlaceholderImage seed={cat.imageSeed} className="aspect-square w-full transition-opacity group-hover:opacity-85" />
                <div>
                  <p className="text-sm font-medium text-fg">{cat.nom}</p>
                  <p className="text-xs text-muted">{cat.nbProduits} produits</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line py-14">
        <Container className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Sélection"
            title="Produits populaires"
            description="Les articles les plus commandés cette semaine."
            action={
              <Link href="/boutique">
                <Button variant="link">
                  Tout voir <ArrowRight className="size-3.5" />
                </Button>
              </Link>
            }
          />
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {populaires.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-chip py-12">
        <Container className="grid gap-8 sm:grid-cols-3">
          {[
            { icon: Truck, title: "Livraison rapide", description: "Partout à Abidjan et dans les grandes villes de Côte d'Ivoire." },
            { icon: Smartphone, title: "Mobile Money", description: "Orange Money, MTN MoMo, Wave et carte bancaire acceptés." },
            { icon: RotateCcw, title: "Retours faciles", description: "14 jours pour changer d'avis, remboursement rapide." },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4 reveal">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[4px] bg-bg border border-line">
                <item.icon className="size-5 text-fg" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm font-semibold text-fg">{item.title}</p>
                <p className="text-sm text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="flex flex-col items-center gap-4 rounded-[4px] bg-fg px-6 py-14 text-center text-bg reveal">
            <span className="rounded-[4px] bg-bg/10 px-3 py-1 text-xs font-medium">Offre du moment</span>
            <h2 className="max-w-lg text-2xl font-semibold md:text-3xl">-20% sur toute la mode wax jusqu&apos;au 31 juillet</h2>
            <p className="max-w-md text-sm text-bg/70">Profitez des soldes d&apos;été sur une sélection de boubous, robes et ensembles pagne.</p>
            <Link href="/promotions">
              <Button size="lg" className="!bg-bg !text-fg">
                Voir les offres
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
