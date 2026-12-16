(function () {
  'use strict';

  window.CEL = window.CEL || {};

  window.CEL.qcm = [
    // ==================== DESIGN PATTERNS (18) ====================
    {
      id: "q-dp-1",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "QCM Officiel 1.8 + CC 2023/2025",
      question: "Vous souhaitez ajouter dynamiquement et de manière transparente des responsabilités (ex. bouclier, épée) à des objets individuels sans affecter les autres instances ni créer une explosion de sous-classes. Quel patron utilisez-vous ?",
      choices: ["Décorateur", "Proxy", "Visiteur", "Stratégie"],
      answer: 0,
      explanation: "Le patron Décorateur enveloppe un composant via une interface commune pour lui ajouter dynamiquement des responsabilités à l'exécution."
    },
    {
      id: "q-dp-2",
      category: "Design Patterns",
      difficulty: "Piège Exam",
      source: "CC 2023 & CC 2025",
      question: "Pour appliquer le patron Décorateur à une classe concrète existante `Character`, pourquoi les décorateurs ne doivent-ils PAS hériter directement de `Character` ?",
      choices: [
        "Parce que Java interdit l'héritage simple de classes concrètes",
        "Parce que les décorateurs hériteraient des attributs d'état de Character (vie, force) au lieu de simplement déléguer via une interface commune",
        "Parce que le patron Décorateur exige obligatoirement un Singleton",
        "Parce qu'une classe abstraite empêche le polymorphisme"
      ],
      answer: 1,
      explanation: "Corrigé officiel CC 2023/2025 : le Décorateur a besoin d'une interface ou classe abstraite Component commune. S'il héritait de la classe concrète Character, il dupliquerait inutilement ses champs."
    },
    {
      id: "q-dp-3",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "Examen 2025-26",
      question: "Dans l'implémentation d'une machine à états (ex. `Thread`), quel est le principal inconvénient de l'approche par énumération par rapport au patron État ?",
      choices: [
        "L'énumération est plus lente à l'exécution que des appels polymorphiques",
        "L'énumération est moins maintenable et difficile à étendre car la logique de chaque état est dispersée dans des conditionnelles",
        "L'énumération ne permet pas de lever IllegalStateException",
        "L'énumération consomme plus de classes dans le projet"
      ],
      answer: 1,
      explanation: "Corrigé Examen 2025-26 : l'utilisation d'une énumération est plus rapide, mais moins maintenable et difficile à étendre. Le patron État regroupe tout le code d'un état dans une même classe."
    },
    {
      id: "q-dp-4",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "CM 4.1 + CC 2024-25",
      question: "Quelle implémentation Java du patron Singleton garantit à la fois une initialisation paresseuse (lazy) et la sûreté en contexte multithread sans `synchronized` sur `getInstance()` ?",
      choices: [
        "Un champ public non final initialisé dans un bloc if (instance == null)",
        "L'idiome Holder (classe interne statique privée portant static final INSTANCE)",
        "Déclarer uniquement un constructeur public et des méthodes static",
        "Utiliser une énumération sans constructeur privé"
      ],
      answer: 1,
      explanation: "CM 4.1 p. 10 & CC 2024-25 : la classe porteuse `private static class Holder { public static final System instance = new System(); }` assure initialisation paresseuse et thread-safety."
    },
    {
      id: "q-dp-5",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "CM 4.1 p. 5",
      question: "Lequel de ces énoncés est un INCONVÉNIENT du patron Singleton vu en cours ?",
      choices: [
        "Il augmente le nombre de noms dans l'espace global",
        "Il empêche de faire varier le nombre d'instances",
        "Il enfreint le principe de responsabilité unique (SRP) et réduit la testabilité des clients",
        "Il oblige à utiliser une classe abstraite"
      ],
      answer: 2,
      explanation: "CM 4.1 p. 5 : 4 inconvénients du Singleton — enfreint SRP, peut masquer une mauvaise conception, problème en multithread (version naïve), réduit la contrôlabilité/testabilité des clients."
    },
    {
      id: "q-dp-6",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "Examen 2025-26",
      question: "Un des objectifs des patrons de conception est d'améliorer la réutilisation. Qu'est-ce qui est réellement RÉUTILISABLE dans un patron de conception ?",
      choices: [
        "Uniquement des fichiers .jar compilés prêts à importer",
        "La connaissance, l'expérience de développeurs expérimentés et la logique/stratégie derrière la solution",
        "Une hiérarchie figée de classes Java générée automatiquement",
        "Les identifiants exacts de classes et d'attributs"
      ],
      answer: 1,
      explanation: "Corrigé Examen 2025-26 : essentiellement la connaissance, l'expérience de développeurs expérimentés, la logique derrière la solution et la stratégie utilisée pour résoudre un problème récurrent."
    },
    {
      id: "q-dp-7",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "CM 2.2 p. 13-15",
      question: "Parmi les 6 éléments de description d'un patron de conception, quel est le PREMIER élément que l'on examine, et quelle règle concerne son auteur ?",
      choices: [
        "Le Nom ; l'auteur est toujours l'inventeur du patron",
        "Le Problème ; l'auteur d'un patron est rarement son inventeur",
        "La Solution ; les patrons sont directement du code source réutilisable",
        "Les Forces ; elles ne sont jamais contradictoires"
      ],
      answer: 1,
      explanation: "CM 2.2 p. 13-15 : le Problème est le premier élément examiné ; les Forces peuvent entrer en contradiction ; les patrons sont de la documentation (pas du code) ; l'auteur est rarement l'inventeur."
    },
    {
      id: "q-dp-8",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "QCM Officiel 1.21 + CM 4.2",
      question: "Vous devez permettre à une classe `SortedList` de changer d'algorithme de tri (`BubbleSort`, `QuickSort`, `MergeSort`) dynamiquement à l'exécution. Quel patron appliquer ?",
      choices: ["Template Method", "Stratégie", "État", "Fabrique abstraite"],
      answer: 1,
      explanation: "Le patron Stratégie encapsule une famille d'algorithmes interchangeables. Exemples JDK du cours : `java.util.Comparator` et `HttpServlet`."
    },
    {
      id: "q-dp-9",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "CM 4.3 + Refactorings p. 34",
      question: "Un service possède une dépendance facultative vers un `Log`. Pour éviter de répéter `if (log != null)` partout, on crée `NullLog implements Log` dont les méthodes ne font rien. Quel patron est-ce, et de quel recueil provient-il ?",
      choices: [
        "Objet nul (Null Object) — patron hors GoF (Woolf / Henney)",
        "Objet nul (Null Object) — l'un des 23 patrons du GoF de 1994",
        "Proxy virtuel — GoF Structure",
        "Médiateur — GoF Comportement"
      ],
      answer: 0,
      explanation: "Null Object est un patron hors GoF (Bobby Woolf 1996, Kevlin Henney 2003). Exemple OpenJDK du cours : `Collections.emptyList()` (`EmptyList`)."
    },
    {
      id: "q-dp-10",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "QCM Officiel 1.11 + CC 2023",
      question: "Une application manipule des millions de petits objets (ex. caractères d'un texte, bases ADN, cache de `java.lang.Integer.valueOf`). Quel patron permet de réduire la mémoire en externalisant certaines données ?",
      choices: ["Prototype", "Poids-mouche (Flyweight)", "Composite", "Builder"],
      answer: 1,
      explanation: "Flyweight (Poids-mouche) partage les instances via une fabrique et externalise l'état extrinsèque (ex. position, police) passé en paramètre."
    },
    {
      id: "q-dp-11",
      category: "Design Patterns",
      difficulty: "Piège Exam",
      source: "CM 4.5 p. 7",
      question: "Dans le patron Composite, quel est l'inconvénient de déclarer `add(Component)` et `remove(Component)` directement dans l'interface `Component` plutôt que dans `Composite` ?",
      choices: [
        "Le client ne peut plus traiter uniformément feuilles et composites",
        "Cela oblige le client à faire un cast avant chaque ajout",
        "Cela crée un risque d'erreur à l'exécution si add/remove est appelé sur une feuille (Leaf)",
        "Le Composite ne peut plus contenir d'autres Composites"
      ],
      answer: 2,
      explanation: "CM 4.5 p. 7 : les placer dans Component offre une uniformité totale mais risque une erreur si appelées sur un objet qui n'est pas un Composite ; les placer dans Composite oblige à vérifier le type au préalable."
    },
    {
      id: "q-dp-12",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "CM 5.1 p. 9-11",
      question: "En Java, comment le JCF détecte-t-il qu'une collection a été modifiée pendant qu'un itérateur externe la parcourt ?",
      choices: [
        "Il clone automatiquement toute la collection à la création de l'itérateur",
        "Chaque collection maintient un compteur `modCount` que l'itérateur copie et compare avant chaque itération",
        "Il verrouille la collection par un Singleton global",
        "Il utilise obligatoirement un itérateur interne"
      ],
      answer: 1,
      explanation: "CM 5.1 p. 11 : le mécanisme `modCount` permet aux itérateurs de vérifier avant chaque étape que la collection n'a pas subi de modification concurrente."
    },
    {
      id: "q-dp-13",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "QCM Officiel 1.6 + CM 5.3",
      question: "Quel patron permet de paramétrer des objets par une action, de découpler l'émetteur (`Invoker`) du destinataire (`Receiver`) et de supporter `Undo / Redo` ou les `Macro` ?",
      choices: ["Commande (Command)", "Façade", "Chaîne de responsabilité", "Observer"],
      answer: 0,
      explanation: "Le patron Commande encapsule une requête sous forme d'objet (`execute()`). Exemples du cours : `Runnable` / `Executor`, classe `Macro` avec lambdas Java 8, et `TestCase` dans JUnit."
    },
    {
      id: "q-dp-14",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "CM 5.4 p. 4-5",
      question: "Lequel de ces 4 types NE fait PAS partie des 4 variantes du patron Proxy présentées dans le cours ?",
      choices: [
        "Proxy distant (ex. Java RMI Stub/Skeleton)",
        "Proxy virtuel (création paresseuse d'objets coûteux)",
        "Proxy de protection (contrôle d'accès)",
        "Proxy adaptateur de famille de produits"
      ],
      answer: 3,
      explanation: "CM 5.4 p. 4 : les 4 types sont Proxy distant, Proxy virtuel, Proxy de protection et Références intelligentes (smart pointers)."
    },
    {
      id: "q-dp-15",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "QCM Officiel 1.22 + CM 5.5",
      question: "Quel patron définit le squelette d'un algorithme dans une classe abstraite (`openDocument()`) et autorise l'extension des sous-classes uniquement via des méthodes « crochet » (hooks, ex. préfixées `do-`) ?",
      choices: ["Stratégie", "Méthode patron (Template Method)", "Façade", "Pont"],
      answer: 1,
      explanation: "Template Method fixe la structure de l'algorithme dans la super-classe et délègue des étapes précises à des méthodes crochets redéfinies dans les sous-classes."
    },
    {
      id: "q-dp-16",
      category: "Design Patterns",
      difficulty: "Piège Exam",
      source: "CM 5.6 p. 5",
      question: "Quelle limite du patron Façade est explicitement soulignée dans les diapositives du cours ?",
      choices: [
        "La Façade augmente le couplage entre les clients et toutes les classes internes",
        "La Façade seule ne peut pas empêcher les clients d'accéder directement aux classes d'implémentation du sous-système",
        "La Façade est réservée uniquement à la création d'objets",
        "La Façade interdit l'usage de classes abstraites"
      ],
      answer: 1,
      explanation: "CM 5.6 p. 5 : la Façade simplifie l'accès et réduit le couplage, mais seule elle n'empêche pas les clients d'accéder directement au sous-système."
    },
    {
      id: "q-dp-17",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "QCM Officiel 1.1 & 1.10 + CM 5.7/5.8",
      question: "Quelle est la différence principale entre Méthode de fabrication (Factory Method) et Fabrique abstraite (Abstract Factory) ?",
      choices: [
        "Factory Method délègue la création d'un objet aux sous-classes (héritage) ; Abstract Factory crée des familles d'objets cohérents via une interface dédiée",
        "Factory Method est un patron de structure et Abstract Factory un patron de comportement",
        "Abstract Factory ne crée qu'une seule instance globale dans tout le programme",
        "Factory Method interdit toute paramétrisation"
      ],
      answer: 0,
      explanation: "Factory Method laisse les sous-classes spécifier la classe concrète d'un produit ; Abstract Factory fournit une interface pour créer toute une famille de produits liés sans mélanger les familles."
    },
    {
      id: "q-dp-18",
      category: "Design Patterns",
      difficulty: "Classique",
      source: "QCM Officiel 1.2, 1.3, 1.15, 1.23",
      question: "Parmi ces associations Problème → Patron GoF (issues du QCM officiel du cours), laquelle est INCORRECTE ?",
      choices: [
        "Convertir l'interface d'une classe existante → Adaptateur",
        "Sauvegarder/restaurer un instantané d'état sans rompre l'encapsulation → Memento",
        "Définir de nouvelles opérations sur des objets de classes différentes sans les modifier → Visiteur",
        "Notifier plusieurs objets sans connaître leur identité → Monteur (Builder)"
      ],
      answer: 3,
      explanation: "Notifier sans couplage = Observateur (Observer). Le Monteur (Builder) sépare la construction d'un objet complexe de sa représentation."
    },

    // ==================== CODING TECHNIQUES (10) ====================
    {
      id: "q-ct-1",
      category: "Coding Techniques",
      difficulty: "Classique",
      source: "CM 2.1 p. 7 + Exam 2024",
      question: "Dans quel contexte doit-on privilégier une GARDE (programmation défensive) plutôt qu'une ASSERTION (programmation assertive) ?",
      choices: [
        "Dans une méthode privée pour vérifier des situations impossibles",
        "Dans une méthode publique, face à des entrées invalides possibles venant de clients non maîtrisés",
        "Uniquement lorsque le compilateur interdit les exceptions",
        "Quand on souhaite pouvoir désactiver la vérification en production avec -da"
      ],
      answer: 1,
      explanation: "Une méthode publique ne maîtrise pas ses appelants : une garde lève une exception exploitable par le client et reste toujours active à l'exécution, contrairement à une assertion."
    },
    {
      id: "q-ct-2",
      category: "Coding Techniques",
      difficulty: "Piège Exam",
      source: "CM 2.1 p. 3 & 7",
      question: "Que se passe-t-il en Java si l'on lance simplement `java Main` (sans `-ea`) alors qu'une condition `assert x != 0;` est fausse ?",
      choices: [
        "Le programme lève immédiatement une AssertionError et s'arrête",
        "Le bloc catch(Exception e) intercepte l'AssertionError",
        "L'assertion n'est tout simplement pas évaluée car les assertions sont désactivées par défaut",
        "Le compilateur refuse de compiler Main.java"
      ],
      answer: 2,
      explanation: "Les assertions Java sont désactivées par défaut ; il faut `-ea` (`-enableassertions`) pour les activer. De plus, AssertionError hérite de Error et n'est donc pas capturée par `catch (Exception)`."
    },
    {
      id: "q-ct-3",
      category: "Coding Techniques",
      difficulty: "Piège Exam",
      source: "CC 2023 Q1.5 & CC 2025 Q1.8",
      question: "Quel est l'impact de l'annotation `@NotNull` (ou `@Nonnull`) sur l'exécution à runtime d'une méthode Java ?",
      choices: [
        "Elle lance automatiquement une NullPointerException si l'argument est null",
        "Elle transforme le paramètre en Optional<T>",
        "Aucun impact sur l'exécution : elle sert uniquement aux outils d'analyse statique, IDE et documentation",
        "Elle désactive la vérification par le ramasse-miettes"
      ],
      answer: 2,
      explanation: "Question tombée en CC 2023 et CC 2025 : `@Nonnull`/`@NotNull` aide l'analyse statique (SpotBugs, NullAway, IDE) à la compilation/édition, mais n'a aucun effet à l'exécution."
    },
    {
      id: "q-ct-4",
      category: "Coding Techniques",
      difficulty: "Classique",
      source: "CM 2.1 p. 11",
      question: "Laquelle de ces expressions Java risque de provoquer une `NullPointerException` si `str` vaut `null` ?",
      choices: [
        "\"end\".equals(str)",
        "Objects.equals(str, \"end\")",
        "StringUtils.equals(str, \"end\")",
        "str.equals(\"end\")"
      ],
      answer: 3,
      explanation: "`str.equals(\"end\")` appelle une méthode sur une référence potentiellement nulle. Les trois autres retournent simplement `false`."
    },
    {
      id: "q-ct-5",
      category: "Coding Techniques",
      difficulty: "Classique",
      source: "CM 2.1 p. 15",
      question: "Que retourne `Optional.of(null)` en Java ?",
      choices: [
        "Un Optional vide (Optional.empty())",
        "Une NullPointerException immédiate",
        "La valeur null",
        "Une IllegalStateException"
      ],
      answer: 1,
      explanation: "`Optional.of(t)` lève `NullPointerException` si `t` est null. Il faut utiliser `Optional.ofNullable(t)` si `t` peut être null."
    },
    {
      id: "q-ct-6",
      category: "Coding Techniques",
      difficulty: "Classique",
      source: "CC 2024 Q2 & CC 2025 Q1",
      question: "Quelles conditions sont OBLIGATOIRES en Java pour garantir qu'une classe comme `ImmutableRGB` est immuable ?",
      choices: [
        "Classe public, champs protected, méthodes retournant void",
        "Classe déclarée `final`, tous les champs non transitoires `private final`, aucune méthode modificatrice (toute opération renvoie une nouvelle instance)",
        "Uniquement des champs static et un constructeur vide",
        "Implémenter l'interface Cloneable"
      ],
      answer: 1,
      explanation: "Corrigé CC 2024/2025 + TD 3.2 : `final class` (empêche l'héritage et la redéfinition) + champs `private final` + pas de mutateurs (retourner une nouvelle instance)."
    },
    {
      id: "q-ct-7",
      category: "Coding Techniques",
      difficulty: "Classique",
      source: "TD 3.2.1",
      question: "Pourquoi ne doit-on jamais utiliser un objet mutable comme clé d'une `Map` (ex. `HashMap`) ?",
      choices: [
        "Java refuse de compiler une Map avec un type mutable",
        "Si la clé est modifiée après insertion, son hashCode/equals change et la valeur associée peut devenir introuvable (comportement inattendu)",
        "Les objets mutables consomment plus de mémoire que les immuables",
        "Une Map n'accepte que des String ou Integer"
      ],
      answer: 1,
      explanation: "TD 3.2.1 : utiliser un objet mutable comme clé de Map entraîne un comportement inattendu si son état (et donc son hashCode/equals) est modifié."
    },
    {
      id: "q-ct-8",
      category: "Coding Techniques",
      difficulty: "Classique",
      source: "CM 2.1 p. 18-19",
      question: "Dans l'API `java.util.logging` (JDK), quel niveau correspond aux erreurs critiques qui contraignent l'application à s'arrêter (équivalent de `FATAL` en Log4j) ?",
      choices: ["FINEST", "INFO", "WARNING", "SEVERE"],
      answer: 3,
      explanation: "CM 2.1 p. 18-19 : Hiérarchie JDK de la plus haute à la plus basse : SEVERE > WARNING > INFO > CONFIG > FINE > FINER > FINEST."
    },
    {
      id: "q-ct-9",
      category: "Coding Techniques",
      difficulty: "Classique",
      source: "CM 2.1 p. 6-8",
      question: "Quand est-il conseillé d'utiliser une bibliothèque de gardes (Apache Commons `Validate`, Guava `Preconditions`) plutôt que `Objects.requireNonNull` + `if/throw` natifs ?",
      choices: [
        "Uniquement pour les méthodes privées",
        "Quand le projet utilise déjà une telle librairie ou pour normaliser de nombreuses vérifications variées (notBlank, inclusiveBetween, matchesPattern)",
        "Pour remplacer les tests unitaires JUnit",
        "Parce que le JDK Java ne fournit rien pour vérifier la nullité"
      ],
      answer: 1,
      explanation: "CM 2.1 p. 8 : Java natif suffit pour les petits projets avec peu de préconditions ; une librairie est utile si déjà présente ou pour normaliser de nombreuses préconditions."
    },
    {
      id: "q-ct-10",
      category: "Coding Techniques",
      difficulty: "Classique",
      source: "CM 2.1 p. 21-22",
      question: "Parmi ces cas d'usage, lequel illustre l'utilisation de la génération automatique de code pour la communication entre services (mentionné dans le cours) ?",
      choices: ["Protobuf (Google)", "JUnit 5", "SpotBugs", "Checkstyle"],
      answer: 0,
      explanation: "CM 2.1 p. 21-22 : Protobuf (communication inter-services), DTO (code répétitif), JFlex (analyse lexicale), génération BDD/tests/doc."
    },

    // ==================== CODE SMELLS (8) ====================
    {
      id: "q-cs-1",
      category: "Code Smells",
      difficulty: "Classique",
      source: "CM 6 p. 2 & 42",
      question: "Selon la définition de Kent Beck citée en cours, qu'est-ce qu'un « Code Smell » ?",
      choices: [
        "Une erreur de compilation qui empêche la génération du bytecode",
        "Un indice qu'il y a un problème possible de conception : ce n'est ni une certitude ni forcément mauvais, mais c'est toujours laid",
        "Un bug critique qui provoque systématiquement un crash en production",
        "Une règle syntaxique imposée par le compilateur Java"
      ],
      answer: 1,
      explanation: "CM 6 p. 2 & 42 : les Code Smells sont des heuristiques pour détecter les signes d'une mauvaise conception. Ce ne sont pas des erreurs ni une certitude."
    },
    {
      id: "q-cs-2",
      category: "Code Smells",
      difficulty: "Classique",
      source: "CM 6 p. 25",
      question: "Quel Code Smell illustre l'appel `window.getBoundingBox().getOrigin().getX()`, et quel principe conceptuel viole-t-il ?",
      code: "int x = window.getBoundingBox().getOrigin().getX();",
      choices: [
        "Chaînes de messages (Message Chains) — viole la Loi de Déméter (« Ne parlez qu'à vos amis immédiats »)",
        "Feature Envy — viole le principe YAGNI",
        "Héritage refusé — viole le principe de substitution de Liskov",
        "Shotgun Surgery — viole le principe « Une fois et une seule »"
      ],
      answer: 0,
      explanation: "CM 6 p. 25 : Message Chains (`o.a().b().c().d()`) fait partie de la famille OO Gluttons et viole la Loi de Déméter."
    },
    {
      id: "q-cs-3",
      category: "Code Smells",
      difficulty: "Classique",
      source: "CM 6 p. 17 & 19",
      question: "Une méthode possède la signature `saveMoment(int year, int month, int day, int hour, int minutes, int seconds)`. Quels deux Code Smells (famille Lack of abstraction) repère-t-on immédiatement ?",
      choices: [
        "Code mort & God Class",
        "Longue liste de paramètres & Groupes de données (Data Clumps)",
        "Chaînes de messages & Intermédiaire",
        "Généralité spéculative & Type inclus dans le nom"
      ],
      answer: 1,
      explanation: "CM 6 p. 18-19 : > 3–4 paramètres = Longue liste de paramètres ; ensemble de champs toujours passés ensemble (date/heure, x1/y1) = Groupes de données."
    },
    {
      id: "q-cs-4",
      category: "Code Smells",
      difficulty: "Classique",
      source: "CM 6 p. 31",
      question: "Une méthode `toString()` de la classe `A` passe l'essentiel de son code à appeler les getters de la classe `B` plutôt que d'utiliser les attributs de `A`. Quel est ce smell ?",
      choices: [
        "Généralité spéculative",
        "Feature Envy (famille OO Timidness)",
        "Code mort",
        "Intermédiaire"
      ],
      answer: 1,
      explanation: "CM 6 p. 31 : une méthode qui utilise davantage les fonctionnalités d'une autre classe plutôt que les siennes souffre de Feature Envy."
    },
    {
      id: "q-cs-5",
      category: "Code Smells",
      difficulty: "Piège Exam",
      source: "CM 6 p. 26 & 34",
      question: "Une classe `Currency` abstraite héritée par `EuropeanCurrency` (abstraite, vide) puis `Euro` a été créée « au cas où on gérerait d'autres continents un jour ». Quel smell et quel principe violé ?",
      choices: [
        "Généralité spéculative — viole le principe YAGNI (You Ain't Gonna Need It)",
        "Héritage refusé — viole le principe de substitution de Liskov",
        "Hiérarchies parallèles — viole la Loi de Déméter",
        "Classes de données — viole SRP"
      ],
      answer: 0,
      explanation: "CM 6 p. 26 : code excessivement généralisé pour anticiper des besoins futurs non concrétisés = Généralité spéculative (contraire à YAGNI)."
    },
    {
      id: "q-cs-6",
      category: "Code Smells",
      difficulty: "Classique",
      source: "CM 6 p. 20",
      question: "Modifier une règle simple (ex. le solde minimum de 100€) oblige à modifier 4 méthodes/classes différentes qui avaient copié-collé ce test. Comment appelle-t-on ce Code Smell ?",
      choices: [
        "Shotgun Surgery (modifications dispersées)",
        "Classes de données",
        "Méthodes utilitaires",
        "Attributs temporaires"
      ],
      answer: 0,
      explanation: "CM 6 p. 20-21 : Shotgun Surgery — modifier une fonctionnalité simple entraîne plusieurs modifications dispersées dans d'autres classes/méthodes."
    },
    {
      id: "q-cs-7",
      category: "Code Smells",
      difficulty: "Classique",
      source: "CM 6 p. 34",
      question: "Une sous-classe `Company` hérite de `Government` mais n'utilise qu'une partie de ses méthodes et redéfinit pour contourner le comportement parent. Quel smell cela illustre-t-il ?",
      choices: [
        "Héritage refusé (Refused Bequest) — viole le principe de substitution de Liskov",
        "Intermédiaire — exception Façade",
        "Noms incohérents",
        "Obsession des types primitifs"
      ],
      answer: 0,
      explanation: "CM 6 p. 34 : une sous-classe qui n'utilise qu'une partie des fonctionnalités de ses parents = Héritage refusé (viole Liskov)."
    },
    {
      id: "q-cs-8",
      category: "Code Smells",
      difficulty: "Classique",
      source: "CM 6 p. 27, 36, 38",
      question: "Parmi ces odeurs, laquelle appartient à la famille « Naming » dans la taxonomie du cours ?",
      choices: [
        "Attributs temporaires",
        "Type inclus dans le nom (ex. `int priceInt`, `addCourse(Course c)`)",
        "Trop de méthodes privées",
        "Code mort"
      ],
      answer: 1,
      explanation: "CM 6 p. 37-40 : la famille Naming contient Type inclus dans le nom, Nom peu explicite et Noms incohérents."
    },

    // ==================== REFACTORINGS (8) ====================
    {
      id: "q-ref-1",
      category: "Refactorings",
      difficulty: "Classique",
      source: "Examen 2025-26",
      question: "Quelles sont les trois ORIGINES des opérations de refactoring vues dans le cours ?",
      choices: [
        "L'architecture en cascade, les tests unitaires et la compilation JIT",
        "La maintenance/évolution des logiciels, le développement d'applications logicielles et le développement de cadres logiciels (frameworks)",
        "Java 8, Python et C++",
        "Le patron Singleton, le patron Proxy et le patron Façade"
      ],
      answer: 1,
      explanation: "Corrigé Examen 2025-26 : (1) Maintenance et évolution des logiciels, (2) Développement d'applications logicielles, (3) Développement de cadres logiciels (frameworks)."
    },
    {
      id: "q-ref-2",
      category: "Refactorings",
      difficulty: "Classique",
      source: "CC 2024 Q1.1",
      question: "Quelle est la différence entre une « opération de refactoring » et « l'activité de refactoring » ?",
      choices: [
        "L'opération modifie le comportement visible alors que l'activité ne modifie pas le code",
        "Une opération est une transformation source-à-source préservant le comportement visible ; l'activité consiste à améliorer la conception globale du code grâce à ces opérations",
        "L'opération ne s'applique qu'aux méthodes privées",
        "Il n'y a aucune différence"
      ],
      answer: 1,
      explanation: "Corrigé CC 2024-25 Q1.1 : une opération préserve le comportement visible ; l'activité utilise ces opérations pour améliorer la conception sans changer le comportement visible."
    },
    {
      id: "q-ref-3",
      category: "Refactorings",
      difficulty: "Piège Exam",
      source: "CC 2024 Q1.3",
      question: "En Java, quelles sont les préconditions exactes de l'opération « Spécialisation d'un champ » (`Push Down Field`) depuis une super-classe `C` vers toutes ses sous-classes ?",
      choices: [
        "Le champ doit obligatoirement être static et final",
        "Le champ n'est pas privé, il n'est référencé par aucune méthode de C, et il n'est pas référencé sur des instances de type C",
        "Le champ doit être utilisé uniquement dans le constructeur de C",
        "La classe C ne doit avoir qu'une seule sous-classe"
      ],
      answer: 1,
      explanation: "Corrigé CC 2024 Q1.3 : (1) champ non privé ; (2) non référencé par les méthodes de C ; (3) non référencé sur les instances de C."
    },
    {
      id: "q-ref-4",
      category: "Refactorings",
      difficulty: "Classique",
      source: "Examen 2025-26",
      question: "Parmi la liste suivante, laquelle cite UNIQUEMENT les opérations de refactoring de base sur les CLASSES (et non sur les attributs/méthodes) ?",
      choices: [
        "Add, Remove, Rename",
        "Add, Remove, Rename, Move, PushDown, PullUp",
        "Extract Method, Inline Method, Change Signature",
        "Encapsulate Field, Extract Interface"
      ],
      answer: 0,
      explanation: "Corrigé Examen 2025-26 : sur les classes → Add, Remove, Rename. Move/PushDown/PullUp s'appliquent aux attributs et aux méthodes (avec Changement de signature pour les méthodes)."
    },
    {
      id: "q-ref-5",
      category: "Refactorings",
      difficulty: "Piège Exam",
      source: "CM Refactorings p. 23",
      question: "Pourquoi le cours avertit-il dans la stratégie « Refactoriser pour déboguer » ?",
      choices: [
        "Parce que le refactoring efface automatiquement les logs",
        "Parce que le refactoring préserve le comportement, et donc préserve aussi les mauvais comportements (bugs) !",
        "Parce que le refactoring est interdit avant une livraison",
        "Parce que les tests doivent échouer avant de refactoriser"
      ],
      answer: 1,
      explanation: "CM Refactorings p. 23 : « Le refactoring préserve le comportement, et donc aussi les mauvais comportements. » On simplifie le code complexe puis on corrige le bug."
    },
    {
      id: "q-ref-6",
      category: "Refactorings",
      difficulty: "Classique",
      source: "Exam 2024-25 + TD 3.4",
      question: "Dans l'exercice `Person → NameWrapper` (Exam 2024), pourquoi modifie-t-on la visibilité du champ `value` (ou `NAME_INITIAL_VALUE`) à `package` juste avant `Move Field` ?",
      choices: [
        "Pour que Person puisse compiler pendant la transition quand elle accède encore au champ déplacé dans NameWrapper",
        "Parce que Java interdit les champs private dans deux classes",
        "Pour accélérer le ramasse-miettes",
        "Pour rendre NameWrapper immuable"
      ],
      answer: 0,
      explanation: "Pendant qu'on déplace le champ puis les méthodes une par une entre `Person` et `NameWrapper` (même package), la visibilité `package` maintient le code compilable ; on remet `private` à la fin."
    },
    {
      id: "q-ref-7",
      category: "Refactorings",
      difficulty: "Classique",
      source: "CM Refactorings p. 34",
      question: "Lorsque des conditions imbriquées testent un type (`getClass()`, `instanceof`, `type()`), quel refactoring/patron le cours recommande-t-il ?",
      choices: [
        "Déplacer la méthode dans la classe correspondante (polymorphisme)",
        "Utiliser un Singleton",
        "Convertir les attributs en static",
        "Appliquer le patron Façade"
      ],
      answer: 0,
      explanation: "CM Refactorings p. 34 : si la condition teste un type, placer la méthode dans cette classe ; si elle teste `null`/`isEmpty()`, envisager le patron Objet nul."
    },
    {
      id: "q-ref-8",
      category: "Refactorings",
      difficulty: "Classique",
      source: "TD 3.5.3",
      question: "Quels sont les deux avantages de remplacer des constructeurs surchargés par des méthodes fabrique statiques nommées (ex. `Loan.createTermLoan(...)`) ?",
      choices: [
        "Supprimer le constructeur privé et autoriser l'héritage multiple",
        "Communiquer clairement l'intention via le nom et pouvoir utiliser plusieurs fabriques ayant le même nombre et mêmes types de paramètres",
        "Éviter d'écrire des tests unitaires",
        "Rendre la classe automatiquement sérialisable"
      ],
      answer: 1,
      explanation: "TD 3.5.3 : deux avantages — (1) des noms différents communiquent l'intention ; (2) plusieurs méthodes fabrique peuvent avoir exactement les mêmes types de paramètres (impossible avec des constructeurs)."
    },

    // ==================== TESTS LOGICIELS (8) ====================
    {
      id: "q-tst-1",
      category: "Tests Logiciels",
      difficulty: "Classique",
      source: "Examen 2025-26 + CM 8 p. 20",
      question: "Dans le cadre des tests unitaires, quelle est la définition exacte d'une « unité » ?",
      choices: [
        "Uniquement un package Maven complet",
        "La plus petite partie testable d'un logiciel (fonction/procédure en procédural ; méthode, classe ou composant en POO)",
        "Un ensemble d'au moins 10 classes collaboratrices",
        "Uniquement une méthode privée"
      ],
      answer: 1,
      explanation: "Corrigé Examen 2025-26 & CM 8 p. 20 : « Une unité est la plus petite partie testable d'un logiciel. »"
    },
    {
      id: "q-tst-2",
      category: "Tests Logiciels",
      difficulty: "Classique",
      source: "Examen 2025-26 + CM 8 p. 18",
      question: "Un bon cas de test unitaire assure 3 propriétés : Isolation, Reproductibilité et Atomicité. Que signifie « Atomicité » ?",
      choices: [
        "Le test ne dépend pas de l'ordre d'exécution",
        "Plusieurs exécutions donnent le même résultat sur un code inchangé",
        "Un test doit réussir ou échouer entièrement : il ne peut pas réussir seulement en partie",
        "Le test exécute au moins 3 assertions différentes"
      ],
      answer: 2,
      explanation: "CM 8 p. 18 & Exam 2025 : Isolation = indépendant de l'ordre/des autres tests ; Reproductibilité = résultat identique sans changement du code ; Atomicité = tout ou rien."
    },
    {
      id: "q-tst-3",
      category: "Tests Logiciels",
      difficulty: "Classique",
      source: "Examen 2025-26",
      question: "Pour être efficace, un test unitaire doit-il exécuter le PLUS ou le MOINS de code possible ? Pourquoi ?",
      choices: [
        "Le PLUS de code possible pour maximiser la couverture d'un seul coup",
        "Le MOINS de code possible, car si le test échoue, l'espace de recherche est plus petit et l'erreur est plus facile à localiser",
        "Le PLUS de code possible afin d'inclure la base de données",
        "Cela n'a aucune importance"
      ],
      answer: 1,
      explanation: "Corrigé Examen 2025-26 : le moins de code possible pour réduire le domaine de recherche et simplifier la localisation du défaut."
    },
    {
      id: "q-tst-4",
      category: "Tests Logiciels",
      difficulty: "Classique",
      source: "CM 8 p. 5 & 13",
      question: "De quels 3 éléments se compose un Cas de test (TestCase) et que doit-on éviter dans son script ?",
      choices: [
        "UML, Javadoc, Maven ; éviter les assertions",
        "Script + Data + Oracle ; éviter les boucles (for/while) et conditions (if/switch) pour garder un flux d'exécution unique",
        "Logger, Singleton, Mock ; éviter Given-When-Then",
        "Try, Catch, Finally ; éviter les noms explicites"
      ],
      answer: 1,
      explanation: "CM 8 p. 5 & 13 : TestCase = Script + Data + Oracle. Un script de test doit avoir un flux d'exécution unique (ni if, ni switch, ni boucle) et au plus une assertion claire."
    },
    {
      id: "q-tst-5",
      category: "Tests Logiciels",
      difficulty: "Classique",
      source: "CM 8 p. 40",
      question: "Dans une classe de test JUnit 5 contenant 3 méthodes `@Test`, combien de fois une méthode annotée `@BeforeEach` est-elle exécutée ?",
      choices: [
        "1 seule fois avant toute la classe",
        "3 fois, soit une fois juste avant chaque méthode @Test (garantit l'isolation)",
        "Uniquement si un test échoue",
        "Jamais, il faut l'appeler manuellement"
      ],
      answer: 1,
      explanation: "CM 8 p. 40 : JUnit exécute `@BeforeEach` avant chaque méthode `@Test`, garantissant un état neuf (isolation) pour chaque scénario."
    },
    {
      id: "q-tst-6",
      category: "Tests Logiciels",
      difficulty: "Classique",
      source: "CM 8 p. 43",
      question: "Avec Maven, quel plugin exécute les tests unitaires en phase `test`, et quels motifs de noms de fichiers inclut-il par défaut ?",
      choices: [
        "Failsafe — **/IT*.java, **/*IT.java",
        "Surefire — **/Test*.java et **/*Test.java (en ignorant *Abstract*)",
        "Compiler — **/*.java",
        "JUnitRunner — uniquement *TestCase.java"
      ],
      answer: 1,
      explanation: "CM 8 p. 43 : Surefire (phase `test`) lance `**/Test*.java`, `**/*Test.java` (et ignore `**/*Abstract.java`, `**/Abstract*.java`). Failsafe (phase `integration-test`) lance `**/IT*.java`, `**/*IT.java`, `**/*ITCase.java`."
    },
    {
      id: "q-tst-7",
      category: "Tests Logiciels",
      difficulty: "Classique",
      source: "CM 8 p. 27",
      question: "Quelle approche des tests d'intégration consiste à construire l'arbre de dépendances, partir des feuilles et remonter progressivement vers la racine ?",
      choices: [
        "Big Bang",
        "Intégration Descendante (Top-Down)",
        "Intégration Ascendante (Bottom-Up)",
        "Analyse statique"
      ],
      answer: 2,
      explanation: "CM 8 p. 27 : Bottom-Up (ascendante) = des feuilles vers la racine ; Top-Down (descendante) = de la racine vers les feuilles ; Big Bang = tout simultanément."
    },
    {
      id: "q-tst-8",
      category: "Tests Logiciels",
      difficulty: "Classique",
      source: "CM 8 p. 32-33 & 45",
      question: "Quelle bibliothèque d'assertions maintenue par l'équipe Guava (Google) fournit `assertThat(x).isEqualTo(y)` avec des messages d'échec plus descriptifs que `assert` Java ?",
      choices: ["Checkstyle", "Truth", "MoDisco", "Protobuf"],
      answer: 1,
      explanation: "CM 8 p. 32-33 : Truth (`https://truth.dev`), maintenue par l'équipe Guava, évite une logique d'assertion complexe et affiche clairement `expected: ... but was: ...`."
    },

    // ==================== INTRO, UML & ÉVOLUTION (4) ====================
    {
      id: "q-ie-1",
      category: "Intro & Évolution",
      difficulty: "Classique",
      source: "Examen 2025-26",
      question: "Quelle est la différence fondamentale entre « Mise en œuvre (Implémentation) » et « Construction » de logiciels ?",
      choices: [
        "La mise en œuvre est une phase ancienne limitée à traduire une conception en code ; la construction est une activité moderne intégrant conception, codage, TU et TI",
        "La construction ne contient ni conception ni tests",
        "La mise en œuvre inclut la maintenance post-livraison",
        "Ce sont deux synonymes exacts dans le SWEBOK"
      ],
      answer: 0,
      explanation: "Corrigé Examen 2025-26 : Mise en œuvre = phase du cycle en cascade ; Construction = activité globale pour élaborer un logiciel robuste (conception + code + TU + TI)."
    },
    {
      id: "q-ie-2",
      category: "Intro & Évolution",
      difficulty: "Classique",
      source: "Examen 2025-26",
      question: "Parmi les 3 approches Java pour implémenter des attributs UML (naïve, Getter/Setter, Wrapper), quels sont les avantages de l'approche Getter/Setter par rapport aux Wrappers ?",
      choices: [
        "Elle gère nativement isSet() et reset() sans aucune méthode supplémentaire",
        "Elle est moins gourmande en mémoire et évite la prolifération d'objets",
        "Elle est plus rapide à écrire que l'approche naïve car sans méthodes",
        "Elle brise volontairement l'encapsulation"
      ],
      answer: 1,
      explanation: "Corrigé Examen 2025-26 : Getter/Setter respecte l'encapsulation et permet lecture seule/dérivés (wrt naïve), et consomme moins de mémoire en évitant la prolifération d'objets (wrt wrappers)."
    },
    {
      id: "q-ie-3",
      category: "Intro & Évolution",
      difficulty: "Classique",
      source: "CM 3 p. 21",
      question: "Selon la répartition du cours, quel type de maintenance représente la plus grande part (~50–55 % des demandes) ?",
      choices: [
        "Maintenance corrective (~20 %)",
        "Maintenance adaptative (~20–25 %)",
        "Maintenance perfective (~50–55 %)",
        "Maintenance préventive (~5 %)"
      ],
      answer: 2,
      explanation: "CM 3 p. 21 : Perfective (~50–55 %, améliorations perf/ergonomie/maintenabilité), Adaptative (~20–25 %), Corrective (~20 %), Préventive (~5 %)."
    },
    {
      id: "q-ie-4",
      category: "Intro & Évolution",
      difficulty: "Piège Exam",
      source: "CM 3 p. 15-19",
      question: "Que montrent les études sur les 8 Lois de Lehman dans le cadre des logiciels Open Source ?",
      choices: [
        "Les 8 lois sont toutes réfutées",
        "Seules les 4 premières lois sont confirmées (une étude de 2009 ne peut pas confirmer les 4 suivantes)",
        "Seule la loi 8 s'applique à l'Open Source",
        "Les systèmes de type E n'évoluent jamais"
      ],
      answer: 1,
      explanation: "CM 3 p. 19 : le projet FEAST confirme les 8 lois sur les grands systèmes propriétaires de type E ; en Open Source (étude 2009), les 4 premières lois sont confirmées, mais pas les 4 suivantes."
    }
  ];
})();
