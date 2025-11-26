import { Building2, Users, User, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function OrganigrammePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-16">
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
            <Building2 className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Organigramme</h1>
          </div>
          <p className="text-xl text-white/90">Structure administrative et académique de l'ESPA</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {/* Direction Générale */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl p-8 text-center">
            <User className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Direction Générale</h3>
            <p className="text-white/90">Directeur Général de l'ESPA</p>
          </div>

          {/* Niveau 2 */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border shadow-sm text-center">
              <Users className="w-10 h-10 mx-auto mb-3 text-blue-600" />
              <h4 className="text-xl font-bold mb-2">Direction Académique</h4>
              <p className="text-sm text-muted-foreground">Gestion des programmes et enseignements</p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-sm text-center">
              <Users className="w-10 h-10 mx-auto mb-3 text-green-600" />
              <h4 className="text-xl font-bold mb-2">Direction Administrative</h4>
              <p className="text-sm text-muted-foreground">Gestion administrative et financière</p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-sm text-center">
              <Users className="w-10 h-10 mx-auto mb-3 text-orange-600" />
              <h4 className="text-xl font-bold mb-2">Direction de la Recherche</h4>
              <p className="text-sm text-muted-foreground">Coordination des activités de recherche</p>
            </div>
          </div>

          {/* Départements */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Départements Académiques</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Génie Civil</h5>
                <p className="text-sm text-muted-foreground">Construction et infrastructures</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Génie Électrique</h5>
                <p className="text-sm text-muted-foreground">Électrotechnique et automatisme</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Génie Informatique</h5>
                <p className="text-sm text-muted-foreground">Développement logiciel et réseaux</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Génie Mécanique</h5>
                <p className="text-sm text-muted-foreground">Conception et production</p>
              </div>
            </div>
          </section>

          {/* Services */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Services</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Scolarité</h5>
                <p className="text-sm text-muted-foreground">Gestion des inscriptions</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Bibliothèque</h5>
                <p className="text-sm text-muted-foreground">Ressources documentaires</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Informatique</h5>
                <p className="text-sm text-muted-foreground">Support technique</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
