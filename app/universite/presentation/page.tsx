import { GraduationCap, Target, Eye, History, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PresentationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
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
            <GraduationCap className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Présentation</h1>
          </div>
          <p className="text-xl text-white/90 max-w-3xl">
            École Supérieure Polytechnique d'Antananarivo - Excellence et Innovation
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          {/* Introduction */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6 text-foreground">À propos de l'ESPA</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              L'École Supérieure Polytechnique d'Antananarivo (ESPA) est un établissement d'enseignement supérieur de
              référence à Madagascar, formant les ingénieurs et techniciens de demain.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fondée dans le but de répondre aux besoins croissants en compétences techniques et scientifiques du pays,
              l'ESPA s'engage à offrir une formation de qualité, alliant théorie et pratique.
            </p>
          </section>

          {/* Mission, Vision, Valeurs */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-8 border border-border shadow-sm">
              <Target className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Mission</h3>
              <p className="text-muted-foreground">
                Former des professionnels compétents et responsables, capables de contribuer au développement
                technologique et économique de Madagascar.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border shadow-sm">
              <Eye className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Vision</h3>
              <p className="text-muted-foreground">
                Devenir un centre d'excellence reconnu internationalement pour la formation polytechnique et la
                recherche appliquée.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border shadow-sm">
              <History className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Valeurs</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Excellence académique</li>
                <li>• Innovation</li>
                <li>• Intégrité</li>
                <li>• Engagement social</li>
              </ul>
            </div>
          </div>

          {/* Histoire */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6 text-foreground">Notre Histoire</h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                L'ESPA a été créée pour répondre au besoin urgent de former des ingénieurs qualifiés à Madagascar.
                Depuis sa création, l'école n'a cessé d'évoluer et de s'adapter aux exigences du monde moderne.
              </p>
              <p className="leading-relaxed">
                Au fil des années, l'ESPA a développé des partenariats avec des universités et entreprises
                internationales, enrichissant ainsi son offre académique et offrant à ses étudiants des opportunités
                uniques de stages et d'échanges.
              </p>
              <p className="leading-relaxed">
                Aujourd'hui, l'ESPA compte plusieurs milliers d'alumni qui excellent dans divers domaines de
                l'ingénierie et contribuent activement au développement du pays.
              </p>
            </div>
          </section>

          {/* Chiffres clés */}
          <section>
            <h2 className="text-3xl font-bold mb-8 text-center">Chiffres Clés</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 text-center">
                <div className="text-4xl font-bold mb-2">2000+</div>
                <div className="text-sm">Étudiants</div>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 text-center">
                <div className="text-4xl font-bold mb-2">150+</div>
                <div className="text-sm">Enseignants</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 text-center">
                <div className="text-4xl font-bold mb-2">15</div>
                <div className="text-sm">Filières</div>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-6 text-center">
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-sm">Taux d'emploi</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
