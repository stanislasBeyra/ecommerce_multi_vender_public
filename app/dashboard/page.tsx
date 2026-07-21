import type { Metadata } from "next";
import Link from "next/link";
import { Wallet, ShoppingCart, Users, Package, ArrowRight } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { BarChart } from "@/components/ui/BarChart";
import { DonutChart } from "@/components/ui/DonutChart";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Table, TableHead, TableBody, TableRow, TableHeadCell, TableCell } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";
import { formatFCFA, formatDate } from "@/lib/utils";
import { ORDERS, CATEGORIES, PRODUCTS, USERS } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Tableau de bord",
};

const SALES_7J = [
  { label: "Lun", value: 820000 },
  { label: "Mar", value: 640000 },
  { label: "Mer", value: 910000 },
  { label: "Jeu", value: 730000 },
  { label: "Ven", value: 1120000 },
  { label: "Sam", value: 1380000 },
  { label: "Dim", value: 960000 },
];

export default function DashboardPage() {
  const totalCA = ORDERS.reduce((sum, o) => sum + o.total, 0);
  const activeProducts = PRODUCTS.filter((p) => p.enLigne).length;
  const clientsCount = USERS.filter((u) => u.role === "client").length;
  const categoryData = CATEGORIES.map((c) => ({ label: c.nom, value: c.nbProduits }));
  const recentOrders = [...ORDERS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-fg">Tableau de bord</h1>
        <p className="text-sm text-muted">Vue d&apos;ensemble de l&apos;activité CIDevMarket.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Chiffre d'affaires" value={formatFCFA(totalCA)} icon={Wallet} trend={{ value: "+12,4% ce mois", positive: true }} />
        <StatCard label="Commandes" value={String(ORDERS.length)} icon={ShoppingCart} trend={{ value: "+6,1% ce mois", positive: true }} />
        <StatCard label="Clients" value={String(clientsCount)} icon={Users} trend={{ value: "+3 nouveaux", positive: true }} />
        <StatCard label="Produits actifs" value={String(activeProducts)} icon={Package} trend={{ value: "-2 hors ligne", positive: false }} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <p className="text-sm font-semibold text-fg">Ventes des 7 derniers jours</p>
              <p className="text-xs text-muted">Chiffre d&apos;affaires quotidien, toutes boutiques confondues.</p>
            </div>
          </CardHeader>
          <CardBody>
            <BarChart data={SALES_7J} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <p className="text-sm font-semibold text-fg">Répartition par catégorie</p>
              <p className="text-xs text-muted">Nombre de produits par rayon.</p>
            </div>
          </CardHeader>
          <CardBody>
            <DonutChart data={categoryData} />
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div>
            <p className="text-sm font-semibold text-fg">Dernières commandes</p>
            <p className="text-xs text-muted">Les 6 commandes les plus récentes.</p>
          </div>
          <Link href="/dashboard/commandes">
            <Button variant="outline" size="sm">
              Voir toutes <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        </CardHeader>
        <CardBody className="p-0">
          <Table className="border-0">
            <TableHead>
              <TableRow>
                <TableHeadCell>Commande</TableHeadCell>
                <TableHeadCell>Client</TableHeadCell>
                <TableHeadCell>Boutique</TableHeadCell>
                <TableHeadCell>Date</TableHeadCell>
                <TableHeadCell>Montant</TableHeadCell>
                <TableHeadCell>Statut</TableHeadCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.numero}</TableCell>
                  <TableCell>{order.clientNom}</TableCell>
                  <TableCell>{order.boutiqueNom}</TableCell>
                  <TableCell>{formatDate(order.date)}</TableCell>
                  <TableCell>{formatFCFA(order.total)}</TableCell>
                  <TableCell>
                    <StatusBadge status={order.statut} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>
    </div>
  );
}
