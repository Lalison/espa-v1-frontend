import { Home, MapPin, DollarSign, FileCheck, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function LogementPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16">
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
            <Home className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Logement</h1>
          </div>
          <p className="text-xl text-white/90">Résidences universitaires, procédures et coûts</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Résidences universitaires</h2>
            <p className="text-muted-foreground leading-relaxed">
              L'ESPA propose des résidences universitaires modernes et sécurisées pour faciliter la vie étudiante et
              favoriser la réussite académique. Nos résidences offrent un cadre de vie agréable à proximité du campus.
            </p>
          </section>

          {/* Types de logement */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Types de logement</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-bold text-lg mb-3">Chambre Simple</h4>
                <p className="text-sm text-muted-foreground mb-4">Chambre individuelle avec équipements de base</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Lit, bureau, armoire</li>
                  <li>• Salle de bain partagée</li>
                  <li>• WiFi inclus</li>
                </ul>
                <p className="text-2xl font-bold text-red-600 mt-4">40,000 Ar/mois</p>
              </div>

              <div className="p-6 border-2 border-red-600 rounded-lg hover:shadow-md transition-shadow bg-red-50/50">
                <div className="inline-block bg-red-600 text-white text-xs px-2 py-1 rounded mb-2">Populaire</div>
                <h4 className="font-bold text-lg mb-3">Chambre Partagée</h4>
                <p className="text-sm text-muted-foreground mb-4">Chambre pour 2 personnes, conviviale</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 2 lits, 2 bureaux</li>
                  <li>• Salle de bain partagée</li>
                  <li>• WiFi inclus</li>
                </ul>
                <p className="text-2xl font-bold text-red-600 mt-4">25,000 Ar/mois</p>
              </div>

              <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-bold text-lg mb-3">Studio</h4>
                <p className="text-sm text-muted-foreground mb-4">Logement indépendant avec kitchenette</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Espace privé complet</li>
                  <li>• Salle de bain privée</li>
                  <li>• Kitchenette équipée</li>
                </ul>
                <p className="text-2xl font-bold text-red-600 mt-4">75,000 Ar/mois</p>
              </div>
            </div>
          </section>

          {/* Équipements */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Équipements et services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-3">Dans les chambres</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-red-600">✓</span>
                    <span>Connexion WiFi haut débit</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-600">✓</span>
                    <span>Mobilier complet</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-600">✓</span>
                    <span>Chauffage/Climatisation</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-600">✓</span>
                    <span>Rangements</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-3">Services communs</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-red-600">✓</span>
                    <span>Laverie automatique</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-600">✓</span>
                    <span>Salle d'étude 24/7</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-600">✓</span>
                    <span>Salle de sport</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-600">✓</span>
                    <span>Sécurité 24/7</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Localisation */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-bold">Localisation</h2>
            </div>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <span className="font-bold text-foreground">Résidence Principale:</span> 5 minutes à pied du campus
              </p>
              <p>
                <span className="font-bold text-foreground">Résidence Annexe:</span> 10 minutes à pied du campus
              </p>
              <p className="text-sm">Accès facile aux transports en commun, commerces et restaurants</p>
            </div>
          </section>

          {/* Procédure */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <FileCheck className="w-8 h-8 text-green-600" />
              <h2 className="text-3xl font-bold">Procédure de demande</h2>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-bold mb-1">Inscription en ligne</h4>
                  <p className="text-sm text-muted-foreground">Remplir le formulaire de demande sur le portail</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-bold mb-1">Documents requis</h4>
                  <p className="text-sm text-muted-foreground">Carte d'étudiant, pièce d'identité, justificatif</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-bold mb-1">Paiement du dépôt</h4>
                  <p className="text-sm text-muted-foreground">Caution d'un mois à verser</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h4 className="font-bold mb-1">Confirmation</h4>
                  <p className="text-sm text-muted-foreground">Réception de la confirmation et date d'emménagement</p>
                </div>
              </div>
            </div>
          </section>

          {/* Coûts additionnels */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <DollarSign className="w-8 h-8 text-yellow-600" />
              <h2 className="text-3xl font-bold">Coûts additionnels</h2>
            </div>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <span className="font-bold text-foreground">Caution:</span> Équivalent à 1 mois de loyer (remboursable)
              </p>
              <p>
                <span className="font-bold text-foreground">Frais de dossier:</span> 10,000 Ar (une fois)
              </p>
              <p>
                <span className="font-bold text-foreground">Électricité:</span> Selon consommation
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
