(function () {
  'use strict';

  window.CEL = window.CEL || {};

  window.CEL.mockExam = {
    title: "Partiel Blanc — Construction et Évolution de Logiciels",
    durationMinutes: 90,
    totalPoints: 20,
    instructions: "Durée conseillée : 40 min en révision express (ou 1h30 en examen réel). Autorisé : uniquement votre feuille A4 Recto-Verso. Rédigez ou esquissez vos réponses dans les zones prévues puis dépliez le corrigé officiel et cochez les points du barème pour calculer votre note sur 20.",
    exercises: [
      {
        id: "ex-1",
        title: "Exercice 1 — Coding Techniques & Immutabilité",
        points: 4,
        theme: "Coding Techniques",
        questions: [
          {
            id: "q1-1",
            title: "1.1. Programmation Défensive vs Assertive et annotations",
            points: 1,
            prompt: "Un collègue souhaite remplacer une garde (`if (amount <= 0) throw new IllegalArgumentException();`) par `assert amount > 0;` dans la méthode publique `BankAccount::withdraw(double amount)`, et pense qu'ajouter `@NotNull` sur un paramètre `String label` garantit une exception automatique si `label == null`. Expliquez ses deux erreurs.",
            answerText: "• Erreur 1 (assert sur méthode publique) : `withdraw` est une méthode publique ; on ne contrôle pas ses clients actuels et futurs, et un montant invalide peut réellement être passé. Les assertions servent aux conditions impossibles (plutôt en méthodes privées), peuvent être désactivées avec `-da` (désactivées par défaut), et arrêtent brutalement l'exécution par `AssertionError` sans que le client puisse gérer l'erreur.\n• Erreur 2 (@NotNull) : les annotations `@NotNull` / `@Nonnull` servent à la documentation et aux outils d'analyse statique (IDE, SpotBugs), mais n'ont AUCUN impact à l'exécution.",
            rubric: [
              { id: "r-1-1-a", label: "Mentionne que la méthode publique ne maîtrise pas ses appelants / qu'une entrée invalide peut se produire", pts: 0.5 },
              { id: "r-1-1-b", label: "Précise qu'assert peut être désactivée (-da) et que @NotNull n'a aucun effet runtime (analyse statique uniquement)", pts: 0.5 }
            ]
          },
          {
            id: "q1-2",
            title: "1.2. Implémentation d'une classe immuable `Price`",
            points: 3,
            prompt: "Implémentez en Java la classe immuable `Price` possédant deux attributs : `amount` (`double`, doit être >= 0) et `currency` (`String`, non nulle et non vide). Incluez :\n1) La signature et les champs de la classe ;\n2) Le constructeur avec gardes défensives ;\n3) La méthode `add(Price other)` qui vérifie que la devise est identique puis retourne la somme ;\n4) `equals(Object o)` ;\n5) En 2 lignes, comment ce code garantit l'immuabilité.",
            codeAnswer:
"public final class Price {\n" +
"    private final double amount;\n" +
"    private final String currency;\n\n" +
"    public Price(double amount, @NotNull String currency) {\n" +
"        if (currency == null || currency.isBlank() || amount < 0) {\n" +
"            throw new IllegalArgumentException(\"Montant >= 0 et devise requis\");\n" +
"        }\n" +
"        this.amount = amount;\n" +
"        this.currency = currency;\n" +
"    }\n\n" +
"    public double getAmount() { return amount; }\n" +
"    public String getCurrency() { return currency; }\n\n" +
"    public Price add(Price other) {\n" +
"        if (other == null) throw new NullPointerException(\"other must not be null\");\n" +
"        if (!this.currency.equals(other.currency)) {\n" +
"            throw new IllegalArgumentException(\"Devises incompatibles\");\n" +
"        }\n" +
"        return new Price(this.amount + other.amount, this.currency);\n" +
"    }\n\n" +
"    @Override\n" +
"    public boolean equals(Object o) {\n" +
"        if (!(o instanceof Price that)) return false;\n" +
"        return Double.compare(amount, that.amount) == 0 && currency.equals(that.currency);\n" +
"    }\n" +
"}\n" +
"// Explication : classe déclarée `final` (pas de sous-classement), tous les champs\n" +
"// non transitoires sont `private final`, et `add()` retourne une nouvelle instance.",
            rubric: [
              { id: "r-1-2-a", label: "`public final class Price` + champs `private final`", pts: 1 },
              { id: "r-1-2-b", label: "Constructeur avec gardes (`currency == null`, `amount < 0`)", pts: 0.75 },
              { id: "r-1-2-c", label: "`add()` renvoie un `new Price(...)` sans modifier `this` + `equals()` + explication `final`", pts: 1.25 }
            ]
          }
        ]
      },
      {
        id: "ex-2",
        title: "Exercice 2 — Code Smells & Refactorings",
        points: 4.5,
        theme: "Code Smells & Refactoring",
        questions: [
          {
            id: "q2-1",
            title: "2.1. Identification de Code Smells sur extrait Java",
            points: 2,
            prompt: "Identifiez 4 Code Smells présents dans la classe ci-dessous, précisez leur famille du cours et le problème conceptuel/empirique qu'ils posent :",
            codeSnippet:
"public class InvoiceService {\n" +
"    public void printLine(int d, int m, int y, Customer c, double priceInt) {\n" +
"        double unusedTax = priceInt * 0.20;\n" +
"        String city = c.getProfile().getAddress().getCity();\n" +
"        System.out.println(c.getName() + \" - \" + city + \" : \" + priceInt);\n" +
"    }\n" +
"}",
            answerText: "1. **Longue liste de paramètres / Groupes de données (Data Clumps)** (`int d, int m, int y, Customer c, double priceInt`) — Famille : *Lack of abstraction*. Problème : risque d'inversion d'arguments (jour/mois), abstraction manquante (`Date`), faible réutilisabilité.\n2. **Code mort** (`double unusedTax = ...`) — Famille : *Comprehensive*. Problème : temps perdu à la lecture et fausse impression de tests insuffisants.\n3. **Chaînes de messages** (`c.getProfile().getAddress().getCity()`) — Famille : *OO Gluttons*. Problème : viole la Loi de Déméter (« Ne parlez qu'à vos amis immédiats »), couplage implicite à toute la chaîne.\n4. **Type inclus dans le nom** (`priceInt`, qui est en plus un `double` !) et **Nom peu explicite** (`d, m, y, c`) — Famille : *Naming*. Problème : nuit à la maintenabilité et à la lisibilité.\n*(On peut aussi relever **Obsession des types primitifs** sur `priceInt` et `d/m/y`.)*",
            rubric: [
              { id: "r-2-1-a", label: "2 smells justes avec famille exacte (Lack of abstraction / Comprehensive / OO Gluttons / Naming)", pts: 1 },
              { id: "r-2-1-b", label: "4 smells justes + principes violés (Loi de Déméter, lisibilité/couverture)", pts: 1 }
            ]
          },
          {
            id: "q2-2",
            title: "2.2. Préconditions Java de refactoring",
            points: 1,
            prompt: "Quelles sont les préconditions Java pour appliquer `Push Down Field` sur un champ d'une classe mère `C`, et pour appliquer `Delete Field` ?",
            answerText: "• **Push Down Field(C, f)** : (1) `f` n'est pas `private` ; (2) `f` n'est référencé par aucune méthode de `C` ; (3) `f` n'est référencé sur aucune instance de `C`.\n• **Delete Field(C, f)** : `f` n'est utilisé/référencé nulle part dans le programme.",
            rubric: [
              { id: "r-2-2-a", label: "3 préconditions exactes de Push Down Field", pts: 0.75 },
              { id: "r-2-2-b", label: "Précondition exacte de Delete Field (jamais référencé)", pts: 0.25 }
            ]
          },
          {
            id: "q2-3",
            title: "2.3. Séquence complète d'extraction du patron Stratégie",
            points: 1.5,
            prompt: "Soit une classe `Report` possédant la méthode `public void exportCsv(OutputStream out)`. Énumérez dans l'ordre les opérations de refactoring permettant d'introduire le patron Stratégie (`ExportStrategy` -> `CsvExportStrategy`) tout en préservant le comportement.",
            answerText: "1. **AddEntity** : Créer l'interface `ExportStrategy` (méthode `export(Report r, OutputStream out)`) et la classe concrète `CsvExportStrategy implements ExportStrategy`.\n2. **AddEntity** : Ajouter un champ privé `strategy` de type `ExportStrategy` dans `Report` et l'initialiser à `new CsvExportStrategy()`.\n3. **Move Method** : Déplacer `exportCsv()` de `Report` vers `CsvExportStrategy` (en laissant une délégation dans `Report`).\n4. **Rename Method / Change Signature** : Renommer `exportCsv()` en `export()` (ou `export(Report, OutputStream)`).\n*(Référence directe CM Refactorings p. 27-28 : Client::writeAsciiOn → WriteStrategy.)*",
            rubric: [
              { id: "r-2-3-a", label: "Création interface/classe stratégie + ajout attribut initialisé dans Report", pts: 0.75 },
              { id: "r-2-3-b", label: "Déplacement de méthode (Move Method) + renommage générique + délégation", pts: 0.75 }
            ]
          }
        ]
      },
      {
        id: "ex-3",
        title: "Exercice 3 — Design Patterns (Théorie + Code Java)",
        points: 7,
        theme: "Design Patterns",
        questions: [
          {
            id: "q3-1",
            title: "3.1. Théorie des patrons",
            points: 1,
            prompt: "1) Qu'est-ce qui est réutilisable dans un patron de conception ?\n2) Pourquoi dit-on que « l'auteur d'un patron est rarement son inventeur » ?",
            answerText: "1) La connaissance et l'expérience de développeurs expérimentés, c'est-à-dire la logique et la stratégie derrière la solution à un problème récurrent (et non du code tout fait).\n2) Parce qu'un patron documente et formalise une solution éprouvée qui existait déjà dans la pratique des développeurs ; son auteur la recense et la décrit plutôt qu'il ne l'invente ex nihilo.",
            rubric: [
              { id: "r-3-1-a", label: "Réutilisable = connaissance / expérience / logique de la solution", pts: 0.5 },
              { id: "r-3-1-b", label: "Auteur ≠ inventeur = formalise des solutions déjà éprouvées", pts: 0.5 }
            ]
          },
          {
            id: "q3-2",
            title: "3.2. Patron Décorateur — `MessageSender`",
            points: 2.5,
            prompt: "Soit une classe concrète existante `MessageSender` ayant une méthode `public void send(String msg)`. Appliquez le patron **Décorateur** pour pouvoir ajouter dynamiquement et de façon composable le chiffrement (`EncryptedSender`, qui préfixe `[ENC]`) et la compression (`CompressedSender`, qui préfixe `[ZIP]`). Donnez tout le code Java (interface, composant concret adapté, décorateur abstrait et 2 décorateurs concrets).",
            codeAnswer:
"public interface Sender {\n" +
"    void send(String msg);\n" +
"}\n\n" +
"public class BasicSender implements Sender {\n" +
"    @Override public void send(String msg) {\n" +
"        System.out.println(msg);\n" +
"    }\n" +
"}\n\n" +
"public abstract class SenderDecorator implements Sender {\n" +
"    protected final Sender wrapped;\n" +
"    protected SenderDecorator(Sender wrapped) {\n" +
"        this.wrapped = Objects.requireNonNull(wrapped);\n" +
"    }\n" +
"    @Override public void send(String msg) { wrapped.send(msg); }\n" +
"}\n\n" +
"public class EncryptedSender extends SenderDecorator {\n" +
"    public EncryptedSender(Sender wrapped) { super(wrapped); }\n" +
"    @Override public void send(String msg) { wrapped.send(\"[ENC]\" + msg); }\n" +
"}\n\n" +
"public class CompressedSender extends SenderDecorator {\n" +
"    public CompressedSender(Sender wrapped) { super(wrapped); }\n" +
"    @Override public void send(String msg) { wrapped.send(\"[ZIP]\" + msg); }\n" +
"}",
            rubric: [
              { id: "r-3-2-a", label: "Extraction d'une interface `Sender` implémentée par `BasicSender` et le décorateur", pts: 0.75 },
              { id: "r-3-2-b", label: "Décorateur abstrait agrégeant un `Sender` et déléguant `send()`", pts: 0.75 },
              { id: "r-3-2-c", label: "Les 2 décorateurs concrets transformant `msg` et appelant `wrapped.send(...)`", pts: 1 }
            ]
          },
          {
            id: "q3-3",
            title: "3.3. Patron État — Machine à états `Order`",
            points: 2.5,
            prompt: "Une commande `Order` démarre à l'état `Pending`. Les opérations valides sont :\n• Depuis `Pending` : `pay()` → `Paid` ; `cancel()` → `Cancelled`.\n• Depuis `Paid` : `ship()` → `Shipped`.\nTout appel d'une opération dans un état inapproprié doit lever `IllegalStateException`.\n1) Comparez brièvement l'approche par Énumération vs le Patron État.\n2) Codez en Java `Order`, l'interface `OrderState` (avec `default`), et les états `Pending` et `Paid`.",
            codeAnswer:
"// 1) Enum : plus rapide mais moins maintenable/extensible (conditionnelles dispersées).\n" +
"//    Patron État : appel un peu plus lent, mais très maintenable et facilement extensible.\n\n" +
"public interface OrderState {\n" +
"    default void pay()    { throw new IllegalStateException(); }\n" +
"    default void cancel() { throw new IllegalStateException(); }\n" +
"    default void ship()   { throw new IllegalStateException(); }\n" +
"}\n\n" +
"public class Order {\n" +
"    private OrderState state = new Pending(this);\n" +
"    public void pay()    { state.pay(); }\n" +
"    public void cancel() { state.cancel(); }\n" +
"    public void ship()   { state.ship(); }\n" +
"    void setStatePaid()      { state = new Paid(this); }\n" +
"    void setStateCancelled() { state = new Cancelled(this); }\n" +
"    void setStateShipped()   { state = new Shipped(this); }\n" +
"}\n\n" +
"public class Pending implements OrderState {\n" +
"    private final Order order;\n" +
"    public Pending(Order order) { this.order = order; }\n" +
"    @Override public void pay()    { order.setStatePaid(); }\n" +
"    @Override public void cancel() { order.setStateCancelled(); }\n" +
"}\n\n" +
"public class Paid implements OrderState {\n" +
"    private final Order order;\n" +
"    public Paid(Order order) { this.order = order; }\n" +
"    @Override public void ship() { order.setStateShipped(); }\n" +
"}",
            rubric: [
              { id: "r-3-3-a", label: "Comparaison Enum vs État (rapidité vs maintenabilité/extensibilité)", pts: 0.5 },
              { id: "r-3-3-b", label: "Interface `OrderState` avec méthodes `default` lançant `IllegalStateException`", pts: 0.75 },
              { id: "r-3-3-c", label: "Classe `Order` + transitions dans `Pending` et `Paid`", pts: 1.25 }
            ]
          },
          {
            id: "q3-4",
            title: "3.4. Singleton thread-safe & paresseux",
            points: 1,
            prompt: "Implémentez `AppConfig` avec le patron Singleton en assurant l'initialisation paresseuse ET la sûreté multithread, puis citez 2 inconvénients du Singleton.",
            codeAnswer:
"public class AppConfig {\n" +
"    private AppConfig() {}\n" +
"    public static AppConfig getInstance() { return Holder.INSTANCE; }\n" +
"    private static class Holder {\n" +
"        private static final AppConfig INSTANCE = new AppConfig();\n" +
"    }\n" +
"}\n" +
"// Inconvénients (2 parmi 4) : enfreint SRP ; réduit la testabilité des clients ;\n" +
"// masque une mauvaise conception ; version naïve non thread-safe.",
            rubric: [
              { id: "r-3-4-a", label: "Constructeur privé + Holder interne statique avec instance final", pts: 0.5 },
              { id: "r-3-4-b", label: "2 inconvénients exacts du cours", pts: 0.5 }
            ]
          }
        ]
      },
      {
        id: "ex-4",
        title: "Exercice 4 — Tests Logiciels (Théorie + JUnit 5)",
        points: 4.5,
        theme: "Tests Logiciels",
        questions: [
          {
            id: "q4-1",
            title: "4.1. Unité, propriétés et quantité de code exécuté",
            points: 1.5,
            prompt: "1) Définissez « unité ».\n2) Définissez les 3 propriétés : Isolation, Reproductibilité, Atomicité.\n3) Un test unitaire doit-il exécuter le plus ou le moins de code possible ? Justifiez.",
            answerText: "1) Une unité est la plus petite partie testable d'un logiciel.\n2) • **Isolation** : un test ne dépend jamais d'autres tests ni de leur ordre d'exécution.\n   • **Reproductibilité** : plusieurs exécutions sur un logiciel inchangé donnent systématiquement le même résultat.\n   • **Atomicité** : un test réussit ou échoue, il ne peut pas réussir partiellement.\n3) Le **moins de code possible** : si le test échoue, la localisation de l'erreur est plus simple car le domaine de recherche est réduit.",
            rubric: [
              { id: "r-4-1-a", label: "Définition exacte d'unité", pts: 0.25 },
              { id: "r-4-1-b", label: "Définition des 3 propriétés (Isolation, Reproductibilité, Atomicité)", pts: 0.75 },
              { id: "r-4-1-c", label: "Moins de code possible + justification localisation erreur", pts: 0.5 }
            ]
          },
          {
            id: "q4-2",
            title: "4.2. Maven Surefire vs Failsafe et approches d'intégration",
            points: 1,
            prompt: "1) Distinguez Maven Surefire et Maven Failsafe (phase et conventions de nommage).\n2) Différence entre intégration ascendante (Bottom-Up) et descendante (Top-Down).",
            answerText: "1) • **Surefire** (phase `test`) exécute les tests unitaires nommés `**/Test*.java` et `**/*Test.java` (ignore `*Abstract*`).\n   • **Failsafe** (phase `integration-test`) exécute les tests d'intégration nommés `**/IT*.java`, `**/*IT.java`, `**/*ITCase.java`.\n2) • **Bottom-Up** : partir des feuilles de l'arbre de dépendances et remonter vers la racine.\n   • **Top-Down** : partir de la racine et descendre vers les feuilles.",
            rubric: [
              { id: "r-4-2-a", label: "Surefire (Test) vs Failsafe (IT / integration-test)", pts: 0.5 },
              { id: "r-4-2-b", label: "Bottom-Up (feuilles → racine) vs Top-Down (racine → feuilles)", pts: 0.5 }
            ]
          },
          {
            id: "q4-3",
            title: "4.3. Écriture de tests JUnit 5 pour la classe `Price`",
            points: 2,
            prompt: "Écrivez une classe `PriceTest` en JUnit 5 utilisant `@BeforeEach`, un `@Test` (avec `@DisplayName`, commentaires Given/When/Then, variables `expected`/`actual`) testant `Price::add`, et un `@ParameterizedTest` (`@ValueSource`) vérifiant qu'un montant négatif lève `IllegalArgumentException`.",
            codeAnswer:
"class PriceTest {\n" +
"    private Price tenEur;\n\n" +
"    @BeforeEach\n" +
"    void setup() { tenEur = new Price(10.0, \"EUR\"); }\n\n" +
"    @Test\n" +
"    @DisplayName(\"Adding two prices with same currency sums their amounts\")\n" +
"    void add_sameCurrency_returnsSummedPrice() {\n" +
"        // Given\n" +
"        Price fiveEur = new Price(5.0, \"EUR\");\n" +
"        Price expected = new Price(15.0, \"EUR\");\n" +
"        // When\n" +
"        Price actual = tenEur.add(fiveEur);\n" +
"        // Then\n" +
"        assertEquals(expected, actual);\n" +
"    }\n\n" +
"    @ParameterizedTest\n" +
"    @ValueSource(doubles = {-0.01, -1.0, -100.0})\n" +
"    void constructor_negativeAmount_throwsException(double invalidAmount) {\n" +
"        assertThrows(IllegalArgumentException.class,\n" +
"            () -> new Price(invalidAmount, \"EUR\"));\n" +
"    }\n" +
"}",
            rubric: [
              { id: "r-4-3-a", label: "`@BeforeEach` initialisant la fixture", pts: 0.5 },
              { id: "r-4-3-b", label: "`@Test` + `@DisplayName` + Given/When/Then + `assertEquals(expected, actual)`", pts: 0.75 },
              { id: "r-4-3-c", label: "`@ParameterizedTest` + `@ValueSource` + `assertThrows`", pts: 0.75 }
            ]
          }
        ]
      }
    ],
    bonus: {
      title: "Bonus (+2 pts hors barème) — Intro, Mapping UML & Évolution",
      points: 2,
      questions: [
        {
          id: "q-bonus",
          title: "Question Bonus",
          points: 2,
          prompt: "1) Expliquez la différence entre Construction et Évolution logicielle.\n2) Citez les 4 types de maintenance avec leur ordre de grandeur en %.",
          answerText: "1) Construction = créer un logiciel fonctionnel et pertinent (codage, vérification, TU, TI, débogage). Évolution = activités de programmation visant à produire une nouvelle version à partir d'une version opérationnelle antérieure.\n2) Perfective (50–55 %), Adaptative (20–25 %), Corrective (~20 %), Préventive (~5 %).",
          rubric: [
            { id: "r-b-1", label: "Distinction Construction vs Évolution", pts: 1 },
            { id: "r-b-2", label: "4 types de maintenance + pourcentages", pts: 1 }
          ]
        }
      ]
    }
  };

  window.CEL.annales = [
    {
      id: "exam-2025",
      title: "Examen 2025-26",
      url: "https://gl.univ-nantes.io/construction/workbook/workbook/2025/annales/examen-2025/",
      tags: ["Intro", "UML", "Refactorings", "Tests", "Patron État"],
      items: [
        {
          q: "1. Construction vs Mise en œuvre ; Construction vs Évolution",
          a: "Mise en œuvre = ancienne phase en cascade (traduire conception → code avant test). Construction = activité combinant conception, codage, TU et TI. Évolution = produire une nouvelle version depuis une version opérationnelle antérieure."
        },
        {
          q: "2. Inconvénients d'UML ; Avantages des Getters/Setters (vs naïve et wrappers) ; Stratégie d'implémentation",
          a: "UML : syntaxe unique multi-contextes → risque de confusion ; pas de sémantique unique. Getters/Setters : respecte l'encapsulation + lecture seule/dérivés (wrt naïve) ; moins de mémoire & pas de prolifération d'objets (wrt wrappers). Stratégie = règles traduisant UML en code."
        },
        {
          q: "3. Origines des refactorings ; Opérations de base sur classes / attributs / méthodes",
          a: "Origines : maintenance/évolution, développement d'applications, développement de frameworks. Classes : Add, Remove, Rename. Attributs : + Move, PushDown, PullUp. Méthodes (hors intra) : + Changement de signature."
        },
        {
          q: "4. Unité ; 3 propriétés d'un bon TU ; Plus ou moins de code ?",
          a: "Unité = plus petite partie testable. Propriétés : Isolation, Reproductibilité, Atomicité. Moins de code possible = localisation d'erreur plus simple."
        },
        {
          q: "5. Machine à états Thread (Enum vs Patron État) ; Qu'est-ce qui est réutilisable dans un pattern ?",
          a: "Enum = plus rapide mais moins maintenable/extensible. Patron État = légèrement plus lent mais extensible & maintenable (tout le code d'un état dans sa classe). Code Java : interface ThreadState avec default IllegalStateException + Ready/Running/Blocked/Terminated. Réutilisable = connaissance, expérience, logique derrière la solution."
        }
      ]
    },
    {
      id: "exam-2024",
      title: "Examen 2024-25",
      url: "https://gl.univ-nantes.io/construction/workbook/workbook/2025/annales/examen-2024/",
      tags: ["Défensive vs Assertive", "Wrappers", "Refactorings"],
      items: [
        {
          q: "1. Réfuter l'utilisation d'assert à la place d'une garde dans Person::setName()",
          a: "Méthode publique (clients inconnus, préconditions aux clients non envisageables) ; erreurs gérables par le client contrairement à assert qui stoppe l'exécution ; un argument null peut réellement arriver alors qu'assert vérifie l'impossible."
        },
        {
          q: "2. Séquence de 12 opérations de refactoring pour passer Person (Getter/Setter) à NameWrapper + code final",
          a: "AddEntity(NameWrapper) → Rename(name→value) → AddEntity(name:NameWrapper) → Visibility package(NAME_INITIAL_VALUE) → MoveStaticField → Visibility package(value) → MoveInstanceField → MoveInstanceMethod ×4 → Visibility private(value)."
        }
      ]
    },
    {
      id: "cc-2025",
      title: "Contrôle continu 2025-26",
      url: "https://gl.univ-nantes.io/construction/workbook/workbook/2025/annales/cc-2025/",
      tags: ["Immutabilité", "Gardes", "JUnit 5", "Décorateur"],
      items: [
        {
          q: "1. Implémenter ImmutableRGB + equals + invert() + explication immutabilité + null + test JUnit",
          a: "public final class ImmutableRGB, champs private final, gardes dans constructeur, invert() retourne new ImmutableRGB(...), primitives ne peuvent être null, annotations ne bloquent pas à runtime, assert déconseillé en constructeur public, @Test assertEquals(expected, actual.invert())."
        },
        {
          q: "2. Patron Décorateur sur Character (ShieldDecorator ×3, SwordDecorator ×5)",
          a: "Extraire interface Character, renommer/adapter RealCharacter implements Character, coder ShieldDecorator et SwordDecorator implémentant Character et déléguant à `private final Character character`."
        }
      ]
    },
    {
      id: "cc-2024",
      title: "Contrôle continu 2024-25",
      url: "https://gl.univ-nantes.io/construction/workbook/workbook/2025/annales/cc-2024/",
      tags: ["Refactorings", "Immutabilité", "Association 1-1", "Singleton"],
      items: [
        {
          q: "1. Opération vs Activité de refactoring ; Push Down Field + ses 3 préconditions Java",
          a: "Préconditions Push Down Field : non privé ; non référencé par les méthodes de C ; non référencé sur les instances de C."
        },
        {
          q: "2. ImmutableCollection<T> (add, remove, size)",
          a: "final class, tableau `private final T[]`, gardes Preconditions.checkNotNull, add/remove retournent une nouvelle ImmutableCollection<> sans modifier `this`."
        },
        {
          q: "3. Event::setTask(Task) avec intégrité référentielle 1-1",
          a: "this.unsetTask(); task.unsetEvent(); task.basicSetEvent(this); this.basicSetTask(task);"
        },
        {
          q: "4. Singleton : objectif, applicabilité et classe System avec Holder",
          a: "Constructeur privé + `getInstance()` renvoyant `Holder.instance`."
        }
      ]
    },
    {
      id: "cc-2023",
      title: "Contrôle continu 2023-24",
      url: "https://gl.univ-nantes.io/construction/workbook/workbook/2025/annales/cc-2023/",
      tags: ["Défensive/Assertive", "@Nonnull", "Flyweight", "Singleton", "Décorateur", "UML"],
      items: [
        {
          q: "1. Analyse d'ArrayList : gardes (get), assertions (resolve) et @Nonnull (add)",
          a: "Gardes empêchent accès hors bornes ; assertions documentent et empêchent l'impossible si la classe évolue ; @Nonnull = analyse statique, zéro impact runtime."
        },
        {
          q: "2. Flyweight (IntegerCache), Singleton, Décorateur sur Character",
          a: "Flyweight réduit l'empreinte mémoire sur beaucoup de petits objets (java.lang.Integer). Décorateur avec ICharacter + AbstractDecorator."
        },
        {
          q: "3-4. Lecture diagramme de classes UML Personnage/Kart + diagramme d'objets",
          a: "Identifier classes, attributs, association bidirectionnelle, rôles (`pilote`, `karts`), multiplicités (`[0..1]`, `[*]`), puis liens entre instances."
        }
      ]
    }
  ];
})();
