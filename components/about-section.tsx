"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Paintbrush, Shield, Sparkles } from "lucide-react"

const features = [
  {
    icon: Paintbrush,
    title: "Cores Vibrantes",
    description: "Ampla paleta de cores com pigmentos de alta qualidade que mantêm o brilho por mais tempo.",
  },
  {
    icon: Shield,
    title: "Durabilidade Garantida",
    description: "Fórmulas desenvolvidas para resistir ao tempo, clima e uso intenso.",
  },
  {
    icon: Sparkles,
    title: "Acabamento Perfeito",
    description: "Cobertura uniforme e acabamento impecável em todas as superfícies.",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="sobre" className="py-24 bg-secondary" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            Sobre a Maralux
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Somos uma empresa dedicada a fornecer tintas de alta qualidade que transformam ambientes. Com foco em
            inovação e sustentabilidade, oferecemos soluções completas para seus projetos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-card p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
