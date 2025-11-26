import Link from "next/link"
import { GraduationCap, Building2, BookOpen, Trophy, DollarSign, Home, Heart, Map } from "lucide-react"

const blocks = [
  {
    id: 1,
    title: "Présentation",
    description: "Informations générales, mission, vision, historique.",
    icon: GraduationCap,
    href: "/universite/presentation",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 2,
    title: "Organigramme",
    description: "Structure administrative et académique de l'ESPA.",
    icon: Building2,
    href: "/universite/organigramme",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 3,
    title: "Bibliothèques",
    description: "Ressources, horaires, règlement, contacts.",
    icon: BookOpen,
    href: "/universite/bibliotheques",
    color: "from-green-500 to-green-600",
  },
  {
    id: 4,
    title: "Sports & Cultures",
    description: "Clubs, associations, activités.",
    icon: Trophy,
    href: "/universite/sports-cultures",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: 5,
    title: "Bourse d'études",
    description: "Aides financières, critères, procédures.",
    icon: DollarSign,
    href: "/universite/bourses",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    id: 6,
    title: "Logement",
    description: "Résidences universitaires, procédures, coûts.",
    icon: Home,
    href: "/universite/logement",
    color: "from-red-500 to-red-600",
  },
  {
    id: 7,
    title: "Prévention & Santé",
    description: "Centre médical, prévention, assistance.",
    icon: Heart,
    href: "/universite/sante",
    color: "from-pink-500 to-pink-600",
  },
  {
    id: 8,
    title: "Plan du Campus",
    description: "Carte interactive du campus, bâtiments, accès.",
    icon: Map,
    href: "/universite/plan-campus",
    color: "from-teal-500 to-teal-600",
  },
]

export default function UniversitePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Découvrez l'ESPA</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl text-pretty">
            Explorez toutes les facettes de notre université à travers ces différentes sections
          </p>
        </div>
      </div>

      {/* Grid of Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blocks.map((block) => {
            const Icon = block.icon
            return (
              <Link
                key={block.id}
                href={block.href}
                className="group relative overflow-hidden rounded-xl bg-card border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-6 flex flex-col items-center text-center space-y-4">
                  {/* Icon with gradient background */}
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${block.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {block.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground text-pretty">{block.description}</p>

                  {/* Call to Action */}
                  <div className="pt-2">
                    <span className="text-sm font-medium text-primary group-hover:text-accent transition-colors inline-flex items-center gap-1">
                      Voir plus
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
