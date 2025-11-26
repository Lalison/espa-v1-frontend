import { Map, MapPin, Building, Coffee, BookOpen, Utensils, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PlanCampusPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/universite"
            className="inline-flex items-center gap-2 mb-6 text-white/90 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Retour au menu</span>
          </Link>
          {/* </CHANGE> */}
          <div className="flex items-center gap-4 mb-4">
            <Map className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Plan du Campus</h1>
          </div>
          <p className="text-xl text-white/90">Carte interactive du campus, bâtiments et accès</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Bienvenue sur le campus ESPA</h2>
            <p className="text-muted-foreground leading-relaxed">
              Le campus de l'ESPA s'étend sur 10 hectares et comprend des infrastructures modernes dédiées à
              l'enseignement, la recherche et la vie étudiante. Découvrez tous nos bâtiments et installations.
            </p>
          </section>

          {/* Carte interactive placeholder */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Carte du Campus</h2>
            <div className="aspect-video bg-gradient-to-br from-teal-100 to-blue-100 rounded-lg flex items-center justify-center border-2 border-dashed border-teal-300">
              <div className="text-center">
                <Map className="w-16 h-16 mx-auto mb-4 text-teal-600" />
                <p className="text-lg font-medium text-muted-foreground">Carte interactive du campus</p>
                <p className="text-sm text-muted-foreground mt-2">Vue aérienne des installations ESPA</p>
              </div>
            </div>
          </section>

          {/* Bâtiments principaux */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Building className="w-8 h-8 text-teal-600" />
              <h2 className="text-3xl font-bold">Bâtiments principaux</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Bâtiment A - Administration</h4>
                    <p className="text-sm text-muted-foreground mb-2">Direction, services administratifs, scolarité</p>
                    <p className="text-xs text-muted-foreground">Entrée principale</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Bâtiment B - Génie Civil</h4>
                    <p className="text-sm text-muted-foreground mb-2">Salles de cours, laboratoires de matériaux</p>
                    <p className="text-xs text-muted-foreground">Zone Nord</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Bâtiment C - Génie Électrique</h4>
                    <p className="text-sm text-muted-foreground mb-2">Amphithéâtres, laboratoires d'électronique</p>
                    <p className="text-xs text-muted-foreground">Zone Est</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Bâtiment D - Informatique</h4>
                    <p className="text-sm text-muted-foreground mb-2">Salles informatiques, laboratoires de réseaux</p>
                    <p className="text-xs text-muted-foreground">Zone Ouest</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Bâtiment E - Génie Mécanique</h4>
                    <p className="text-sm text-muted-foreground mb-2">Ateliers, laboratoires de fabrication</p>
                    <p className="text-xs text-muted-foreground">Zone Sud</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Bibliothèque Centrale</h4>
                    <p className="text-sm text-muted-foreground mb-2">Ressources documentaires, salles d'étude</p>
                    <p className="text-xs text-muted-foreground">Centre campus</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Installations */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Installations et services</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 border border-border rounded-lg">
                <Utensils className="w-10 h-10 mx-auto mb-3 text-orange-600" />
                <h4 className="font-bold mb-2">Restaurants & Cafétérias</h4>
                <p className="text-sm text-muted-foreground">3 points de restauration sur le campus</p>
              </div>

              <div className="text-center p-6 border border-border rounded-lg">
                <Coffee className="w-10 h-10 mx-auto mb-3 text-brown-600" />
                <h4 className="font-bold mb-2">Cafés & Snacks</h4>
                <p className="text-sm text-muted-foreground">Espaces de détente et cafés</p>
              </div>

              <div className="text-center p-6 border border-border rounded-lg">
                <BookOpen className="w-10 h-10 mx-auto mb-3 text-blue-600" />
                <h4 className="font-bold mb-2">Espaces d'étude</h4>
                <p className="text-sm text-muted-foreground">Salles de travail en groupe</p>
              </div>
            </div>
          </section>

          {/* Accès */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Accès au campus</h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold mb-2">Transports en commun</h4>
                <p className="text-muted-foreground">Lignes de bus: 12, 24, 35 - Arrêt "ESPA"</p>
              </div>

              <div>
                <h4 className="font-bold mb-2">Parking</h4>
                <p className="text-muted-foreground">
                  Parking gratuit pour étudiants et personnel (300 places) - Entrée Nord
                </p>
              </div>

              <div>
                <h4 className="font-bold mb-2">Vélo</h4>
                <p className="text-muted-foreground">Stationnements vélos sécurisés près de chaque bâtiment</p>
              </div>

              <div>
                <h4 className="font-bold mb-2">Adresse</h4>
                <p className="text-muted-foreground">Route d'Ambohipo, Antananarivo 101, Madagascar</p>
              </div>
            </div>
          </section>

          {/* Horaires */}
          <section className="bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6">Horaires d'ouverture du campus</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-lg mb-2">Jours ouvrables</h4>
                <p>Lundi - Vendredi: 6h30 - 22h00</p>
                <p>Samedi: 7h00 - 19h00</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Dimanche et jours fériés</h4>
                <p>Bibliothèque uniquement: 9h00 - 17h00</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
