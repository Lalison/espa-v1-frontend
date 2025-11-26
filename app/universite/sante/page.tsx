import { Heart, Stethoscope, Shield, Phone, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function SantePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="bg-gradient-to-r from-pink-600 to-pink-700 text-white py-16">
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
            <Heart className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Prévention & Santé</h1>
          </div>
          <p className="text-xl text-white/90">Centre médical, prévention et assistance</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Votre santé est notre priorité</h2>
            <p className="text-muted-foreground leading-relaxed">
              L'ESPA dispose d'un centre médical moderne pour assurer le bien-être et la santé de tous les étudiants.
              Notre équipe médicale qualifiée est à votre disposition pour des consultations, des soins d'urgence et des
              programmes de prévention.
            </p>
          </section>

          {/* Services médicaux */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Stethoscope className="w-8 h-8 text-pink-600" />
              <h2 className="text-3xl font-bold">Services médicaux</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-3">Consultations générales</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Médecin généraliste disponible pour toutes vos consultations
                </p>
                <p className="text-sm font-medium text-pink-600">Lundi - Vendredi: 8h00 - 17h00</p>
              </div>

              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-3">Soins infirmiers</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Infirmerie ouverte pour les soins de base et urgences
                </p>
                <p className="text-sm font-medium text-pink-600">Lundi - Samedi: 7h00 - 18h00</p>
              </div>

              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-3">Soutien psychologique</h4>
                <p className="text-sm text-muted-foreground mb-3">Consultations avec un psychologue diplômé</p>
                <p className="text-sm font-medium text-pink-600">Sur rendez-vous</p>
              </div>

              <div className="p-6 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-3">Pharmacie</h4>
                <p className="text-sm text-muted-foreground mb-3">Médicaments de base disponibles</p>
                <p className="text-sm font-medium text-pink-600">Lundi - Vendredi: 8h00 - 17h00</p>
              </div>
            </div>
          </section>

          {/* Prévention */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-green-600" />
              <h2 className="text-3xl font-bold">Programmes de prévention</h2>
            </div>
            <div className="space-y-4">
              <div className="p-4 border-l-4 border-green-600 bg-muted/50 rounded-r-lg">
                <h4 className="font-bold mb-2">Vaccination</h4>
                <p className="text-sm text-muted-foreground">
                  Campagnes de vaccination annuelles (grippe, hépatite, etc.)
                </p>
              </div>

              <div className="p-4 border-l-4 border-blue-600 bg-muted/50 rounded-r-lg">
                <h4 className="font-bold mb-2">Dépistage</h4>
                <p className="text-sm text-muted-foreground">Sessions de dépistage gratuit pour diverses maladies</p>
              </div>

              <div className="p-4 border-l-4 border-purple-600 bg-muted/50 rounded-r-lg">
                <h4 className="font-bold mb-2">Sensibilisation</h4>
                <p className="text-sm text-muted-foreground">Conférences et ateliers sur la santé et le bien-être</p>
              </div>

              <div className="p-4 border-l-4 border-orange-600 bg-muted/50 rounded-r-lg">
                <h4 className="font-bold mb-2">Nutrition</h4>
                <p className="text-sm text-muted-foreground">Conseils nutritionnels et programmes alimentaires</p>
              </div>
            </div>
          </section>

          {/* Urgences */}
          <section className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Phone className="w-8 h-8" />
              <h2 className="text-3xl font-bold">Numéros d'urgence</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-lg mb-2">Centre médical ESPA</h4>
                <p className="text-2xl font-bold">+261 20 22 123 00</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Ambulance</h4>
                <p className="text-2xl font-bold">+261 20 22 666 66</p>
              </div>
            </div>
            <p className="mt-6 text-sm text-white/90">
              En cas d'urgence vitale, composez immédiatement le 17 ou contactez les services d'urgence locaux.
            </p>
          </section>

          {/* Assurance */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Assurance santé</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Tous les étudiants de l'ESPA bénéficient d'une assurance santé de base incluse dans les frais de
              scolarité. Cette assurance couvre:
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-pink-600">✓</span>
                <span>Consultations au centre médical ESPA</span>
              </li>
              <li className="flex gap-2">
                <span className="text-pink-600">✓</span>
                <span>Soins d'urgence</span>
              </li>
              <li className="flex gap-2">
                <span className="text-pink-600">✓</span>
                <span>Médicaments prescrits (liste limitée)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-pink-600">✓</span>
                <span>Hospitalisation d'urgence (couverture partielle)</span>
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              Des assurances complémentaires sont disponibles pour une couverture plus étendue.
            </p>
          </section>

          {/* Bien-être */}
          <section className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <h2 className="text-3xl font-bold mb-6">Bien-être mental</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Nous reconnaissons l'importance de la santé mentale dans la réussite académique. Des services de soutien
              psychologique sont disponibles:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Consultations individuelles</h5>
                <p className="text-sm text-muted-foreground">Séances confidentielles avec un psychologue</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Groupes de parole</h5>
                <p className="text-sm text-muted-foreground">Sessions de groupe sur différents thèmes</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Gestion du stress</h5>
                <p className="text-sm text-muted-foreground">Ateliers de relaxation et méditation</p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h5 className="font-bold mb-2">Aide 24/7</h5>
                <p className="text-sm text-muted-foreground">Ligne d'écoute disponible jour et nuit</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
