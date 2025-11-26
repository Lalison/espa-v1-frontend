import { Trophy, Music, Users, Calendar, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function SportsCulturesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white py-16">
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
            <Trophy className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Sports & Cultures</h1>
          </div>
          <p className="text-xl text-white/90">Clubs, associations et activités</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Vie étudiante</h2>
            <p className="text-muted-foreground leading-relaxed">
              L'ESPA encourage le développement personnel à travers une vie étudiante riche et diversifiée. Nos clubs et
              associations offrent des opportunités de développer des compétences, de créer des liens et de se détendre.
            </p>
          </section>

          {/* Sports */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="w-8 h-8 text-orange-600" />
              <h2 className="text-3xl font-bold">Activités Sportives</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Football</h4>
                <p className="text-sm text-muted-foreground mb-3">Championnat inter-universités</p>
                <p className="text-xs text-muted-foreground">Entraînements: Mercredi et Samedi</p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Basketball</h4>
                <p className="text-sm text-muted-foreground mb-3">Équipes masculine et féminine</p>
                <p className="text-xs text-muted-foreground">Entraînements: Mardi et Jeudi</p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Athlétisme</h4>
                <p className="text-sm text-muted-foreground mb-3">Course, saut, lancer</p>
                <p className="text-xs text-muted-foreground">Entraînements: Lundi et Vendredi</p>
              </div>
            </div>
          </section>

          {/* Culture */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Music className="w-8 h-8 text-purple-600" />
              <h2 className="text-3xl font-bold">Activités Culturelles</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Musique</h4>
                <p className="text-sm text-muted-foreground">Chorale, groupe instrumental</p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Théâtre</h4>
                <p className="text-sm text-muted-foreground">Troupe de théâtre, spectacles</p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Danse</h4>
                <p className="text-sm text-muted-foreground">Danses traditionnelles et modernes</p>
              </div>
            </div>
          </section>

          {/* Clubs */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-bold">Clubs & Associations</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Club Robotique</h4>
                <p className="text-sm text-muted-foreground">Conception et programmation de robots</p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Club Environnement</h4>
                <p className="text-sm text-muted-foreground">Actions écologiques et sensibilisation</p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Club Débat</h4>
                <p className="text-sm text-muted-foreground">Débats et compétitions oratoires</p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Association Étudiante</h4>
                <p className="text-sm text-muted-foreground">Représentation et organisation d'événements</p>
              </div>
            </div>
          </section>

          {/* Événements */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-8 h-8 text-green-600" />
              <h2 className="text-3xl font-bold">Événements annuels</h2>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Journée Sportive ESPA (Octobre)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Festival Culturel (Mars)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Gala de fin d'année (Juin)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Compétitions inter-départements</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
