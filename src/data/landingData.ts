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
  brandSublabel: string;
  footerBrandLabel: string;
  navPlatformLabel: string;
  navCapabilityLabel: string;
  navAgreementLabel: string;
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
  showcaseIndex: string;
  showcaseHeading: string;
  showcaseIntro: string;
  platformIds: ("alex" | "joe")[];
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
    brandSublabel: "alex.io / Joe — CFA & Écoles",
    footerBrandLabel: "alex.io & Joe",
    navPlatformLabel: "Plateformes",
    navCapabilityLabel: "Approche",
    navAgreementLabel: "Accord",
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
    showcaseIndex: "CE QUE VOUS DÉPLOYEZ // DEUX PLATEFORMES EN PRODUCTION",
    showcaseHeading:
      "Plus d'entreprises partenaires et des étudiants mieux placés.",
    showcaseIntro:
      "Consultez l'aperçu en ligne de chaque plateforme et découvrez concrètement ce qu'apportent alex.io et Joe à vos équipes relations entreprises, à vos conseillers, à vos alternants et aux recruteurs partenaires.",
    platformIds: ["alex", "joe"],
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
    roleTitle:
      "Partenariats Écoles & CFA — Déploiement de la plateforme Joe",
    brandSublabel: "Joe — Conciergerie CV & Placement CFA",
    footerBrandLabel: "Joe — Conciergerie CV & Placement CFA",
    navPlatformLabel: "La plateforme",
    navCapabilityLabel: "Bénéfices",
    navAgreementLabel: "Déploiement",
    indexLabel: "CONCIERGERIE CV & PLACEMENT CFA // PLATEFORME JOE",
    headline:
      "Des CV standardisés aux couleurs de votre école. Un placement étudiant accéléré.",
    subheadline:
      "Joe permet aux CFA et établissements d'enseignement supérieur de transformer chaque CV étudiant en profil homogène, vérifié et habillé à l'identité visuelle de l'école — pour gagner du temps en interne et convaincre plus vite les entreprises partenaires.",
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
        label: "Image d'établissement",
        value: "100 % Marque Blanche",
        detail: "Logo, couleurs et style de CV de chaque école appliqués automatiquement",
      },
      {
        label: "Équipes pédagogiques",
        value: "Zéro retouche manuelle",
        detail: "Validation en un clic et diffusion instantanée par promotion",
      },
      {
        label: "Recruteurs & étudiants",
        value: "Entretiens accélérés",
        detail: "Books de promotion intelligents, pitch vidéo, QR Code et coaching entretien",
      },
    ],
    showcaseIndex: "DÉCOUVRIR JOE // PLATEFORME EN PRODUCTION POUR LES CFA",
    showcaseHeading:
      "Chaque bénéfice concret pour votre CFA, vos étudiants et vos recruteurs.",
    showcaseIntro:
      "Explorez l'aperçu en ligne de Joe et parcourez les cinq volets opérationnels qui transforment la qualité de vos candidatures et la vitesse de placement de vos promotions.",
    platformIds: ["joe"],
    capabilityIndex: "02 // BÉNÉFICES PAR ACTEUR DE L'ÉTABLISSEMENT",
    capabilityHeading:
      "Un impact mesurable pour chaque maillon de la chaîne de placement.",
    capabilityIntro:
      "Joe a été conçu autour des contraintes réelles d'un CFA : préserver l'exigence de l'image de marque auprès des employeurs, supprimer les tâches répétitives des conseillers et rendre chaque alternant immédiatement opérationnel face aux recruteurs.",
    capabilityPoints: [
      {
        index: "01",
        title: "Direction & Réseau d'écoles : une image homogène multi-marques",
        description:
          "Que vous pilotiez un CFA unique ou un groupe regroupant plusieurs écoles, chaque établissement dispose de son logo, de sa couleur dominante et de son propre gabarit de CV verrouillé.",
      },
      {
        index: "02",
        title: "Relations Entreprises : des heures économisées chaque semaine",
        description:
          "Plus besoin de corriger les marges, polices et fautes d'orthographe sur des dizaines de fichiers Word. Vous validez les profils en un clic et partagez un lien unique de promotion à vos partenaires.",
      },
      {
        index: "03",
        title: "Étudiants & Alternants : des candidatures plus convaincantes",
        description:
          "Chaque apprenant bénéficie d'une reformulation claire de ses expériences, d'un pitch vidéo court, d'un QR Code pour les salons, d'un simulateur d'entretien et d'accroches e-mail ciblées.",
      },
      {
        index: "04",
        title: "Entreprises Partenaires : un recrutement direct sans friction",
        description:
          "Le recruteur consulte un book de promotion propre, saisit son besoin en langage naturel et voit remonter aussitôt les alternants les plus pertinents, avec demande d'entretien en un clic.",
      },
    ],
    agreementIndex: "03 // MODALITÉS DE DÉPLOIEMENT ÉTABLISSEMENT",
    agreementHeading: "Une mise en place clé en main à l'image de votre école.",
    agreementLead:
      "Joe s'adapte à l'organisation de votre CFA — d'une promotion pilote jusqu'au déploiement multi-écoles et multi-campus — avec un paramétrage rapide de vos marques et promotions.",
    agreementOptions: [
      {
        code: "MARQUE BLANCHE",
        title: "Configuration aux couleurs de vos écoles",
        description:
          "Intégration de vos logos, palettes graphiques, modèles typographiques A4 et fiches web pour que chaque CV reflète fidèlement votre établissement.",
      },
      {
        code: "GESTION PROMOTIONS",
        title: "Espace Administration CFA & Portail Étudiant",
        description:
          "Suivi en temps réel des étudiants prêts à être placés, des demandes d'entretiens entreprises en attente et des profils déjà recrutés.",
      },
      {
        code: "PILOTE & DÉMO",
        title: "Démonstration personnalisée sur vos filières",
        description:
          "Présentation en direct avec Alexis Menouret pour tester Joe sur un cas concret de votre établissement et définir la formule adaptée à vos effectifs.",
      },
    ],
    contactHeading: "Planifier une démonstration de Joe pour votre CFA.",
    contactSubcopy:
      "Contactez Alexis Menouret directement par téléphone ou par e-mail pour voir Joe en action aux couleurs de votre établissement.",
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
    index: "01 // CONCIERGERIE CV & PLACEMENT CFA",
    name: "Joe",
    domainLabel: "joe-rust.vercel.app",
    externalUrl: "https://joe-rust.vercel.app/",
    previewImageSrc: "/images/preview-joe.png",
    previewImageAlt: "Aperçu en production du site Joe",
    category: "Standardisation aux couleurs du CFA & accélération du placement",
    tagline:
      "Donner à chaque étudiant un CV irréprochable aux couleurs de votre école et accélérer sa mise en relation avec les entreprises.",
    cfaBenefit:
      "Supprime des heures de correction manuelle pour vos équipes tout en présentant aux entreprises partenaires des promotions homogènes, soignées et faciles à recruter.",
    keyOutcomes: [
      "CV 100 % aux couleurs de l'école",
      "Zéro retouche manuelle sur Word",
      "Étudiants préparés aux entretiens",
      "Matching instantané recruteurs",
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
          "Gestion multi-écoles : chaque marque du CFA applique son logo, sa couleur principale et son style de CV",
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
          "Simulateur d'entretien : pose des questions ciblées sur les points sensibles du parcours",
          "Rédaction guidée d'un e-mail de candidature personnalisé à partir de la fiche de poste",
          "Gestion simple par l'étudiant de sa disponibilité (en recherche ou déjà placé)",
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
      {
        id: "pilotage-cfa",
        code: "05",
        title: "Pilotage CFA multi-écoles et suivi des entretiens",
        summary:
          "Un espace d'administration dédié permet à votre équipe de superviser les promotions, d'approuver les profils et de suivre chaque demande d'entretien en un coup d'œil.",
        bullets: [
          "Tableau de bord centralisant talents prêts, promotions actives et demandes d'entretiens en attente",
          "Gestion multi-marques permettant de piloter plusieurs écoles depuis une même interface",
          "Suivi continu du passage de chaque étudiant du statut en recherche au statut placé",
        ],
        outcomeHeader: "BÉNÉFICES UTILISATEUR // PILOTAGE DIRECTION",
        outcomes: [
          {
            beneficiary: "Directeur de CFA",
            gain: "Vision claire des placements",
            impact: "Indicateurs immédiats par école et par promotion sur l'avancement des placements",
          },
          {
            beneficiary: "Conseiller placement",
            gain: "Réactivité maximale",
            impact: "Aucune demande d'entretien d'une entreprise partenaire ne reste en attente",
          },
          {
            beneficiary: "Équipe administrative",
            gain: "Données structurées",
            impact: "Fini les tableaux manuels dispersés pour suivre qui est prêt ou placé",
          },
        ],
        journeySteps: [
          "Paramétrer écoles et promos",
          "Inviter les étudiants",
          "Suivre les demandes d'entretien",
          "Mesurer les placements",
        ],
      },
    ],
  },
];
