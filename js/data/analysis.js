(function () {
  'use strict';

  window.CEL = window.CEL || {};

  window.CEL.analysis = {
    profMessage: {
      quote: "« Je vous encourage donc à bien réviser tout votre programme, notamment les Coding techniques, les Design Pattern (encore une fois) sont particulièrement importants, Code Smells, Refactoring, et même jusqu'au dernier CM que l'on a fait ensemble en présentiel et qui portait sur les Tests. »",
      takeaways: [
        "Coding Techniques en #1 : Programmation défensive (Guards) vs Assertive (assert), gestion du null / Optional / @NotNull et classes immuables sont tombés dans quasi toutes les évaluations.",
        "Design Patterns (« encore une fois particulièrement importants ») : savoir les reconnaître (QCM/scénarios) ET en coder 5 sur papier sans IDE (Décorateur, État, Singleton Holder, Stratégie, Objet nul).",
        "Code Smells & Refactoring : sujet récurrent d'annales (ex. séquence complète Person → NameWrapper en 2024, origines & catalogue de base en 2025, préconditions Java en CC24).",
        "Tests Logiciels (dernier CM explicitement souligné) : déjà tombé à l'examen 2025 (Unité, Isolation/Reproductibilité/Atomicité, exécuter le moins de code possible) — à étendre à JUnit 5, Truth, Maven Surefire/Failsafe et Intégration."
      ]
    },

    examTrends: [
      {
        title: "Examen 2024-25 vs Examen 2025-26",
        badge: "Évolution du format",
        body: "L'examen 2024-25 portait sur un fil rouge unique autour de la classe Person (Programmation défensive sur setName + suite complète de 12 opérations de refactoring vers NameWrapper). L'examen 2025-26 est revenu à un format multi-sections couvrant 5 thèmes : Construction vs Évolution, Inconvénients UML & Stratégies d'attributs, Refactorings (origines + catalogue), Tests unitaires, et Patron État (Enum vs State sur Thread) + Réutilisation des patterns."
      },
      {
        title: "Les « Grands Classiques » qui retombent à l'identique",
        badge: "Forte récurrence",
        body: "Décorateur sur Character (ShieldDecorator ×3, SwordDecorator ×5) est tombé en CC 2023-24 ET CC 2025-26. Singleton (objectif + implémentation Holder) est tombé en CC 2023-24 ET CC 2024-25. Les classes immuables (final + private final + gardes + equals) sont tombées en CC 2024-25 ET CC 2025-26."
      },
      {
        title: "Ce que le prof attend sur papier",
        badge: "Méthode de rédaction",
        body: "Des définitions courtes et précises tirées mot pour mot du cours (ex. « Une unité est la plus petite partie testable d'un logiciel »), des justifications claires (pourquoi défensif sur méthode publique plutôt qu'assert), et du code Java propre sans oubli de mot-clé (final sur classe immuable, private constructor sur Singleton Holder, IllegalStateException sur Patron État)."
      }
    ],

    matrix: [
      {
        topic: "Design Patterns (Théorie + Code)",
        priority: "P0",
        budget: "55 min",
        cc2023: true,
        cc2024: true,
        exam2024: false,
        cc2025: true,
        exam2025: true,
        qcm: true,
        prof: true,
        details: "État (Exam 25, TD), Décorateur (CC 23 & CC 25), Singleton Holder (CC 23 & CC 24), Flyweight (CC 23, TD), + 10 autres patrons en CM/QCM. Savoir ce qui est réutilisable et comparer Enum vs État."
      },
      {
        topic: "Coding Techniques & Immutabilité",
        priority: "P0",
        budget: "30 min",
        cc2023: true,
        cc2024: true,
        exam2024: true,
        cc2025: true,
        exam2025: false,
        qcm: false,
        prof: true,
        details: "Défensive (Guards, méthodes publiques) vs Assertive (assert, méthodes privées), gestion null / @NotNull (analyse statique sans impact runtime) / Optional, recette classe immuable (final class, champs private final, gardes, nouvelle instance), Logging."
      },
      {
        topic: "Tests Logiciels & JUnit / Maven",
        priority: "P0",
        budget: "35 min",
        cc2023: false,
        cc2024: false,
        exam2024: false,
        cc2025: true,
        exam2025: true,
        qcm: false,
        prof: true,
        details: "Définition d'unité, Isolation/Reproductibilité/Atomicité, exécuter le moins de code possible, Given-When-Then, flux unique, JUnit 5 (@Test, @BeforeEach, @ParameterizedTest), Truth, intégration (Big Bang, Bottom-Up, Top-Down), Maven Surefire vs Failsafe."
      },
      {
        topic: "Refactorings (Catalogue, Préconditions, Séquences)",
        priority: "P1",
        budget: "25 min",
        cc2023: false,
        cc2024: true,
        exam2024: true,
        cc2025: false,
        exam2025: true,
        qcm: false,
        prof: true,
        details: "Opération vs Activité, 3 origines, opérations de base (classes/attributs/méthodes/intra/composites), préconditions Java (PushDown, PullUp, Delete, Move), 5 stratégies, transformation complète vers Wrapper ou Strategy."
      },
      {
        topic: "Code Smells (6 familles, 25 odeurs)",
        priority: "P1",
        budget: "15 min",
        cc2023: false,
        cc2024: false,
        exam2024: false,
        cc2025: false,
        exam2025: false,
        qcm: false,
        prof: true,
        details: "Sujet cité explicitement par le prof alors qu'il n'était pas dans les 2 derniers partiels : forte probabilité cette année ! Savoir identifier le smell sur un extrait Java, sa famille et le principe violé (SRP, Déméter, Liskov, YAGNI)."
      },
      {
        topic: "Intro, Mapping UML & Évolution",
        priority: "P2",
        budget: "20 min",
        cc2023: true,
        cc2024: true,
        exam2024: true,
        cc2025: false,
        exam2025: true,
        qcm: false,
        prof: false,
        details: "Construction vs Mise en œuvre vs Évolution, 2 inconvénients UML + stratégie d'implémentation, 3 approches attributs (Naïve/Getter-Setter/Wrapper), intégrité référentielle 1-1, 4 types de maintenance (%) et 8 Lois de Lehman."
      }
    ],

    plan: [
      {
        id: "bloc-1",
        order: 1,
        title: "Coding Techniques & Immutabilité",
        durationMin: 30,
        timeRange: "0h00 → 0h30",
        priority: "P0",
        objective: "Maîtriser Guards vs Assertions, gestion du null et la recette exacte d'une classe immuable.",
        tasks: [
          "Lire la fiche Coding Techniques (20 min) : tableau comparatif Guards vs Assertions, Optional, @NotNull, Logging.",
          "Mémoriser les 5 étapes d'une classe immuable (final, champs private final, gardes, copie/nouvelle instance, equals).",
          "Faire la série de 10 QCM filtrée « Coding Techniques » (10 min)."
        ],
        cta: { label: "Ouvrir Coding Techniques", route: "cours", filter: "coding" },
        cta2: { label: "QCM Coding Techniques", route: "qcm", filter: "Coding Techniques" }
      },
      {
        id: "bloc-2",
        order: 2,
        title: "Les 14 Design Patterns (5 à coder + 9 à reconnaître)",
        durationMin: 55,
        timeRange: "0h30 → 1h25",
        priority: "P0",
        objective: "Savoir coder les 5 patrons incontournables sur papier et distinguer instantanément les 14 du cours.",
        tasks: [
          "Revoir la théorie GoF (6 éléments, réutilisabilité) + tableau « Point de variabilité → Patron » (5 min).",
          "Étudier code Java + UML des 5 patrons P0 à savoir coder : Décorateur, État (Enum vs State), Singleton (Holder), Stratégie, Objet nul (25 min).",
          "Parcourir les 9 autres patrons (Composite, Itérateur externe/interne/modCount, Commande, 4 Proxy, Template Method/Hook, Façade, Flyweight, Factory Method, Abstract Factory) (15 min).",
          "Enchaîner 18 QCM + 18 Flashcards Design Patterns (10 min)."
        ],
        cta: { label: "Explorer les 14 Patrons", route: "patterns" },
        cta2: { label: "QCM Design Patterns", route: "qcm", filter: "Design Patterns" }
      },
      {
        id: "bloc-3",
        order: 3,
        title: "Pause active & Appropriation Fiche A4 R/V",
        durationMin: 10,
        timeRange: "1h25 → 1h35",
        priority: "P1",
        objective: "Souffler 5 min puis vérifier que la Fiche A4 Recto-Verso est prête et imprimée.",
        tasks: [
          "Ouvrir l'onglet « Fiche A4 R/V », repérer où se trouve chaque snippet pour gagner du temps le jour J.",
          "Imprimer en Recto-Verso (ou exporter en PDF prêt à imprimer)."
        ],
        cta: { label: "Préparer la Fiche A4 R/V", route: "fiche-a4" }
      },
      {
        id: "bloc-4",
        order: 4,
        title: "Code Smells (6 familles) & Refactorings",
        durationMin: 40,
        timeRange: "1h35 → 2h15",
        priority: "P1",
        objective: "Repérer les 25 smells par famille/principe violé et maîtriser les préconditions et séquences de refactoring.",
        tasks: [
          "Parcourir la matrice des 6 familles de Code Smells (15 min) : retenir les couples Smell ↔ Principe violé ↔ Refactoring.",
          "Réviser le module Refactorings (15 min) : catalogue de base, préconditions Java de PushDown/PullUp/Delete, séquence Person → NameWrapper et Client → WriteStrategy.",
          "Tester ses réflexes sur les QCM Code Smells & Refactorings (10 min)."
        ],
        cta: { label: "Fiche Code Smells", route: "cours", filter: "smells" },
        cta2: { label: "Fiche Refactorings", route: "cours", filter: "refactorings" }
      },
      {
        id: "bloc-5",
        order: 5,
        title: "Tests Logiciels (Dernier CM en présentiel)",
        durationMin: 35,
        timeRange: "2h15 → 2h50",
        priority: "P0",
        objective: "Verrouiller définitions d'examen, écriture JUnit 5, Truth, stratégies d'intégration et Maven.",
        tasks: [
          "Lire la fiche Tests Logiciels (20 min) : Unité, 3 propriétés (Isolation, Reproductibilité, Atomicité), flux unique, Given-When-Then, @BeforeEach / @ParameterizedTest, Truth, Surefire vs Failsafe, Bottom-Up vs Top-Down.",
          "Faire les 8 QCM + 10 Flashcards Tests Logiciels (15 min)."
        ],
        cta: { label: "Fiche Tests Logiciels", route: "cours", filter: "tests" },
        cta2: { label: "QCM Tests", route: "qcm", filter: "Tests Logiciels" }
      },
      {
        id: "bloc-6",
        order: 6,
        title: "Intro, Mapping UML & Évolution Logicielle",
        durationMin: 20,
        timeRange: "2h50 → 3h10",
        priority: "P2",
        objective: "Sécuriser les questions de cours faciles (definitions SWEBOK, UML, 4 maintenances, lois de Lehman).",
        tasks: [
          "Parcourir la fiche Intro, UML & Évolution (15 min) : Construction vs Mise en œuvre vs Évolution, 2 inconvénients UML, 3 approches attributs, intégrité 1-1, 4 maintenances (%) et 8 Lois de Lehman.",
          "Faire les 4 QCM + 6 Flashcards de ce bloc (5 min)."
        ],
        cta: { label: "Fiche Intro & Évolution", route: "cours", filter: "intro_evolution" }
      },
      {
        id: "bloc-7",
        order: 7,
        title: "Partiel Blanc chronométré (Conditions réelles)",
        durationMin: 40,
        timeRange: "3h10 → 3h50",
        priority: "P0",
        objective: "Rédiger les réponses clés sans regarder le cours (en utilisant uniquement sa Fiche A4) et s'auto-noter sur 20.",
        tasks: [
          "Lancer le chrono de l'onglet Partiel Blanc.",
          "Traiter en priorité les exercices de code (Classe immuable Price, Décorateur, État, Singleton Holder, JUnit 5) et comparer avec la correction détaillée + barème."
        ],
        cta: { label: "Passer le Partiel Blanc", route: "partiel" }
      },
      {
        id: "bloc-8",
        order: 8,
        title: "Bouclage ciblé sur les lacunes",
        durationMin: 10,
        timeRange: "3h50 → 4h00",
        priority: "P0",
        objective: "Éliminer les derniers angles morts identifiés au QCM et aux Flashcards.",
        tasks: [
          "Relancer uniquement les questions QCM ratées (« Mode Erreurs uniquement »).",
          "Réviser les Flashcards marquées « À revoir »."
        ],
        cta: { label: "Revoir mes erreurs QCM", route: "qcm" },
        cta2: { label: "Flashcards à revoir", route: "flashcards" }
      }
    ]
  };
})();
