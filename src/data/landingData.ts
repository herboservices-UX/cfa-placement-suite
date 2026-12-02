export type ProfileMode = "alexandre" | "alexis";

export interface HeroMetric {
  label: string;
  value: string;
  detail: string;
}

export interface StrategicPoint {
  index: string;
  title: string;
  description: string;
}

export interface AgreementOption {
  code: string;
  title: string;
  description: string;
}

export interface ProfileConfig {
  mode: ProfileMode;
  fullName: string;
  roleTitle: string;
  indexLabel: string;
  headline: string;
  subheadline: string;
  photoSrc: string;
  photoAlt: string;
  photoTone: "dark" | "light-studio";
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  navActionLabel: string;
  primaryCtaLabel: string;
  heroSpecs: HeroMetric[];
  capabilityIndex: string;
  capabilityHeading: string;
  capabilityIntro: string;
  capabilityPoints: StrategicPoint[];
  agreementIndex: string;
  agreementHeading: string;
  agreementLead: string;
  agreementOptions: AgreementOption[];
  contactHeading: string;
  contactSubcopy: string;
}

export interface PlatformModule {
  id: string;
  code: string;
  title: string;
  summary: string;
  bullets: string[];
  telemetryTitle: string;
  telemetryRows: {
    key: string;
    value: string;
    state: string;
  }[];
  pipelineSteps: string[];
}

export interface PlatformSpec {
  id: "alex" | "joe";
  index: string;
  name: string;
  domainLabel: string;
  externalUrl?: string;
  category: string;
  tagline: string;
  cfaBenefit: string;
  stack: string[];
  modules: PlatformModule[];
}

export const PROFILES: Record<ProfileMode, ProfileConfig> = {
  alexandre: {
    mode: "alexandre",
    fullName: "Alexandre Herbin",
    roleTitle:
      "Chargé / Responsable Alternance, Admissions & Relations Entreprises — Conception d'outils métiers",
    indexLabel: "CANDIDATURE HYBRIDE // RELATIONS ENTREPRISES & INGÉNIERIE CFA",
    headline:
      "Développer vos placements en entreprise avec des outils déjà en production.",
    subheadline:
      "Je candidate sur un poste hybride ou dédié en relations entreprises, alternance et admissions. J'apporte une double compétence rare : le développement commercial auprès des employeurs et la capacité de concevoir sur mesure les logiciels internes de votre établissement.",
    photoSrc: "/images/alexandre-herbin.jpg",
    photoAlt: "Portrait professionnel d'Alexandre Herbin",
    photoTone: "dark",
    phoneDisplay: "06 16 39 26 58",
    phoneHref: "tel:+33616392658",
    email: "alexandreherbin34@gmail.com",
    navActionLabel: "06 16 39 26 58",
    primaryCtaLabel: "Appeler Alexandre",
    heroSpecs: [
      {
        label: "Périmètre visé",
        value: "Alternance & Admissions",
        detail: "Poste hybride, relations entreprises ou direction de pôle",
      },
      {
        label: "Outils opérationnels",
        value: "alex.io + Joe",
        detail: "Deux plateformes en production déployables selon accord",
      },
      {
        label: "Approche terrain",
        value: "Sur mesure",
        detail: "Automatisation des tâches et création d'outils internes dédiés",
      },
    ],
    capabilityIndex: "03 // VALEUR AJOUTÉE DU PROFIL HYBRIDE",
    capabilityHeading:
      "Au-delà de deux plateformes : une capacité de fabrication interne.",
    capabilityIntro:
      "Un CFA perd souvent du temps entre des fichiers dispersés, une prospection artisanale et des CV étudiants hétérogènes. En intégrant un profil capable de piloter les relations entreprises tout en développant des outils adaptés à vos contraintes réelles, l'établissement gagne en autonomie technique immédiate.",
    capabilityPoints: [
      {
        index: "A1",
        title: "Prospection employeurs structurée",
        description:
          "Identification d'entreprises locales par code NAF, secteur ou zone géographique, enrichissement des contacts décideurs et suivi rigoureux des relances jusqu'à la signature du contrat.",
      },
      {
        index: "A2",
        title: "Qualité perçue par les recruteurs",
        description:
          "Chaque dossier étudiant transmis aux entreprises respecte la charte graphique de l'école, avec des expériences reformulées de manière claire et vérifiable.",
      },
      {
        index: "A3",
        title: "Développement rapide sur besoin spécifique",
        description:
          "Besoin d'un portail de suivi pour un nouveau campus, d'un connecteur CRM ou d'un outil d'aide à l'admission ? Je conçois et déploie la solution directement pour l'équipe.",
      },
    ],
    agreementIndex: "04 // CADRE DE MISE À DISPOSITION",
    agreementHeading: "Un déploiement pensé dans le cadre de notre accord.",
    agreementLead:
      "Les deux plateformes sont déjà en production. Selon le périmètre du poste et les objectifs du CFA, leur mise à disposition pour votre établissement peut être intégrée directement dans notre accord de collaboration.",
    agreementOptions: [
      {
        code: "OPTION 01",
        title: "Intégration au poste (Relations Entreprises / Alternance)",
        description:
          "Utilisation opérationnelle d'alex.io et de Joe sur vos promotions pour accélérer le sourcing d'entreprises partenaires et standardiser vos CV dès la prise de poste.",
      },
      {
        code: "OPTION 02",
        title: "Poste hybride / Création d'outils CFA sur mesure",
        description:
          "Pilotage du placement combiné à la conception d'automatisations internes, de tableaux de bord direction et d'outils dédiés à vos équipes pédagogiques et commerciales.",
      },
      {
        code: "OPTION 03",
        title: "Déploiement pilote sur une promotion ou un campus",
        description:
          "Mise en service ciblée sur une filière test afin de mesurer concrètement l'augmentation des entretiens décrochés et le gain de temps administratif avant généralisation.",
      },
    ],
    contactHeading: "Échanger directement par téléphone ou par e-mail.",
    contactSubcopy:
      "Disponible pour un entretien, une démonstration en direct des deux plateformes sur vos cas d'usage ou pour définir un cadre de collaboration.",
  },
  alexis: {
    mode: "alexis",
    fullName: "Alexis Menouret",
    roleTitle: "Partenariats Écoles & CFA — Déploiement unifié alex.io & Joe",
    indexLabel: "INFRASTRUCTURE DE PLACEMENT CFA // ACQUISITION & CONCIERGERIE CV",
    headline:
      "Plus d'entreprises partenaires. Des CV étudiants aux couleurs de votre école.",
    subheadline:
      "Nous équipons les CFA et établissements d'enseignement supérieur avec une infrastructure double déjà en production : alex.io pour générer des opportunités d'alternance qualifiées, et Joe pour transformer chaque étudiant en profil standardisé prêt à convaincre les recruteurs.",
    photoSrc: "/images/alexis-menouret.jpg",
    photoAlt: "Portrait professionnel d'Alexis Menouret",
    photoTone: "light-studio",
    phoneDisplay: "06 68 94 38 16",
    phoneHref: "tel:+33668943816",
    email: "alexis@myalex.io",
    navActionLabel: "06 68 94 38 16",
    primaryCtaLabel: "Appeler Alexis",
    heroSpecs: [
      {
        label: "Acquisition B2B",
        value: "alex.io",
        detail: "Sourcing entreprises et prospection omnicanale haute délivrabilité",
      },
      {
        label: "Conciergerie CV",
        value: "Joe",
        detail: "Standardisation marque blanche et books de promotion interactifs",
      },
      {
        label: "Déploiement",
        value: "Clé en main",
        detail: "Paramétrage aux couleurs de votre établissement sous quelques jours",
      },
    ],
    capabilityIndex: "03 // BOUCLE COMPLÈTE DE PLACEMENT",
    capabilityHeading:
      "Deux plateformes complémentaires réunies dans un seul dispositif.",
    capabilityIntro:
      "Trouver des entreprises ne suffit pas si les CV envoyés desservent l'image de l'école. À l'inverse, disposer de bons profils sans flux régulier de recruteurs ralentit le placement. L'association d'alex.io et de Joe couvre l'ensemble de la chaîne.",
    capabilityPoints: [
      {
        index: "01",
        title: "Capter de nouveaux employeurs en continu",
        description:
          "alex.io cartographie les entreprises cibles autour de vos campus, vérifie les adresses professionnelles et orchestre des séquences personnalisées via Gmail, Outlook, LinkedIn et téléphone.",
      },
      {
        index: "02",
        title: "Présenter des promotions homogènes et crédibles",
        description:
          "Joe uniformise automatiquement tous les CV au format A4 et web aux couleurs de votre établissement, supprime les fautes et structure les expériences selon les standards recruteurs.",
      },
      {
        index: "03",
        title: "Accélérer le matching entre offre et candidat",
        description:
          "Vos équipes relations entreprises valident les profils en un clic et partagent aux entreprises partenaires des books interactifs capables de classer les alternants par pertinence.",
      },
    ],
    agreementIndex: "04 // MODALITÉS DE DÉPLOIEMENT CFA",
    agreementHeading: "Une offre unifiée, adaptable à la taille de votre établissement.",
    agreementLead:
      "Les deux plateformes peuvent être déployées ensemble pour couvrir à la fois l'acquisition d'entreprises et l'accompagnement des apprenants, avec une tarification ajustée au nombre de campus et d'étudiants.",
    agreementOptions: [
      {
        code: "PACK COMPLET",
        title: "Suite Placement Intégrale (alex.io + Joe)",
        description:
          "Déploiement conjoint du moteur d'acquisition B2B pour votre équipe relations entreprises et de la conciergerie CV marque blanche pour l'ensemble de vos promotions.",
      },
      {
        code: "MARQUE BLANCHE",
        title: "Identité école & Books de promotion",
        description:
          "Configuration complète à la charte graphique de votre CFA (logo, couleurs, modèles typographiques, accès administration CFA et portail étudiant).",
      },
      {
        code: "PILOTE MULTI-CAMPUS",
        title: "Démonstration & lancement encadré",
        description:
          "Présentation opérationnelle sur vos filières prioritaires, paramétrage initial et accompagnement à la prise en main par vos chargés de placement.",
      },
    ],
    contactHeading: "Planifier une démonstration des deux plateformes.",
    contactSubcopy:
      "Contactez Alexis Menouret directement par téléphone ou par e-mail pour étudier un déploiement sur votre CFA ou votre groupe d'écoles.",
  },
};

export const PLATFORMS: PlatformSpec[] = [
  {
    id: "alex",
    index: "01 // ACQUISITION ENTREPRISES",
    name: "alex.io",
    domainLabel: "myalex.io",
    externalUrl: "https://myalex.io",
    category: "Prospection B2B Omnicanale & CRM Partenaires",
    tagline:
      "Multiplier les entreprises partenaires grâce à un sourcing qualifié et une prospection automatisée à haute délivrabilité.",
    cfaBenefit:
      "Conçu pour alimenter en continu les équipes relations entreprises en nouveaux employeurs locaux, sans recourir à l'envoi de masse générique.",
    stack: ["Next.js", "PostgreSQL / Prisma", "Gmail & Graph API", "Google Places", "OpenAI"],
    modules: [
      {
        id: "sourcing",
        code: "MOD-01",
        title: "Sourcing & Enrichissement",
        summary:
          "Ciblage géolocalisé d'entreprises par secteur et zone autour du CFA via Google Places, suivi d'un scraping préventif des sites web pour extraire des adresses professionnelles vérifiées.",
        bullets: [
          "Extraction automatisée : raison sociale, secteur, ville, site web et téléphone",
          "Détection préventive des doublons (skipped_duplicate) avant toute prise de contact",
          "Constitution d'un vivier propre d'entreprises locales prêtes pour l'alternance",
        ],
        telemetryTitle: "PIPELINE SOURCING // EXTRACTION & FILTRAGE",
        telemetryRows: [
          { key: "Source géographique", value: "Google Places API + Web", state: "ACTIF" },
          { key: "Validation e-mail", value: "Syntaxe + dédoublonnage SQL", state: "ACTIF" },
          { key: "Statuts CRM", value: "new / email_found / contacted", state: "ACTIF" },
        ],
        pipelineSteps: [
          "Ciblage secteur & rayon CFA",
          "Analyse site entreprise",
          "Dédoublonnage base",
          "Ajout campagne",
        ],
      },
      {
        id: "email-engine",
        code: "MOD-02",
        title: "Moteur Email OAuth Humanisé",
        summary:
          "Envoi direct via les API officielles Gmail et Microsoft Graph afin de préserver la réputation d'expéditeur et d'éviter les dossiers spam.",
        bullets: [
          "Envois espacés de manière aléatoire (7 à 15 min) sur horaires de bureau (09h00 - 19h30)",
          "Bouclier anti-spam : verrouillage automatique de 30 jours par adresse e-mail",
          "Suivi des fils de conversation (messageId & threadId) pour des relances cohérentes",
        ],
        telemetryTitle: "EMAIL ENGINE // DÉLIVRABILITÉ NATIVE",
        telemetryRows: [
          { key: "Protocole principal", value: "Gmail API / Microsoft Graph OAuth", state: "NATIF" },
          { key: "Cadencement", value: "Intervalle 7-15 min + pause méridienne", state: "ACTIF" },
          { key: "Verrou anti-sollicitation", value: "30 jours par contact unique", state: "VERROUILLÉ" },
        ],
        pipelineSteps: [
          "Connexion OAuth école",
          "Cadencement humanisé",
          "Relance sur thread",
          "Détection réponse",
        ],
      },
      {
        id: "omnicanal",
        code: "MOD-03",
        title: "Chambre d'Appels & Suite Omnicanale",
        summary:
          "Un écosystème complet réunissant phoning assisté, prospection LinkedIn, portails vidéo personnalisés et pilotage mobile.",
        bullets: [
          "Chambre d'Appels : Power Dialer avec fiches décideurs pour enchaîner les appels en 1 clic",
          "alex in : extension dédiée à la prospection LinkedIn synchronisée avec le CRM",
          "alex page & alex whatsapp : portails prospect personnalisés et suivi réactif sur mobile",
        ],
        telemetryTitle: "SUITE OMNICANALE // CANAUX CONNECTÉS",
        telemetryRows: [
          { key: "Chambre d'Appels", value: "Power Dialer & fiches entreprise", state: "OPÉRATIONNEL" },
          { key: "alex in", value: "Extension navigateur LinkedIn 360", state: "OPÉRATIONNEL" },
          { key: "alex page", value: "Portails de présentation dédiés", state: "OPÉRATIONNEL" },
        ],
        pipelineSteps: [
          "Prise de contact e-mail",
          "Relance LinkedIn",
          "Appel Chambre d'Appels",
          "Portail alex page",
        ],
      },
      {
        id: "qualification",
        code: "MOD-04",
        title: "Qualification & Pilotage des Réponses",
        summary:
          "Analyse automatique des retours reçus pour trier les entreprises intéressées des demandes de retrait, et concentrer l'équipe sur les rendez-vous.",
        bullets: [
          "Lecture continue des threads de réponse via l'API OpenAI",
          "Classement autonome en réponse positive (à rappeler) ou négative (désinscription)",
          "Historique centralisé des campagnes et des échanges par entreprise partenaire",
        ],
        telemetryTitle: "QUALIFICATION // TRAITEMENT AUTOMATIQUE",
        telemetryRows: [
          { key: "Classification IA", value: "Positive / Négative sur thread", state: "ACTIF" },
          { key: "Quotas & garde-fous", value: "Plafonds journaliers par compte", state: "ACTIF" },
          { key: "Base prospects", value: "PostgreSQL indexé multi-statuts", state: "STABLE" },
        ],
        pipelineSteps: [
          "Réception réponse",
          "Analyse intention",
          "Mise à jour statut",
          "Prise de RDV CFA",
        ],
      },
    ],
  },
  {
    id: "joe",
    index: "02 // CONCIERGERIE CV & PLACEMENT",
    name: "Joe",
    domainLabel: "Plateforme CFA Marque Blanche",
    category: "Standardisation de CV, Coaching Candidat & Books Recruteurs",
    tagline:
      "Transformer chaque CV étudiant en profil homogène aux couleurs de votre école et accélérer la mise en relation avec les recruteurs.",
    cfaBenefit:
      "Élimine les reprises manuelles de CV par les équipes pédagogiques tout en offrant aux entreprises partenaires une lecture claire et uniforme des promotions.",
    stack: ["Next.js", "PostgreSQL / Prisma", "OpenAI", "Atelier PDF A4", "QR Code"],
    modules: [
      {
        id: "marque-blanche",
        code: "MOD-01",
        title: "Standardisation Marque Blanche",
        summary:
          "Chaque étudiant génère un CV A4 rigoureux et un Superprofil web verrouillé, automatiquement adaptés à l'identité visuelle du CFA.",
        bullets: [
          "Adaptation automatique au logo, à la typographie et aux couleurs de l'établissement",
          "Format A4 et format interactif verrouillés : fini les mises en page cassées sous Word",
          "Gestion multi-promotions depuis l'espace administration CFA",
        ],
        telemetryTitle: "ATELIER TYPOGRAPHIQUE // IDENTITÉ ÉCOLE",
        telemetryRows: [
          { key: "Charte établissement", value: "Couleurs + logo appliqués d'office", state: "MARQUE BLANCHE" },
          { key: "Rendu document", value: "Export A4 + Superprofil web", state: "VERROUILLÉ" },
          { key: "Contrôle CFA", value: "Validation équipe avant diffusion", state: "ACTIF" },
        ],
        pipelineSteps: [
          "Import / saisie profil",
          "Application charte CFA",
          "Validation conseiller",
          "Diffusion employeur",
        ],
      },
      {
        id: "superprofil",
        code: "MOD-02",
        title: "Moteur Google XYZ & Pitch Vidéo",
        summary:
          "Optimisation sémantique des expériences étudiantes via le Joe Score, complétée par une présentation vidéo courte et un QR Code salon.",
        bullets: [
          "Moteur Joe Score (méthode Google XYZ) pour reformuler les réalisations sans faute",
          "Intégration d'un pitch vidéo court (10 à 30 secondes) directement sur le profil",
          "QR Code étudiant généré instantanément pour les salons et job-datings",
        ],
        telemetryTitle: "VALORISATION CANDIDAT // SUPERPROFIL",
        telemetryRows: [
          { key: "Audit rédactionnel", value: "Moteur XYZ & score /100", state: "ACTIF" },
          { key: "Format humain", value: "Pitch vidéo intégré au profil", state: "ACTIF" },
          { key: "Accès mobilité", value: "QR Code vers /book/[slug]/cv/[id]", state: "OPÉRATIONNEL" },
        ],
        pipelineSteps: [
          "Analyse expériences",
          "Optimisation XYZ",
          "Ajout pitch vidéo",
          "Génération QR Code",
        ],
      },
      {
        id: "preparation",
        code: "MOD-03",
        title: "Simulateur d'Entretien & Accroche Ciblée",
        summary:
          "Des outils intégrés à l'espace étudiant pour préparer les entretiens d'alternance et personnaliser chaque candidature en quelques secondes.",
        bullets: [
          "Simulateur d'entretien : analyse du CV et génération de 3 questions ciblées sur le parcours",
          "Générateur d'accroche e-mail et lettre de motivation calibré sur l'offre visée",
          "Autonomie accrue des étudiants avant les mises en relation organisées par le CFA",
        ],
        telemetryTitle: "PRÉPARATION CANDIDAT // PORTAIL ÉTUDIANT",
        telemetryRows: [
          { key: "Simulateur entretien", value: "Questions adaptées aux zones du CV", state: "ACTIF" },
          { key: "Accroche offre", value: "E-mail 3 paragraphes sur fiche de poste", state: "ACTIF" },
          { key: "Suivi statut", value: "Disponibilité alternant temps réel", state: "ACTIF" },
        ],
        pipelineSteps: [
          "Lecture cvData",
          "Simulation questions",
          "Rédaction accroche",
          "Envoi candidature",
        ],
      },
      {
        id: "book-cfa",
        code: "MOD-04",
        title: "Book CFA & Match Score Recruteur",
        summary:
          "Diffusion des promotions via un catalogue public dédié aux entreprises partenaires, doté d'un moteur de matching en langage naturel.",
        bullets: [
          "Validation des profils étudiants en un clic depuis l'espace CFA",
          "Match Score : le recruteur décrit son besoin et les profils se classent de 0 à 100",
          "Suivi des consultations et gestion centralisée des entretiens entreprises",
        ],
        telemetryTitle: "BOOK DE PROMOTION // INTERFACE RECRUTEUR",
        telemetryRows: [
          { key: "Catalogue promotion", value: "URL dédiée /book/[slug]", state: "PUBLIC" },
          { key: "Moteur Match Score", value: "Classement IA par fiche de besoin", state: "ACTIF" },
          { key: "Espace CFA", value: "Talents, Entreprises, Entretiens", state: "OPÉRATIONNEL" },
        ],
        pipelineSteps: [
          "Validation promotion",
          "Partage lien Book CFA",
          "Requête recruteur",
          "Score & prise d'entretien",
        ],
      },
    ],
  },
];
