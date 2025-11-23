import PlanConfigurator from "@/components/PlanConfigurator";

const pillars = [
  {
    title: "1. Définir la proposition de valeur",
    description:
      "Identifiez le problème à résoudre, vos personas, et ce que l’IA apporte de différenciant (gain de temps, personnalisation, précision)."
  },
  {
    title: "2. Préparer la donnée",
    description:
      "Cartographiez vos sources (documents, API, bases), nettoyez-les et structurez-les pour qu’elles soient exploitables par l’IA."
  },
  {
    title: "3. Choisir l’architecture IA",
    description:
      "Sélectionnez les modèles (LLM, embeddings), la stratégie de contexte (RAG, fine-tuning) et la couche d’orchestration (agents, workflows)."
  },
  {
    title: "4. Construire l’expérience utilisateur",
    description:
      "Prototypage rapide avec Next.js, interactions naturelles (chat, formulaires dynamiques), états de confiance, messages d’erreur pédagogiques."
  },
  {
    title: "5. Mesurer et itérer",
    description:
      "Suivez la qualité des réponses, taux de succès, feedback utilisateurs; ajustez prompts, données et parcours pour converger vers le fit produit."
  }
];

const tooling = [
  {
    category: "Modèles & API",
    items: ["OpenAI GPT-4o", "Anthropic Claude", "Mistral AI", "Cohere Command"]
  },
  {
    category: "Orchestration",
    items: ["LangChain", "LlamaIndex", "OpenAI Assistants", "Temporal"]
  },
  {
    category: "Gestion de données",
    items: ["Supabase", "pgvector", "Pinecone", "Weaviate"]
  },
  {
    category: "Observabilité",
    items: ["LangSmith", "LlamaIndex observability", "Evidently AI", "Sentry"]
  }
];

const blueprint = [
  {
    title: "Collecte & ingestion",
    details: [
      "Connecteurs vers vos bases de données, CRM, fichiers",
      "Pipeline ETL léger (Airbyte, Supabase Edge Functions)"
    ]
  },
  {
    title: "Préparation & indexation",
    details: [
      "Nettoyage + chunking des documents",
      "Index vectoriel (pgvector) avec métadonnées"
    ]
  },
  {
    title: "Orchestration IA",
    details: [
      "Services API Next.js pour orchestrer prompts et outils",
      "Gestion d'état conversationnel et sauvegarde"
    ]
  },
  {
    title: "Interface utilisateur",
    details: [
      "UI Next.js/React avec streaming des réponses",
      "Guidage utilisateur (suggestions, disclaimers)"
    ]
  },
  {
    title: "Monitoring",
    details: [
      "Tracing des requêtes, collecte de feedback",
      "Boucle d’amélioration continue sur prompts et données"
    ]
  }
];

const resources = [
  {
    title: "Template Next.js + OpenAI",
    url: "https://github.com/vercel/ai"
  },
  {
    title: "Créer un RAG performant",
    url: "https://supabase.com/docs/guides/ai"
  },
  {
    title: "Mesurer la qualité des prompts",
    url: "https://www.anthropic.com/index/evaluating-llm-quality"
  },
  {
    title: "Checklist sécurité IA",
    url: "https://platform.openai.com/docs/guides/safety-best-practices"
  }
];

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">Guide stratégique + blueprint technique</p>
          <h1>Comment créer une application avec IA</h1>
          <p className="hero__subtitle">
            Suivez un plan concret pour imaginer, prototyper et déployer une
            application propulsée par l’intelligence artificielle. Stack
            recommandée, ateliers clefs et meilleures pratiques sont inclus.
          </p>
          <div className="hero__actions">
            <a className="primary-button" href="#plan">
              Explorer la feuille de route
            </a>
            <a className="secondary-button" href="#blueprint">
              Voir l’architecture type
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__diagram">
            <div className="node node--input">Sources de données</div>
            <div className="node node--middle">Index & contexte</div>
            <div className="node node--output">Application IA</div>
            <svg className="hero__arrows" viewBox="0 0 160 80" role="presentation">
              <defs>
                <marker
                  id="arrow"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                  fill="url(#gradient)"
                >
                  <path d="M 0 0 L 6 3 L 0 6 z" />
                </marker>
                <linearGradient id="gradient" x1="0%" x2="100%">
                  <stop offset="0%" stopColor="#5ee7df" />
                  <stop offset="100%" stopColor="#b490ca" />
                </linearGradient>
              </defs>
              <line
                x1="15"
                y1="20"
                x2="145"
                y2="20"
                stroke="url(#gradient)"
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />
              <line
                x1="145"
                y1="60"
                x2="15"
                y2="60"
                stroke="url(#gradient)"
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />
            </svg>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pillars-title" id="plan">
        <div className="section-header">
          <h2 id="pillars-title">Les 5 piliers d’un produit IA réussi</h2>
          <p>
            Structurez votre démarche produit pour éviter les POC interminables
            et livrer de la valeur tangible rapidement.
          </p>
        </div>
        <div className="pillars-grid">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="pillar-card">
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <PlanConfigurator />

      <section className="section" aria-labelledby="tooling-title">
        <div className="section-header">
          <h2 id="tooling-title">Stack technologique recommandée</h2>
          <p>
            Sélectionnez vos briques avec soin pour assurer performance, coûts
            maîtrisés et conformité.
          </p>
        </div>
        <div className="tooling-grid">
          {tooling.map((group) => (
            <article key={group.category} className="tool-card">
              <h3>{group.category}</h3>
              <ul className="bullet-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="blueprint-title" id="blueprint">
        <div className="section-header">
          <h2 id="blueprint-title">Blueprint architectural</h2>
          <p>
            Visualisez les couches fondamentales d’une application IA moderne,
            alignées sur un déploiement cloud/Vercel.
          </p>
        </div>
        <div className="blueprint-grid">
          {blueprint.map((block) => (
            <article key={block.title} className="blueprint-card">
              <h3>{block.title}</h3>
              <ul className="bullet-list">
                {block.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="resources-title">
        <div className="section-header">
          <h2 id="resources-title">Ressources pour aller plus loin</h2>
        </div>
        <ul className="resource-list">
          {resources.map((resource) => (
            <li key={resource.title} className="resource-item">
              <a href={resource.url} target="_blank" rel="noreferrer">
                <span>{resource.title}</span>
                <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">Prêt à lancer votre prochain produit IA ?</h2>
          <p>
            Assemblez l’équipe, choisissez votre scénario cible et commencez par
            un MVP piloté par la donnée. Ce guide vous sert de checklist pour
            rester focus sur la valeur utilisateur.
          </p>
        </div>
        <a
          className="primary-button"
          href="mailto:team@example.com?subject=Projet%20Application%20IA"
        >
          Démarrer le projet
        </a>
      </section>
    </main>
  );
}
