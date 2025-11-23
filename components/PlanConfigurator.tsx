'use client';

import { useMemo, useState } from "react";

type ProjectType = "assistant" | "automation" | "analytics";

const projectPrompts: Record<ProjectType, string> = {
  assistant:
    "Concevoir un assistant conversationnel spécialisé, connecté à une base de connaissances interne avec une mise à jour automatique.",
  automation:
    "Créer un service intelligent qui déclenche des automatisations (email, CRM, Alerting) à partir de signaux analysés par l'IA.",
  analytics:
    "Développer un tableau de bord enrichi par IA qui génère des insights, résume les tendances et recommande des actions."
};

const stackPieces: Record<ProjectType, string[]> = {
  assistant: [
    "Next.js + API Routes pour orchestrer les requêtes",
    "Supabase ou PostgreSQL pour stocker les conversations",
    "OpenAI Assistants / function calling pour la logique IA",
    "Vecteurs (pgvector, Pinecone) pour la recherche contextuelle"
  ],
  automation: [
    "Next.js + Edge Functions pour les webhooks",
    "Queue (Upstash, Supabase) pour gérer le volume d'événements",
    "Modeles LLM (OpenAI, Anthropic) pour la classification intelligente",
    "Intégrations API (Zapier, n8n, Make) pour déclencher les actions"
  ],
  analytics: [
    "Next.js + Tailwind pour l'interface des dashboards",
    "Data warehouse (BigQuery, Snowflake) ou Supabase",
    "LLM finetuné ou GPT-4 Turbo pour les résumés et insights",
    "LangChain ou LlamaIndex pour gérer les requêtes naturelles"
  ]
};

const roadmap: Record<ProjectType, string[]> = {
  assistant: [
    "Définir les personas et cas d'usage conversationnels clés",
    "Créer le schéma de données pour les sessions et documents",
    "Brancher l'API d'IA (prompts, outils, règles de sécurité)",
    "Mettre en place le RAG et tester différentes sources contextuelles",
    "Collecter du feedback utilisateur et ajuster la tonalité"
  ],
  automation: [
    "Cartographier les événements déclencheurs et les actions attendues",
    "Définir les règles IA (classification, extraction de champs clés)",
    "Mettre en place la couche d'orchestration (queue + worker)",
    "Déployer les intégrations externes et configurer les secrets",
    "Activer le monitoring (latence, taux de réussite, alertes)"
  ],
  analytics: [
    "Identifier les KPI stratégiques et les sources de données",
    "Configurer l'ingestion et la normalisation des données",
    "Concevoir les prompts d'analyse et de génération d'insights",
    "Créer des visualisations dynamiques et narratives IA",
    "Tester la qualité des recommandations et sécuriser les accès"
  ]
};

const options: { value: ProjectType; label: string }[] = [
  { value: "assistant", label: "Assistant IA" },
  { value: "automation", label: "Automation intelligente" },
  { value: "analytics", label: "Analytics augmenté" }
];

export default function PlanConfigurator() {
  const [projectType, setProjectType] = useState<ProjectType>("assistant");

  const prompt = useMemo(() => projectPrompts[projectType], [projectType]);
  const stack = useMemo(() => stackPieces[projectType], [projectType]);
  const phases = useMemo(() => roadmap[projectType], [projectType]);

  return (
    <section className="section" aria-labelledby="configurator-title">
      <div className="section-header">
        <h2 id="configurator-title">Construisez votre feuille de route IA</h2>
        <p>
          Choisissez un scénario et obtenez un plan concret couvrant stack, MVP
          et étapes de livraison.
        </p>
      </div>

      <div className="configurator-card">
        <div className="configurator-tabs" role="tablist" aria-label="Scénarios IA">
          {options.map((option) => (
            <button
              key={option.value}
              role="tab"
              type="button"
              aria-selected={projectType === option.value}
              className={`configurator-tab ${
                projectType === option.value ? "configurator-tab--active" : ""
              }`}
              onClick={() => setProjectType(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="configurator-content">
          <article>
            <h3>Vision produit</h3>
            <p>{prompt}</p>
          </article>

          <article>
            <h3>Stack recommandée</h3>
            <ul className="bullet-list">
              {stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article>
            <h3>Feuille de route MVP</h3>
            <ol className="roadmap-list">
              {phases.map((phase, index) => (
                <li key={phase}>
                  <span className="roadmap-index">{index + 1}</span>
                  <span>{phase}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
