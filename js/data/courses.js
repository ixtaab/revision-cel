(function () {
  'use strict';

  window.CEL = window.CEL || {};

  window.CEL.courses = {
    modules: [
      {
        id: "coding",
        title: "1. Coding Techniques & Immutabilité",
        priority: "P0",
        sources: "2,1-CodingTechniques.pdf • TD 3.2 • CC 2023-24 • Exam 2024-25 • CC 2024-25 • CC 2025-26",
        summary: "Le thème #1 cité par le prof : distinguer Programmation Assertive et Défensive, éliminer les NullPointerException, journaliser proprement et savoir coder une classe immuable sans faille.",
        sections: [
          {
            heading: "Programmation Assertive vs Programmation Défensive (Guards)",
            body: "<p>Dans les deux approches, on prend l'habitude d'expliciter les préconditions dès qu'il y en a, au plus près de l'information, sans dupliquer les vérifications.</p>",
            comparisonTable: {
              headers: ["Critère", "Assertions (Assertive Programming)", "Gardes (Defensive Programming)"],
              rows: [
                ["Principe", "« Fail fast and fail visibly » : stopper net avant toute propagation d'erreur.", "Garantir que le code reste sûr et contrôlé malgré des entrées incorrectes."],
                ["Cas visés", "Conditions qui ne devraient JAMAIS arriver (bugs internes / invariants).", "Erreurs attendues ou possibles venant de l'extérieur."],
                ["Portée conseillée", "Méthodes PRIVÉES (appelants internes maîtrisés).", "Méthodes PUBLIQUES & constructeurs publics (appelants inconnus)."],
                ["Mécanisme Java", "assert cond : \"msg\"; lève AssertionError (NON attrapée par catch(Exception)).", "if (cond) throw new IllegalArgumentException / NullPointerException."],
                ["Contrainte / Runtime", "Peut être désactivée (-da, désactivée par défaut) ; aucune contrainte compilateur.", "Toujours active à l'exécution ; les exceptions peuvent être gérées par le client."],
                ["Librairies du cours", "org.atlanmod.commons.Preconditions.ensureThat(x)...", "Objects.requireNonNull, Atlanmod Guards, Apache Commons Validate, Guava Preconditions."]
              ]
            },
            callout: {
              type: "warn",
              title: "Justification classique d'examen (Exam 2024-25 & CC 2023-24)",
              text: "Pourquoi refuser une `assert` dans une méthode publique comme `setName(String name)` ? Parce que la méthode est publique : on ne maîtrise pas les clients futurs, un argument null peut réellement arriver, une assertion peut être désactivée à l'exécution (-da), et elle arrête brutalement le programme au lieu de laisser le client traiter l'exception."
            },
            codeTitle: "Assertions vs Guards (Java & JVM flags -ea / -da)",
            code:
"// Exécution avec assertions activées : java -ea Main (désactivées : java -da Main)\n" +
"public void setName(String name) { // Méthode PUBLIQUE -> Garde défensive\n" +
"    if (name == null) throw new NullPointerException(\"Name must not be null\");\n" +
"    this.name = name;\n" +
"}\n\n" +
"private double calculate(int x, int y) { // Méthode PRIVÉE -> Assertion\n" +
"    assert x != 0 : \"X should not be zero\";\n" +
"    assert y <= 10 : \"Y should be <= 10\";\n" +
"    return (double) y / x;\n" +
"}"
          },
          {
            heading: "Maîtriser les valeurs Null (NPE = 1ère cause de crash)",
            bullets: [
              "Appeler equals() sur la constante sûre plutôt que la variable incertaine : `\"end\".equals(str)` ou `Objects.equals(str, \"end\")` ou Apache Commons `StringUtils.equals(str, \"end\")`.",
              "Valeur de repli explicite : `String v = (str != null) ? str : \"\";`",
              "Annotations JSpecify (`@Nullable`, `@NotNull` / `@Nonnull`) : servent aux humains, aux outils d'analyse statique (IntelliJ, SpotBugs, NullAway, Checker Framework) et à la documentation — ATTENTION (piège CC 2023 & CC 2025) : elles n'ont AUCUN impact à l'exécution ! Elles ne remplacent donc pas une garde.",
              "Type `Optional<T>` : `Optional.empty()`, `Optional.of(t)` (lève NPE si t est null), `Optional.ofNullable(t)` (Optional vide si t est null), `opt.ifPresent(...)`."
            ]
          },
          {
            heading: "Objets Mutables vs Classes Immuables (CC 2024 & CC 2025)",
            bullets: [
              "Différences clés : les immuables ne changent jamais d'état (sûrs en multithread / thread-safe, sûrs comme clés de Map), tandis que les mutables (ex. StringBuilder) économisent de la mémoire mais ne doivent JAMAIS être utilisés comme clés de Map.",
              "Recette obligatoire d'une classe immuable en Java : (1) déclarer la classe `final` (interdit l'héritage) ; (2) déclarer tous les champs non transitoires `private final` ; (3) vérifier les préconditions dans le constructeur par gardes ; (4) aucune méthode modificatrice (toute transformation retourne une NOUVELLE instance) ; (5) redéfinir `equals` (et `hashCode`) si demandé."
            ],
            codeTitle: "Modèle ImmutableRGB (CC 2025-26)",
            code:
"public final class ImmutableRGB {\n" +
"    private final short red, green, blue;\n" +
"    private final String name;\n\n" +
"    public ImmutableRGB(short red, short green, short blue, @NotNull String name) {\n" +
"        if (name == null || red < 0 || red > 255 || green < 0 || green > 255 || blue < 0 || blue > 255) {\n" +
"            throw new IllegalArgumentException();\n" +
"        }\n" +
"        this.red = red; this.green = green; this.blue = blue; this.name = name;\n" +
"    }\n" +
"    public ImmutableRGB invert() {\n" +
"        return new ImmutableRGB((short)(255 - red), (short)(255 - green), (short)(255 - blue), \"Inverse of \" + name);\n" +
"    }\n" +
"}"
          },
          {
            heading: "Logging & Génération automatique de code",
            bullets: [
              "Logging (java.util.logging / Log4j) : hiérarchie de sévérité. JDK : `SEVERE > WARNING > INFO > CONFIG > FINE > FINER > FINEST`. Log4j : `FATAL > ERROR > WARN > INFO > DEBUG > TRACE`. Filtrable par Class et par Level. Attention : impacte les performances.",
              "Génération automatique de code : assistance IDE (constructeurs, getters/setters), communication inter-services (Protobuf de Google), code répétitif (DTO), mapping BDD/classes, analyse lexicale (JFlex), génération de doc et de tests."
            ]
          }
        ]
      },
      {
        id: "smells",
        title: "2. Code Smells (6 familles, 25 odeurs)",
        priority: "P1",
        sources: "6-Code_Smells.pdf • Refactorings.pdf p. 30-37 • Message du prof 2026",
        summary: "Selon Kent Beck : « Un Code Smell est un indice que quelque chose a mal tourné quelque part dans votre code. » Ce n'est ni une certitude ni forcément mauvais, mais c'est toujours laid et cela oriente le Refactoring.",
        hasSmellsCatalog: true,
        sections: [
          {
            heading: "Ce qu'il faut retenir des Code Smells",
            bullets: [
              "Heuristiques pour détecter une mauvaise conception : ce ne sont PAS des erreurs de compilation ou d'exécution.",
              "Un bon commentaire doit expliquer une INTENTION (le pourquoi), jamais paraphraser une action évidente (Ron Jeffries : « Le code ne ment jamais, mais parfois les commentaires le font »).",
              "Principe violé par le code dupliqué : « Une fois et une seule » (Once and only once).",
              "Principe violé par Large Class / God Class / Too Many Private Methods / Temporary Fields / Utility Methods : Responsabilité unique (SRP).",
              "Principe violé par Message Chains (`o.a().b().c().d()`) : Loi de Déméter (« Ne parlez qu'à vos amis immédiats »).",
              "Principe violé par Refused Bequest (Héritage refusé) : Principe de substitution de Liskov (LSP).",
              "Principe violé par Speculative Generality : YAGNI (You Ain't Gonna Need It)."
            ]
          }
        ]
      },
      {
        id: "refactorings",
        title: "3. Refactorings (Opérations, Préconditions & Stratégies)",
        priority: "P1",
        sources: "Refactorings.pdf • TD 3.4 & 3.5 • CC 2024-25 • Exam 2024-25 • Exam 2025-26",
        summary: "« Faites croître le logiciel, ne le construisez pas » (Fred Brooks : Prototype → Expand → Consolidate). Maîtriser la différence entre opération et activité, les préconditions Java et les séquences complètes de transformation.",
        sections: [
          {
            heading: "Définitions, Origines & Règle d'or",
            bullets: [
              "Opération de refactoring : transformation simple de code source à code source qui préserve le comportement visible. Composables tout en continuant à préserver le comportement.",
              "Activité de refactoring : améliorer la conception du code source sans modifier son comportement visible, grâce à l'application d'opérations de refactoring.",
              "3 Origines (tombé à l'Examen 2025-26) : (1) Maintenance et évolution des logiciels ; (2) Développement d'applications logicielles ; (3) Développement de cadres logiciels (frameworks).",
              "Filet de sécurité obligatoire : un refactoring sûr nécessite des TESTS qui réussissent avant et après chaque opération. Attention : le refactoring préserve aussi les bugs existants !"
            ]
          },
          {
            heading: "Catalogue des Opérations de Base (Examen 2025-26)",
            comparisonTable: {
              headers: ["Cible", "Opérations exactes du cours"],
              rows: [
                ["Classes", "Add, Remove, Rename (+ insérer une classe intermédiaire)"],
                ["Attributs (instance ou static)", "Add, Remove, Rename, Move, PushDown (spécialiser), PullUp (généraliser)"],
                ["Méthodes (hors intra-méthode)", "Add, Remove, Rename, Move, PushDown, PullUp, Changement de signature (renommer/permuter/ajouter/supprimer args)"],
                ["Opérations intra-méthode", "Extraire du code dans une méthode (Extract Method), Extraire dans une variable, Intégrer le corps d'une méthode (Inline), Remplacer une variable par son expression"],
                ["Opérations composites & autres", "Encapsuler un attribut, Lecture seule, Extraire une interface, Extraire une classe interne, Créer une méthode patron, Modifier la visibilité, Introduire une Factory Method, Convertir variable en attribut"]
              ]
            }
          },
          {
            heading: "Préconditions Java critiques (CC 2024-25 & TD 3.4)",
            bullets: [
              "`Delete Field(C, f)` : le champ `f` n'est référencé nulle part (ni dans C ni ailleurs).",
              "`PullUp Field(C, f)` (remonter vers la super-classe P) : P ne déclare pas déjà un champ du même nom (ni ses autres sous-classes si conflit) ; le champ dans C est identique/compatible dans les classes sœurs ; le champ n'est pas privé s'il reste accédé ou devient `protected`.",
              "`PushDown Field(C, f)` (tombé en CC 2024-25) : (1) le champ n'est pas `private` (ou devient accessible dans les sous-classes), (2) le champ n'est référencé par aucune méthode de C, (3) le champ n'est pas référencé sur des instances de type statique C.",
              "`Move Method(C, m, D)` : il existe un lien/accès depuis C vers D ; `m` ne crée pas de conflit de signature dans D ; la visibilité des membres de C utilisés par `m` permet l'accès depuis D (ou passage de `this`)."
            ]
          },
          {
            heading: "Les 5 Stratégies & 2 Séquences complètes (Person → Wrapper & Client → Strategy)",
            bullets: [
              "5 stratégies : (1) Étendre, puis refactoriser (copier, faire marcher, éliminer la redondance) ; (2) Refactoriser pour étendre ; (3) Déboguer, puis refactoriser (noms/constantes/extract/assertions pour rendre le bug évident) ; (4) Refactoriser pour déboguer (simplifier avant de chercher le bug) ; (5) Refactoriser pour comprendre (scinder longues méthodes, nommer constantes magiques, sans souci de perfs).",
              "TD 3.5 — Amélioration de code : Composed Method (Kent Beck : petites méthodes à un même niveau d'abstraction via gardes, Extract Constant, Inline Variable, Extract Method), Chain Constructors (constructeurs appellent le « constructeur qui fait tout » via `this(...)`), Replace Constructors with Factory Methods (`static createTermLoan(...)` puis constructeurs `private`)."
            ],
            codeTitle: "Séquence Exam 2024-25 : Person (Getter/Setter) → NameWrapper",
            code:
"// Suite ordonnée de 12 opérations (corrigé officiel Examen 2024-25) :\n" +
"// 1. AddEntity : Ajouter la classe NameWrapper\n" +
"// 2. RenameEntity : Renommer Person.name en value\n" +
"// 3. AddEntity : Ajouter le champ privé name : NameWrapper = new NameWrapper() dans Person\n" +
"// 4. ChangeVisibility : Passer NAME_INITIAL_VALUE en visibilité package\n" +
"// 5. Move Static Field : Déplacer NAME_INITIAL_VALUE vers NameWrapper\n" +
"// 6. ChangeVisibility : Passer value en visibilité package\n" +
"// 7. Move Instance Field : Déplacer value vers NameWrapper\n" +
"// 8-11. Move Instance Method : Déplacer getName(), setName(), resetName(), isNameSet() vers NameWrapper\n" +
"// 12. ChangeVisibility : Repasser value en visibilité private dans NameWrapper"
          }
        ]
      },
      {
        id: "tests",
        title: "4. Tests Logiciels (Dernier CM en présentiel)",
        priority: "P0",
        sources: "8-Tests_Logiciels.pdf • Examen 2025-26 • CC 2025-26",
        summary: "Section explicitement pointée par le prof et déjà présente à l'examen 2025-26 : théorie du test, 3 propriétés d'un bon test unitaire, écriture Given-When-Then / JUnit 5 / Truth, intégration et cycle Maven.",
        sections: [
          {
            heading: "Fondamentaux, Cas de test & Propriétés d'un Test Unitaire",
            bullets: [
              "Définition : le test logiciel consiste à rechercher des erreurs dans une application (vérifier sa conformité aux exigences). Attention : il est IMPOSSIBLE de tester complètement un programme et les tests ne prouvent PAS l'absence de bugs.",
              "Classification : Tests unitaires & Tests d'intégration = fonctionnels et DYNAMIQUES (exécutent le code). Analyse statique = fonctionnelle et STATIQUE.",
              "Anatomie d'un Cas de test (TestCase) = Script (met le logiciel dans un état donné) + Data (données d'entrée) + Oracle (décide réussite/échec). Un ensemble forme une TestSuite.",
              "Définition d'« Unité » (Examen 2025-26) : la plus petite partie testable d'un logiciel (en procédural : fonction/procédure ; en objet : méthode, classe ou composant).",
              "3 Propriétés d'un bon TU (Examen 2025-26) : (1) Isolation — ne dépend jamais d'autres tests ni de l'ordre d'exécution ; (2) Reproductibilité — même logiciel → même résultat à chaque exécution ; (3) Atomicité — réussit ou échoue entièrement, jamais partiellement.",
              "Exécuter le MOINS ou le PLUS de code possible ? (Examen 2025-26) : le MOINS de code possible, car en cas d'échec la localisation de l'erreur est plus simple (espace de recherche réduit)."
            ]
          },
          {
            heading: "Règles d'écriture, JUnit 5 & Truth",
            bullets: [
              "Tester les COMPORTEMENTS, pas les méthodes (1 scénario par test). Moins de tests bien ciblés vaut mieux que trop de tests coûteux à maintenir.",
              "Flux d'exécution unique : AUCUN `if`, `switch`, `for`, `while` dans un test (faire 2 tests plutôt qu'un `if`).",
              "Style Given-When-Then (3 blocs) + variables nommées `expected` et `actual` + au plus UNE assertion par test avec message métier explicatif.",
              "Exceptions : ne pas avaler les exceptions avec `try/catch` générique ; n'indiquer/capturer que le type attendu et laisser les autres se propager.",
              "JUnit 5 (originaire d'XP / Kent Beck / Erich Gamma 1997) : `@Test`, `@DisplayName`, `@BeforeEach` (exécutée avant CHAQUE méthode `@Test`), `@AfterEach`, `@ParameterizedTest` + `@ValueSource(ints = {...})`.",
              "Truth (Google/Guava, truth.dev) : assertions fluides lisibles (`assertThat(aList).containsExactlyElementsIn(other).inOrder();`) donnant des messages d'échec plus descriptifs (`expected: two / but was: one`)."
            ],
            codeTitle: "Modèle JUnit 5 complet (@BeforeEach, @Test, @ParameterizedTest)",
            code:
"import org.junit.jupiter.api.*;\n" +
"import org.junit.jupiter.params.ParameterizedTest;\n" +
"import org.junit.jupiter.params.provider.ValueSource;\n" +
"import static org.junit.jupiter.api.Assertions.*;\n\n" +
"class IntervalTest {\n" +
"    private Interval<Integer> interval_1_10;\n\n" +
"    @BeforeEach\n" +
"    void setup() { interval_1_10 = new Interval<>(1, 10); }\n\n" +
"    @Test\n" +
"    @DisplayName(\"An interval contains a number between its boundaries\")\n" +
"    void includes_inRange_returnsTrue() {\n" +
"        // Given / When / Then\n" +
"        assertTrue(interval_1_10.includes(5));\n" +
"    }\n\n" +
"    @ParameterizedTest\n" +
"    @ValueSource(ints = {Integer.MIN_VALUE, 0, 11, Integer.MAX_VALUE})\n" +
"    void outsideBoundaries(int value) {\n" +
"        assertFalse(interval_1_10.includes(value));\n" +
"    }\n" +
"}"
          },
          {
            heading: "Tests d'Intégration & Cycle Maven (Surefire vs Failsafe)",
            bullets: [
              "Tests d'intégration : vérifient que des unités développées séparément fonctionnent ensemble (interactions, ordre, dépendances, outils tiers, BDD).",
              "3 Approches d'intégration : (1) Big Bang (tout d'un coup) ; (2) Ascendante / Bottom-Up (des feuilles de l'arbre de dépendances vers la racine) ; (3) Descendante / Top-Down (de la racine vers les feuilles).",
              "Bonnes pratiques TI : ne pas attendre la fin de tous les TU ; séparer TU et TI et lancer les TU en premier ; tenir des logs (diagnostic plus dur qu'en TU).",
              "Cycle Maven : `Validate → Compile → Test → Package → Integration Test → Verify → Deploy`.",
              "Maven Surefire (phase `test`) : exécute `**/Test*.java`, `**/*Test.java` dans `src/test/java` (ignore `*Abstract*`).",
              "Maven Failsafe (phase `integration-test` / `verify`) : exécute `**/IT*.java`, `**/*IT.java`, `**/*ITCase.java`."
            ]
          }
        ]
      },
      {
        id: "intro_evolution",
        title: "5. Intro, Mapping UML & Évolution Logicielle",
        priority: "P2",
        sources: "1-Introduction.pdf • 3-EvolutionLogicielle.pdf • TD 3.3 & 3.6.1 • Exam 2024/2025",
        summary: "Toutes les notions conceptuelles de début et fin de programme qui font gagner des points rapides en début de partiel.",
        sections: [
          {
            heading: "Construction vs Mise en œuvre vs Évolution",
            bullets: [
              "Mise en œuvre (Implémentation) : concept plus ancien désignant une PHASE du cycle en cascade où l'on traduisait seulement la conception en code avant test/intégration.",
              "Construction logicielle (SWEBOK) : concept plus récent désignant une ACTIVITÉ combinant conception détaillée, écriture de code, vérification, TU, TI et débogage.",
              "Évolution logicielle (Lehman & Ramil) : toute activité de programmation visant à produire une nouvelle version à partir d'une version opérationnelle antérieure. Partage avec la construction : conception, test, écriture de code, refactoring.",
              "Hiérarchie conceptuelle : `Method` organise `Activity` qui utilise `Technique` supportée par `Tool` (ex. TDD → Improving → Refactoring/Code Smells ← PMD/Checkstyle)."
            ]
          },
          {
            heading: "UML & Stratégies d'implémentation (Exam 2024-25 & 2025-26)",
            bullets: [
              "UML 2.5.1 = une notation (syntaxe concrète) + un méta-modèle (syntaxe abstraite). 2 inconvénients majeurs (Examen 2025) : (1) syntaxe unique utilisée dans des contextes variés → risques de confusion/mauvaise interprétation ; (2) pas de sémantique unique → chaque développeur peut l'interpréter différemment.",
              "Stratégie d'implémentation : ensemble de règles traduisant un modèle UML indépendant du langage en code source (nécessaire car la correspondance n'est pas triviale).",
              "3 stratégies d'implémentation des attributs UML : (1) Naïve (champ public) ; (2) Méthodes d'accès (Getter/Setter) — respecte l'encapsulation wrt naïve, moins gourmande en mémoire & évite prolifération d'objets wrt wrappers, permet lecture seule/dérivés wrt naïve ; (3) Classes-enveloppes (Wrappers) — gère defaultValue, isSet(), reset().",
              "Correspondance UML → JCF : `{unique, ordered}` (`LinkedHashSet`), `{unique, unordered}` (`Set`/`HashSet`), `{nonunique, ordered}` (`List`/`ArrayList`), `{nonunique, unordered}` (`Collection`/`Bag`).",
              "Intégrité référentielle 1-à-1 bidirectionnelle (CC 2024-25) : `this.unsetX(); arg.unsetY(); arg.basicSetY(this); this.basicSetX(arg);`.",
              "Double Dispatch (TD 3.6.1) : Java fait du Single Dispatch (type dynamique du récepteur, type STATIQUE de l'argument) → double appel `arg.addMoneyBag(this)` pour éviter `instanceof`."
            ]
          },
          {
            heading: "Évolution Logicielle, Lois de Lehman, Maintenance & ISO 14764",
            comparisonTable: {
              headers: ["Type de maintenance", "Part estimée", "Définition & exemple"],
              rows: [
                ["Perfective", "50–55 %", "Améliorer performances, ergonomie ou maintenabilité après déploiement."],
                ["Adaptative", "20–25 %", "Adapter le logiciel à un environnement changeant (nouvelle loi/TVA, nouvel OS, fusion SI)."],
                ["Corrective", "~20 %", "Corriger les défauts constatés après livraison (écart avec l'attendu)."],
                ["Préventive", "~5 %", "Prévenir les problèmes futurs en améliorant modularité, testabilité, lisibilité."]
              ]
            },
            bullets: [
              "Dette technique : compromis court terme qui accumule des intérêts rendant chaque changement ultérieur plus coûteux. 40–60 % de la maintenance = lire et comprendre le code.",
              "Les 8 Lois de Lehman (systèmes de type E, projet FEAST ; en Open Source seules les 4 premières sont confirmées) : (1) Changement continu ; (2) Complexité croissante (cyclomatique/couplage) ; (3) Autorégulation ; (4) Stabilité organisationnelle ; (5) Conservation de la familiarité ; (6) Croissance continue ; (7) Dégradation de la qualité ; (8) Système à rétroaction multi-boucles.",
              "Réingénierie = Rétro-ingénierie (code existant → modèle abstrait, ex. Eclipse MoDisco) + Ingénierie directe (modèle → nouveau système).",
              "4 familles de métriques (DeMarco) : Taille, Effort, Calendrier, Qualité (moyen, pas une fin).",
              "Norme ISO/IEC 14764 (6 activités) : Mise en place → Analyse du problème → Mise en œuvre (+ tests non-régression) → Revue et acceptation → Migration (planifier/informer) → Retrait du service."
            ]
          }
        ]
      }
    ],

    smellCatalog: [
      { category: "Comprehensive", meaning: "Affecte tout le code", name: "Code dupliqué", symptom: "2+ fragments au comportement similaire (copier-coller).", problem: "Viole « Une fois et une seule » ; maintenance doublée.", fix: "Extract Method, PullUp Method, Strategy / Template Method." },
      { category: "Comprehensive", meaning: "Affecte tout le code", name: "Commentaires", symptom: "Commentaires inutiles, mensongers ou masquant de mauvais noms.", problem: "Surcharge la lecture ; doit décrire l'intention, pas l'action.", fix: "Renommer entités, Extract Method, supprimer commentaires obsolètes." },
      { category: "Comprehensive", meaning: "Affecte tout le code", name: "Code mort", symptom: "Variables, paramètres, méthodes ou classes jamais exécutés.", problem: "Temps perdu à lire ; fausse impression de faible couverture de tests.", fix: "Delete Entity." },

      { category: "Overweighted", meaning: "Éléments trop gros", name: "Classes volumineuses (Large Class)", symptom: "Trop de lignes, d'attributs ou de méthodes.", problem: "Viole SRP ; masque plusieurs concepts et du code dupliqué.", fix: "Extract Class / Extract Subclass." },
      { category: "Overweighted", meaning: "Éléments trop gros", name: "Classes omnipotentes (God Class)", symptom: "Classe qui fait tout et pilote des classes de données ; faible cohésion.", problem: "Viole SRP ; complexité énorme, intestable et non réutilisable.", fix: "Redistribuer responsabilités (Move Method/Field, Extract Class)." },
      { category: "Overweighted", meaning: "Éléments trop gros", name: "Méthodes longues (Long Method)", symptom: "Trop de lignes, niveaux d'abstraction mélangés.", problem: "Complexité cyclomatique élevée ; dure à redéfinir et à tester.", fix: "Composed Method / Extract Method." },

      { category: "Lack of abstraction", meaning: "Conception à approfondir", name: "Obsession des types primitifs", symptom: "Types bruts (String, double, int) pour données métier (prix, tel, poids).", problem: "Confusion d'unités ou d'arguments ; validation dispersée.", fix: "Wrapper / Value Object (ex. NameWrapper, Price)." },
      { category: "Lack of abstraction", meaning: "Conception à approfondir", name: "Longue liste de paramètres", symptom: "Méthode avec > 3–4 paramètres.", problem: "Risque de permutation des arguments ; peu réutilisable.", fix: "Regrouper paramètres liés dans une classe / objet paramètre." },
      { category: "Lack of abstraction", meaning: "Conception à approfondir", name: "Groupes de données (Data Clumps)", symptom: "Mêmes variables/paramètres toujours passés ensemble (x1,y1 / date).", problem: "Duplication et inversions fréquentes.", fix: "Extract Class (Point, DateTime, Interval)." },
      { category: "Lack of abstraction", meaning: "Conception à approfondir", name: "Shotgun Surgery", symptom: "1 changement simple oblige à modifier plusieurs classes/méthodes.", problem: "Responsabilité éclatée ; conflits de fusion et oublis partiels.", fix: "Centraliser la responsabilité (Move Method/Field)." },

      { category: "OO Gluttons", meaning: "Excès d'orienté objet", name: "Trop de méthodes privées", symptom: "Nombreuses méthodes private impossibles à tester directement.", problem: "Indique qu'une classe fait trop de choses et cache des responsabilités.", fix: "Extract Class (rendre les méthodes publiques sur la nouvelle classe)." },
      { category: "OO Gluttons", meaning: "Excès d'orienté objet", name: "Hiérarchies d'héritage parallèles", symptom: "Chaque sous-classe d'une hiérarchie impose d'en créer une dans une autre.", problem: "Mauvaise compréhension de SRP ; maintenance exponentielle.", fix: "Fusionner via Move Method / Move Field." },
      { category: "OO Gluttons", meaning: "Excès d'orienté objet", name: "Chaînes de messages", symptom: "Appels en cascade `o.a().b().c().d()`.", problem: "Viole la Loi de Déméter (« Ne parlez qu'à vos amis immédiats »).", fix: "Déléguer sur l'ami immédiat (Hide Delegate)." },
      { category: "OO Gluttons", meaning: "Excès d'orienté objet", name: "Généralité spéculative", symptom: "Classes abstraites/paramètres inutilisés créés « au cas où ».", problem: "Contraire au principe YAGNI (You Ain't Gonna Need It).", fix: "Inline Class, Delete Entity, supprimer paramètres inutiles." },
      { category: "OO Gluttons", meaning: "Excès d'orienté objet", name: "Intermédiaire (Middle Man)", symptom: "Classe ne faisant que déléguer à une autre classe sans comportement propre.", problem: "Indirection inutile (exceptions légitimes : Médiateur et Façade).", fix: "Supprimer l'intermédiaire (Inline Class)." },

      { category: "OO Timidness", meaning: "Pas assez orienté objet", name: "Classes de données (Data Class)", symptom: "Classe contenant uniquement champs, getters et setters.", problem: "Viole l'encapsulation ; augmente couplage des clients.", fix: "Déplacer la logique métier dans la Data Class (Move Method)." },
      { category: "OO Timidness", meaning: "Pas assez orienté objet", name: "Feature Envy", symptom: "Méthode utilisant davantage les données/méthodes d'une autre classe.", problem: "Augmente le couplage et brise la cohésion.", fix: "Move Method (ou Extract + Move) vers la classe enviée." },
      { category: "OO Timidness", meaning: "Pas assez orienté objet", name: "Code profondément imbriqué", symptom: "Boucles et conditions `if` très imbriquées.", problem: "Dur à lire ; symptôme de méthode mal placée.", fix: "Clauses de garde (retour anticipé) et Extract Method." },
      { category: "OO Timidness", meaning: "Pas assez orienté objet", name: "Attributs temporaires", symptom: "Attribut utile seulement dans certaines méthodes/circonstances (sinon null).", problem: "Viole SRP (2 concepts dans 1 classe) ; null mystérieux.", fix: "Extract Class pour l'algorithme ou Null Object." },
      { category: "OO Timidness", meaning: "Pas assez orienté objet", name: "Héritage refusé (Refused Bequest)", symptom: "Sous-classe n'utilisant qu'une partie des méthodes de sa classe mère.", problem: "Viole le principe de substitution de Liskov (LSP) ; hiérarchie fausse.", fix: "Remplacer héritage par délégation / PushDown." },
      { category: "OO Timidness", meaning: "Pas assez orienté objet", name: "Classes similaires aux interfaces différentes", symptom: "2 classes font la même chose avec des noms/signatures différents (convert/translate).", problem: "Duplication car un dev ignorait l'autre classe.", fix: "Unifier signature (Rename Method / Extract Interface)." },
      { category: "OO Timidness", meaning: "Pas assez orienté objet", name: "Méthodes utilitaires", symptom: "Méthode `static` sans référence à `this` (ex. Date.isLeapYear).", problem: "Viole SRP, réduit cohésion et testabilité.", fix: "Déplacer vers la classe domaine adéquate (ou créer la classe)." },

      { category: "Naming", meaning: "Problème d'identifiants", name: "Type inclus dans le nom", symptom: "`int priceInt`, `addCourse(Course c)`.", problem: "Doit être renommé si le type change ; nuit à la maintenabilité.", fix: "Rename Entity." },
      { category: "Naming", meaning: "Problème d'identifiants", name: "Nom peu explicite", symptom: "`process(data, data2, data3)`, `modp`.", problem: "Nuit gravement à la lisibilité.", fix: "Rename Entity avec vocabulaire métier clair." },
      { category: "Naming", meaning: "Problème d'identifiants", name: "Noms incohérents", symptom: "Suffixes variés pour un même rôle (`ClientService`, `DocumentProcessor`, `ProductManager`).", problem: "Absence de terminologie commune dans le projet.", fix: "Uniformiser la convention de nommage." }
    ]
  };
})();
