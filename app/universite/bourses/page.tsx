import { DollarSign, CheckCircle, FileText, Calendar, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function BoursesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 text-white py-16">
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
            <DollarSign className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Bourses d'études</h1>
          </div>
          <p className="text-xl text-white/90">Aides financières, critères et procédures</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Aides financières</h2>
            <p className="text-muted-foreground leading-relaxed">
              L'ESPA s'engage à rendre l'éducation accessible à tous les étudiants méritants, quel que soit leur
              situation financière. Plusieurs types de bourses sont disponibles pour soutenir votre parcours académique.
            </p>
          </section>

          {/* Types de bourses */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Types de bourses</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 border-l-4 border-yellow-600 bg-muted/50 rounded-r-lg">
                <h4 className="font-bold text-lg mb-3">Bourse d'Excellence</h4>
                <p className="text-sm text-muted-foreground mb-2">Basée sur le mérite académique</p>
                <p className="text-2xl font-bold text-yellow-600">100%</p>
                <p className="text-xs text-muted-foreground">Couverture totale des frais de scolarité</p>
              </div>

              <div className="p-6 border-l-4 border-blue-600 bg-muted/50 rounded-r-lg">
                <h4 className="font-bold text-lg mb-3">Bourse au Mérite</h4>
                <p className="text-sm text-muted-foreground mb-2">Bons résultats académiques</p>
                <p className="text-2xl font-bold text-blue-600">50%</p>
                <p className="text-xs text-muted-foreground">Réduction de 50% des frais</p>
              </div>

              <div className="p-6 border-l-4 border-green-600 bg-muted/50 rounded-r-lg">
                <h4 className="font-bold text-lg mb-3">Bourse Sociale</h4>
                <p className="text-sm text-muted-foreground mb-2">Basée sur les besoins financiers</p>
                <p className="text-2xl font-bold text-green-600">30-70%</p>
                <p className="text-xs text-muted-foreground">Selon la situation familiale</p>
              </div>

              <div className="p-6 border-l-4 border-purple-600 bg-muted/50 rounded-r-lg">
                <h4 className="font-bold text-lg mb-3">Bourse Sportive</h4>
                <p className="text-sm text-muted-foreground mb-2">Pour athlètes de haut niveau</p>
                <p className="text-2xl font-bold text-purple-600">25-50%</p>
                <p className="text-xs text-muted-foreground">Selon le niveau sportif</p>
              </div>
            </div>
          </section>

          {/* Critères */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <h2 className="text-3xl font-bold">Critères d'éligibilité</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold mb-2">Bourse d'Excellence</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-yellow-600">✓</span>
                    <span>Moyenne générale ≥ 16/20 au baccalauréat</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-yellow-600">✓</span>
                    <span>Maintien d'une moyenne ≥ 14/20 chaque année</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">Bourse au Mérite</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>Moyenne générale ≥ 14/20 au baccalauréat</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>Maintien d'une moyenne ≥ 12/20 chaque année</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">Bourse Sociale</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Justificatif de revenus familiaux</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Dossier social complet</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Procédure */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-bold">Procédure de demande</h2>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-600 text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-bold mb-1">Remplir le formulaire</h4>
                  <p className="text-sm text-muted-foreground">Télécharger et compléter le formulaire de demande</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-600 text-white flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-bold mb-1">Constituer le dossier</h4>
                  <p className="text-sm text-muted-foreground">Rassembler tous les documents justificatifs requis</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-600 text-white flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-bold mb-1">Soumettre la demande</h4>
                  <p className="text-sm text-muted-foreground">Déposer le dossier au service de la scolarité</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-600 text-white flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h4 className="font-bold mb-1">Attendre la décision</h4>
                  <p className="text-sm text-muted-foreground">Réponse sous 2-3 semaines</p>
                </div>
              </div>
            </div>
          </section>

          {/* Calendrier */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-8 h-8 text-purple-600" />
              <h2 className="text-3xl font-bold">Calendrier des demandes</h2>
            </div>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <span className="font-bold text-foreground">Nouveaux étudiants:</span> Juin - Août
              </p>
              <p>
                <span className="font-bold text-foreground">Étudiants actuels:</span> Mai - Juin (pour l'année suivante)
              </p>
              <p>
                <span className="font-bold text-foreground">Résultats:</span> Fin Août
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
