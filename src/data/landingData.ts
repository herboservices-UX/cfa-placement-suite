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
  outcomeHeader: string;
  outcomes: {
    beneficiary: string;
    gain: string;
    impact: string;
  }[];
  journeySteps: string[];
}

export interface PlatformSpec {
  id: "alex" | "joe";
  index: string;
  name: string;
  domainLabel: string;
  externalUrl: string;
  previewImageSrc: string;
  previewImageAlt: string;
  category: string;
  tagline: string;
  cfaBenefit: string;
  keyOutcomes: string[];
  modules: PlatformModule[];
}

export const PROFILES: Record<ProfileMode, ProfileConfig> = {
  alexandre: {
    mode: "alexandre",
    fullName: "Alexandre Herbin",
    roleTitle:
      "Chargé / Responsable Alternance, Admissions & Relations Entreprises — Conception d'outils sur mesure",
    indexLabel: "CANDIDATURE HYBRIDE // RELATIONS ENTREPRISES & OUTILS CFA",
    headline:
      "Augmenter vos placements en entreprise avec des outils déjà opérationnels.",
    subheadline:
      "Je candidate sur un poste hybride ou dédié en relations entreprises, alternance et admissions. En plus du terrain et du suivi employeurs, je conçois moi-même les outils pratiques dont vos équipes ont besoin pour placer plus d'étudiants plus rapidement.",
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
        label: "Poste recherché",
        value: "Alternance & Admissions",
        detail: "Poste hybride, relations entreprises ou pilotage de placement",
      },
      {
        label: "Bénéfice immédiat",
        value: "alex.io + Joe",
        detail: "Deux plateformes prêtes à l'emploi pour vos promotions",
      },
      {
        label: "Atout différenciant",
        value: "Outils sur mesure",
        detail: "Création de solutions adaptées à chaque besoin de votre CFA",
      },
    ],
    capabilityIndex: "03 // VALEUR AJOUTÉE DU PROFIL HYBRIDE",
    capabilityHeading:
      "Libérer vos équipes des tâches répétitives pour signer plus de contrats.",
    capabilityIntro:
      "Entre les fichiers Excel dispersés, la prospection chronophage et les CV étudiants à reprendre un par un, vos chargés de relations entreprises perdent un temps précieux. En intégrant un profil capable de gérer le placement tout en créant des outils internes sur mesure, le CFA gagne immédiatement en efficacité.",
    capabilityPoints: [
      {
        index: "01",
        title: "Plus d'entreprises partenaires autour de vos campus",
        description:
          "Chaque semaine, de nouveaux employeurs locaux correspondant à vos filières sont identifiés, contactés proprement et suivis jusqu'à la prise de rendez-vous.",
      },
      {
        index: "02",
        title: "Des candidatures qui valorisent l'image de l'école",
        description:
          "Fini les CV mal mis en page envoyés aux recruteurs : chaque étudiant est présenté sous une charte uniforme aux couleurs de votre CFA, avec un profil clair et convaincant.",
      },
      {
        index: "03",
        title: "Des outils adaptés à vos propres méthodes de travail",
        description:
          "Un besoin particulier sur un campus, un suivi d'admissions ou un tableau de bord direction ? Je construis directement l'outil adapté plutôt que d'imposer un logiciel rigide.",
      },
    ],
    agreementIndex: "04 // CADRE DE MISE À DISPOSITION",
    agreementHeading: "Un déploiement intégré selon l'accord défini ensemble.",
    agreementLead:
      "alex.io et Joe sont déjà utilisés en production. Selon le poste et les priorités de votre établissement, leur mise à disposition peut être intégrée directement à notre collaboration.",
    agreementOptions: [
      {
        code: "OPTION 01",
        title: "Mise à disposition dans le cadre du poste",
        description:
          "Utilisation directe d'alex.io et de Joe sur vos filières pour multiplier les entreprises partenaires et harmoniser les CV dès mon arrivée.",
      },
      {
        code: "OPTION 02",
        title: "Poste hybride & création d'outils internes",
        description:
          "Pilotage des relations entreprises associé au développement d'outils sur mesure pour fluidifier vos admissions, votre suivi et vos placements.",
      },
      {
        code: "OPTION 03",
        title: "Lancement pilote sur une promotion test",
        description:
          "Démarrage ciblé sur une filière ou un campus afin de constater concrètement la hausse des entretiens obtenus et le temps gagné par l'équipe.",
      },
    ],
    contactHeading: "Échanger directement par téléphone ou par e-mail.",
    contactSubcopy:
      "Disponible pour un entretien, une démonstration concrète des deux plateformes sur vos filières ou pour définir ensemble les modalités de collaboration.",
  },
  alexis: {
    mode: "alexis",
    fullName: "Alexis Menouret",
    roleTitle: "Partenariats Écoles & CFA — Déploiement unifié alex.io & Joe",
    indexLabel: "SOLUTIONS DE PLACEMENT CFA // PARTENAIRES & CONCIERGERIE CV",
    headline:
      "Plus d'entreprises partenaires. Des CV étudiants aux couleurs de votre école.",
    subheadline:
      "Nous équipons les CFA et écoles avec deux plateformes complémentaires prêtes à l'emploi : alex.io pour trouver davantage d'entreprises prêtes à recruter vos alternants, et Joe pour transformer chaque étudiant en profil standardisé aux couleurs de votre établissement.",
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
        label: "Acquisition employeurs",
        value: "alex.io",
        detail: "Trouver et contacter de nouvelles entreprises partenaires en continu",
      },
      {
        label: "Conciergerie CV",
        value: "Joe",
        detail: "Standardiser les CV aux couleurs de l'école et faciliter le recrutement",
      },
      {
        label: "Mise en service",
        value: "Clé en main",
        detail: "Personnalisation à l'image de votre établissement en quelques jours",
      },
    ],
    capabilityIndex: "03 // BOUCLE COMPLÈTE DE PLACEMENT",
    capabilityHeading:
      "Deux leviers réunis pour augmenter durablement votre taux de placement.",
    capabilityIntro:
      "Démarcher de nouvelles entreprises ne porte ses fruits que si les profils présentés inspirent confiance. À l'inverse, préparer d'excellents étudiants reste insuffisant sans flux régulier de recruteurs. L'association d'alex.io et de Joe résout les deux versants en même temps.",
    capabilityPoints: [
      {
        index: "01",
        title: "Élargir votre réseau d'entreprises partenaires",
        description:
          "Vos équipes ciblent facilement les entreprises autour de chaque campus, obtiennent les bons contacts et multiplient les rendez-vous qualifiés sans prospection agressive.",
      },
      {
        index: "02",
        title: "Présenter une image d'école irréprochable",
        description:
          "Chaque CV envoyé aux employeurs porte automatiquement votre logo et votre charte graphique, avec un discours candidat clair, structuré et sans faute.",
      },
      {
        index: "03",
        title: "Accélérer la mise en relation candidat–recruteur",
        description:
          "Vos conseillers valident les profils en un clic et partagent des books de promotion où les entreprises repèrent immédiatement les alternants adaptés à leur besoin.",
      },
    ],
    agreementIndex: "04 // MODALITÉS DE DÉPLOIEMENT CFA",
    agreementHeading: "Une offre unifiée, ajustée à la taille de votre établissement.",
    agreementLead:
      "Les deux plateformes fonctionnent ensemble pour couvrir à la fois la conquête d'entreprises partenaires et la mise en valeur de vos apprenants, selon un format adapté au nombre de campus et d'étudiants.",
    agreementOptions: [
      {
        code: "PACK COMPLET",
        title: "Dispositif Placement Complet (alex.io + Joe)",
        description:
          "Déploiement conjoint de la recherche d'entreprises pour votre équipe relations entreprises et de la conciergerie CV marque blanche pour vos promotions.",
      },
      {
        code: "MARQUE BLANCHE",
        title: "Aux couleurs exactes de votre école",
        description:
          "Intégration complète de votre logo, de vos couleurs et de vos modèles de CV avec accès dédiés pour l'administration CFA, les conseillers et les étudiants.",
      },
      {
        code: "PILOTE ÉTABLISSEMENT",
        title: "Démonstration & démarrage accompagné",
        description:
          "Présentation concrète sur vos filières prioritaires, mise en place rapide et accompagnement à la prise en main par vos équipes placement.",
      },
    ],
    contactHeading: "Planifier une démonstration des deux plateformes.",
    contactSubcopy:
      "Contactez Alexis Menouret directement par téléphone ou par e-mail pour voir comment alex.io et Joe peuvent s'intégrer à votre CFA ou votre groupe d'écoles.",
  },
};

export const PLATFORMS: PlatformSpec[] = [
  {
    id: "alex",
    index: "01 // TROUVER DES ENTREPRISES PARTENAIRES",
    name: "alex.io",
    domainLabel: "myalex.io",
    externalUrl: "https://myalex.io/",
    previewImageSrc: "/images/preview-myalex.png",
    previewImageAlt: "Aperçu en production du site myalex.io",
    category: "Acquisition d'entreprises partenaires & suivi relations entreprises",
    tagline:
      "Obtenir plus d'entreprises partenaires autour de vos campus sans prospection manuelle ni envois de masse.",
    cfaBenefit:
      "Permet à vos chargés de relations entreprises de générer un flux régulier d'entretiens avec des employeurs locaux prêts à accueillir des alternants.",
    keyOutcomes: [
      "+ d'entreprises partenaires locales",
      "Zéro relance en doublon",
      "Délivrabilité préservée",
      "Suivi clair des rendez-vous",
    ],
    modules: [
      {
        id: "sourcing",
        code: "01",
        title: "Repérage d'entreprises cibles",
        summary:
          "Identifiez en quelques minutes les entreprises correspondant à vos filières dans la zone géographique de votre CFA, avec leurs coordonnées professionnelles prêtes à l'emploi.",
        bullets: [
          "Ciblage précis par métier, secteur d'activité et rayon autour du campus",
          "Vérification automatique pour ne jamais importer deux fois la même entreprise",
          "Constitution continue d'un vivier propre d'employeurs potentiels pour vos promotions",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // SOURCING EMPLOYEURS",
        outcomes: [
          {
            beneficiary: "Chargé de relations entreprises",
            gain: "Fin des recherches manuelles",
            impact: "Listes d'entreprises locales prêtes à contacter en quelques clics",
          },
          {
            beneficiary: "Direction du CFA",
            gain: "Couverture territoriale complète",
            impact: "Aucun bassin d'emploi autour des campus n'est laissé de côté",
          },
          {
            beneficiary: "Équipe placement",
            gain: "Base toujours propre",
            impact: "Élimination automatique des contacts déjà sollicités ou en doublon",
          },
        ],
        journeySteps: [
          "Choisir filière et ville",
          "Collecter les entreprises",
          "Filtrer les doublons",
          "Lancer la prise de contact",
        ],
      },
      {
        id: "email-engine",
        code: "02",
        title: "Prise de contact naturelle sans spam",
        summary:
          "Vos messages partent directement depuis votre messagerie d'école à un rythme réaliste, sur les heures de bureau, pour arriver dans la boîte principale des décideurs.",
        bullets: [
          "Envois espacés naturellement pendant les horaires ouvrés avec pauses intégrées",
          "Protection automatique empêchant de solliciter deux fois la même adresse sur 30 jours",
          "Relances cohérentes dans le même fil de discussion pour maximiser le taux de réponse",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // PRISE DE CONTACT FIABLE",
        outcomes: [
          {
            beneficiary: "Image de l'établissement",
            gain: "Approche personnalisée",
            impact: "Les entreprises perçoivent un échange humain, jamais un envoi de masse",
          },
          {
            beneficiary: "Conseiller placement",
            gain: "Relances automatiques propres",
            impact: "Les suivis partent au bon moment sans oubli ni double sollicitation",
          },
          {
            beneficiary: "Messagerie de l'école",
            gain: "Réputation préservée",
            impact: "Cadencement maîtrisé et garde-fous pour éviter le classement en spam",
          },
        ],
        journeySteps: [
          "Personnaliser le message CFA",
          "Diffuser aux horaires ouvrés",
          "Relancer dans le même fil",
          "Recueillir les réponses",
        ],
      },
      {
        id: "omnicanal",
        code: "03",
        title: "Relances multicanal : appel, LinkedIn et présentation",
        summary:
          "Ne dépendez plus d'un seul canal : enchaînez e-mail, appel téléphonique en un clic, approche LinkedIn et page de présentation personnalisée pour convaincre plus vite.",
        bullets: [
          "Espace d'appel intégré avec fiche complète de l'entreprise sous les yeux pour phoning rapide",
          "Extension LinkedIn dédiée pour approcher directement dirigeants, RH et maîtres d'apprentissage",
          "Pages de présentation personnalisées et suivi mobile pour ne manquer aucune opportunité",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // CONVERSION EN RENDEZ-VOUS",
        outcomes: [
          {
            beneficiary: "Équipe commerciale CFA",
            gain: "Phoning ultra-rapide",
            impact: "Enchaînement fluide des appels sans ressaisie d'informations",
          },
          {
            beneficiary: "Décideurs entreprises",
            gain: "Expérience claire",
            impact: "Présentation dédiée à leur secteur et à leurs besoins en alternance",
          },
          {
            beneficiary: "Taux de placement",
            gain: "Plus de points de contact",
            impact: "Davantage d'entreprises répondent favorablement grâce au suivi multicanal",
          },
        ],
        journeySteps: [
          "Premier contact e-mail",
          "Approche LinkedIn ciblée",
          "Appel avec fiche décideur",
          "Envoi page dédiée",
        ],
      },
      {
        id: "qualification",
        code: "04",
        title: "Tri des réponses et focus sur les recruteurs chauds",
        summary:
          "La plateforme lit les retours des entreprises pour distinguer immédiatement les employeurs intéressés des refus, afin que votre équipe ne traite que les vrais rendez-vous.",
        bullets: [
          "Classement automatique des réponses positives à rappeler en priorité",
          "Retrait immédiat et propre des entreprises qui ne souhaitent pas recruter cette année",
          "Historique complet des échanges partagé pour toute l'équipe du CFA",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // GAIN DE TEMPS QUOTIDIEN",
        outcomes: [
          {
            beneficiary: "Chargé de placement",
            gain: "Zéro tri fastidieux",
            impact: "Concentration immédiate sur les entreprises prêtes à recevoir des CV",
          },
          {
            beneficiary: "Responsable d'équipe",
            gain: "Visibilité en temps réel",
            impact: "Suivi clair des entreprises contactées, intéressées et converties",
          },
          {
            beneficiary: "Alternants",
            gain: "Plus d'offres disponibles",
            impact: "Accès à des postes parfois non publiés sur les sites d'emploi classiques",
          },
        ],
        journeySteps: [
          "Réception des réponses",
          "Tri positif ou refus",
          "Rappel prioritaire",
          "Ouverture du poste au CFA",
        ],
      },
    ],
  },
  {
    id: "joe",
    index: "02 // STANDARDISER LES CV AUX COULEURS DE L'ÉCOLE",
    name: "Joe",
    domainLabel: "joe-rust.vercel.app",
    externalUrl: "https://joe-rust.vercel.app/",
    previewImageSrc: "/images/preview-joe.png",
    previewImageAlt: "Aperçu en production du site Joe",
    category: "Standardisation aux couleurs du CFA & mise en relation recruteurs",
    tagline:
      "Donner à chaque étudiant un CV irréprochable aux couleurs de votre école et accélérer sa mise en relation avec les entreprises.",
    cfaBenefit:
      "Supprime des heures de correction manuelle pour vos équipes tout en présentant aux entreprises partenaires des promotions homogènes, soignées et faciles à recruter.",
    keyOutcomes: [
      "CV 100 % aux couleurs de l'école",
      "Zéro retouche manuelle sur Word",
      "Étudiants mieux préparés",
      "Sélection rapide par les recruteurs",
    ],
    modules: [
      {
        id: "marque-blanche",
        code: "01",
        title: "Charte graphique école appliquée automatiquement",
        summary:
          "Chaque étudiant crée son profil et obtient un CV PDF A4 ainsi qu'une fiche web verrouillée, habillés instantanément avec le logo et les couleurs de votre établissement.",
        bullets: [
          "Fini les CV disparates ou cassés : la mise en page reste toujours nette et lisible",
          "Personnalisation complète à l'identité visuelle de votre CFA ou de chaque école du groupe",
          "Validation en un clic par vos conseillers avant tout envoi aux entreprises partenaires",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // IMAGE DE MARQUE ÉCOLE",
        outcomes: [
          {
            beneficiary: "Direction & communication",
            gain: "Identité respectée partout",
            impact: "Chaque CV diffusé à l'extérieur porte fièrement les couleurs du CFA",
          },
          {
            beneficiary: "Équipe pédagogique",
            gain: "Heures de travail économisées",
            impact: "Plus besoin de corriger les marges et polices sur des dizaines de fichiers Word",
          },
          {
            beneficiary: "Recruteurs partenaires",
            gain: "Lecture immédiate",
            impact: "Repérage instantané des informations clés sur chaque dossier reçu",
          },
        ],
        journeySteps: [
          "L'étudiant saisit son parcours",
          "Joe applique la charte école",
          "Le conseiller valide en 1 clic",
          "Le dossier est prêt à diffuser",
        ],
      },
      {
        id: "superprofil",
        code: "02",
        title: "Profils valorisés, vidéo courte et QR Code salon",
        summary:
          "Joe aide les étudiants à formuler leurs expériences de manière percutante, y ajoute une courte vidéo de présentation et génère un QR Code pour les salons.",
        bullets: [
          "Amélioration guidée des descriptions d'expériences et suppression des fautes d'orthographe",
          "Courte vidéo de présentation (10 à 30 secondes) pour humaniser le profil dès le premier coup d'œil",
          "QR Code personnel affiché sur téléphone lors des job-datings et forums de recrutement",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // IMPACT CANDIDAT",
        outcomes: [
          {
            beneficiary: "Étudiant / Alternant",
            gain: "Confiance et clarté",
            impact: "Même avec peu d'expérience, son parcours est présenté de façon professionnelle",
          },
          {
            beneficiary: "Entreprise partenaire",
            gain: "Découverte humaine rapide",
            impact: "La vidéo courte permet d'évaluer le savoir-être avant même l'entretien",
          },
          {
            beneficiary: "Salons & Job-datings",
            gain: "Zéro papier perdu",
            impact: "Le recruteur scanne le QR Code et accède aussitôt au dossier complet",
          },
        ],
        journeySteps: [
          "Reformulation des expériences",
          "Ajout du pitch vidéo",
          "Création du QR Code",
          "Partage direct en salon",
        ],
      },
      {
        id: "preparation",
        code: "03",
        title: "Préparation aux entretiens et candidatures ciblées",
        summary:
          "Avant de rencontrer une entreprise, l'étudiant s'entraîne sur les vraies questions que pose son CV et génère une accroche adaptée à l'offre visée.",
        bullets: [
          "Simulateur d'entretien : pose 3 questions ciblées sur les points sensibles du parcours",
          "Rédaction guidée d'un e-mail de candidature personnalisé à partir de la fiche de poste",
          "Suivi en temps réel des étudiants encore en recherche ou déjà placés",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // RÉUSSITE EN ENTRETIEN",
        outcomes: [
          {
            beneficiary: "Étudiant",
            gain: "Meilleur taux de transformation",
            impact: "Arrive préparé sur les questions pièges et avec une accroche pertinente",
          },
          {
            beneficiary: "Conseiller alternance",
            gain: "Moins d'échecs en entretien",
            impact: "Les candidats envoyés chez les partenaires sont mieux préparés",
          },
          {
            beneficiary: "Suivi de promotion",
            gain: "Visibilité immédiate",
            impact: "Repérage rapide des apprenants qui ont besoin d'un accompagnement renforcé",
          },
        ],
        journeySteps: [
          "Choisir une offre d'alternance",
          "S'entraîner sur ses points clés",
          "Générer son accroche mail",
          "Décrocher l'entretien",
        ],
      },
      {
        id: "book-cfa",
        code: "04",
        title: "Books de promotion et matching recruteur instantané",
        summary:
          "Regroupez les CV validés d'une promotion dans un catalogue en ligne dédié à vos partenaires, où chaque entreprise trouve immédiatement les bons profils.",
        bullets: [
          "Lien unique par promotion à envoyer à tout votre réseau d'entreprises partenaires",
          "Recherche intelligente : l'entreprise décrit son besoin et les étudiants les plus pertinents remontent en tête",
          "Suivi précis des consultations et organisation centralisée des entretiens",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // PLACEMENT ACCÉLÉRÉ",
        outcomes: [
          {
            beneficiary: "Entreprise partenaire",
            gain: "Gain de temps au recrutement",
            impact: "Décrit son poste et voit tout de suite les alternants les mieux adaptés",
          },
          {
            beneficiary: "Chargé de relations entreprises",
            gain: "Diffusion en un envoi",
            impact: "Plus besoin d'envoyer 25 pièces jointes par e-mail à chaque recruteur",
          },
          {
            beneficiary: "CFA",
            gain: "Taux de placement en hausse",
            impact: "Suivi concret de l'intérêt des partenaires et des entretiens planifiés",
          },
        ],
        journeySteps: [
          "Valider les profils de la promo",
          "Partager le Book aux partenaires",
          "Le recruteur saisit son besoin",
          "Planifier les entretiens",
        ],
      },
    ],
  },
];
