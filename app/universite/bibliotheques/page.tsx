import { BookOpen, Clock, Phone, Mail, MapPin, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function BibliothequesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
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
            <BookOpen className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Bibliothèques</h1>
          </div>
          <p className="text-xl text-white/90">Ressources, horaires, règlement et contacts</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {/* Présentation */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Nos Bibliothèques</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              L'ESPA dispose de plusieurs bibliothèques modernes offrant un large éventail de ressources académiques
              pour soutenir l'apprentissage et la recherche de nos étudiants.
            </p>
          </section>

          {/* Horaires */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-8 h-8 text-green-600" />
              <h2 className="text-3xl font-bold">Horaires d'ouverture</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-lg mb-3">Jours ouvrables</h4>
                <p className="text-muted-foreground">Lundi - Vendredi: 7h00 - 20h00</p>
                <p className="text-muted-foreground">Samedi: 8h00 - 17h00</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-3">Périodes d'examens</h4>
                <p className="text-muted-foreground">Lundi - Dimanche: 7h00 - 22h00</p>
              </div>
            </div>
          </section>

          {/* Ressources */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Ressources disponibles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">50,000+</div>
                <p className="text-sm text-muted-foreground">Livres</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">200+</div>
                <p className="text-sm text-muted-foreground">Revues scientifiques</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
                <p className="text-sm text-muted-foreground">Bases de données</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">150</div>
                <p className="text-sm text-muted-foreground">Places assises</p>
              </div>
            </div>
          </section>

          {/* Règlement */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Règlement</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Respecter le silence dans les espaces de lecture</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Durée d'emprunt: 2 semaines (renouvelable)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Maximum 5 livres par étudiant</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Les documents de référence ne peuvent pas être empruntés</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Amendes en cas de retard ou de dégradation</span>
              </li>
            </ul>
          </section>

          {/* Contact */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Contact</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-green-600" />
                <span className="text-muted-foreground">Bâtiment Central, 1er étage</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-600" />
                <span className="text-muted-foreground">+261 20 22 123 45</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-600" />
                <span className="text-muted-foreground">bibliotheque@espa.mg</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
