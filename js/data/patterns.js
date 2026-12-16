(function () {
  'use strict';

  window.CEL = window.CEL || {};

  // Helper court pour construire des SVG UML nets, adaptatifs clair/sombre
  function umlSvg(width, height, body) {
    return (
      '<svg viewBox="0 0 ' + width + ' ' + height + '" width="' + width + '" height="' + height + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme UML">' +
        '<defs>' +
          '<marker id="arrow-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
            '<path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--uml-border)" stroke-width="1.5"/>' +
          '</marker>' +
          '<marker id="arrow-inherit" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">' +
            '<polygon points="1,1 11,6 1,11" fill="var(--uml-bg)" stroke="var(--uml-border)" stroke-width="1.5"/>' +
          '</marker>' +
          '<marker id="diamond-open" viewBox="0 0 14 10" refX="1" refY="5" markerWidth="11" markerHeight="8" orient="auto">' +
            '<polygon points="1,5 7,1 13,5 7,9" fill="var(--uml-bg)" stroke="var(--uml-border)" stroke-width="1.4"/>' +
          '</marker>' +
          '<marker id="diamond-fill" viewBox="0 0 14 10" refX="1" refY="5" markerWidth="11" markerHeight="8" orient="auto">' +
            '<polygon points="1,5 7,1 13,5 7,9" fill="var(--uml-border)" stroke="var(--uml-border)" stroke-width="1.2"/>' +
          '</marker>' +
        '</defs>' +
        body +
      '</svg>'
    );
  }

  function umlClass(x, y, w, h, title, stereo, bodyLines, isAbstract) {
    const headH = stereo ? 36 : 26;
    const minH = headH + (bodyLines && bodyLines.length ? 14 + bodyLines.length * 14 : 10);
    const boxH = Math.max(h, minH);
    const titleY = stereo ? y + 28 : y + 18;
    const style = isAbstract ? 'font-style:italic;' : '';
    let linesSvg = '';
    (bodyLines || []).forEach(function (ln, idx) {
      linesSvg += '<text x="' + (x + 8) + '" y="' + (y + headH + 15 + idx * 14) + '" font-family="JetBrains Mono, monospace" font-size="10.2" fill="var(--uml-text)">' + ln + '</text>';
    });
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + boxH + '" rx="4" fill="var(--uml-bg)" stroke="var(--uml-border)" stroke-width="1.5"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + headH + '" rx="4" fill="var(--uml-header)" stroke="var(--uml-border)" stroke-width="1.5"/>' +
      (stereo ? '<text x="' + (x + w / 2) + '" y="' + (y + 13) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" fill="var(--uml-muted)">' + stereo + '</text>' : '') +
      '<text x="' + (x + w / 2) + '" y="' + titleY + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="11.5" fill="var(--uml-text)" style="' + style + '">' + title + '</text>' +
      linesSvg
    );
  }

  window.CEL.patterns = {
    theory: {
      definition: "Un patron de conception est une solution générale et réutilisable à un problème fréquent dans un contexte donné (Christopher Alexander : « règle en trois parties exprimant une relation entre un contexte, un problème et une solution »).",
      keyStatement: "« Les patrons ne sont pas du code, mais seulement de la documentation. » Ils rassemblent la connaissance et l'expérience de développeurs expérimentés (la logique derrière la solution). L'auteur d'un patron est rarement son inventeur.",
      chessAnalogy: [
        "1. Apprendre les règles (algorithmes, structures de données, langages).",
        "2. Apprendre les principes (programmation structurée, modulaire, orientée objet, générique).",
        "3. Devenir maître en étudiant le travail des autres : comprendre, mémoriser et appliquer des patrons."
      ],
      history: [
        "1964–1979 : Christopher Alexander (architecte) — Notes on the Synthesis of Form (1964), A Pattern Language (1977), The Timeless Way of Building (1979 : ne pas appliquer une recette mécaniquement).",
        "1987 : Ward Cunningham & Kent Beck (OOPSLA'87) — introduction en programmation objet.",
        "1991 : Jim Coplien (idiomes C++) ; conférences PLoP (Hillside Group).",
        "1994/1995 : Gang of Four (GoF) — Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides : Design Patterns."
      ],
      sixElements: [
        { name: "1. Nom", desc: "Dénomination significative reflétant le principe (généralement fondée sur la solution) ; enrichit le vocabulaire d'équipe." },
        { name: "2. Contexte", desc: "Place dans le système : langages, dimensions, portée, performances ou contraintes d'applicabilité." },
        { name: "3. Problème", desc: "C'est le premier élément que l'on examine. Question ou énoncé dont la compréhension passe par l'analyse des forces." },
        { name: "4. Forces", desc: "Besoins, contraintes et objectifs souvent contradictoires imposant des compromis (perf, simplicité, maintenabilité)." },
        { name: "5. Solution", desc: "Organisation équilibrant les forces, responsabilités et interactions (adaptée au contexte, représentable en UML)." },
        { name: "6. Auteur et Date", desc: "Traçabilité ; règle clé : l'auteur d'un patron est rarement son inventeur." }
      ],
      top9CM: ["Composite", "Strategy", "State", "Command", "Iterator", "Proxy", "Template Method", "Facade", "Null Object"],
      limits: [
        "Micro-architectures : ne garantissent pas une bonne architecture globale.",
        "Ne couvrent pas toutes les décisions de conception (créativité requise).",
        "Ne doivent pas être appliqués à tout prix (attention à la sur-ingénierie / généralité spéculative)."
      ]
    },

    variabilityTable: [
      { variability: "Algorithmes", patterns: "Strategy, Visitor", source: "CM Refactorings p. 26" },
      { variability: "Actions", patterns: "Command", source: "CM Refactorings p. 26" },
      { variability: "Implémentation", patterns: "Bridge (Pont)", source: "CM Refactorings p. 26 + QCM 1.3" },
      { variability: "Réaction au changement", patterns: "Observer", source: "CM Refactorings p. 26 + QCM 1.16" },
      { variability: "Interactions entre objets", patterns: "Mediator", source: "CM Refactorings p. 26 + QCM 1.14" },
      { variability: "Objet créé", patterns: "Factory Method, Abstract Factory, Prototype", source: "CM Refactorings p. 26" },
      { variability: "Structure créée", patterns: "Builder (Monteur)", source: "CM Refactorings p. 26 + QCM 1.4" },
      { variability: "Algorithme de parcours", patterns: "Iterator", source: "CM Refactorings p. 26" },
      { variability: "Interfaces d'objet", patterns: "Adapter", source: "CM Refactorings p. 26 + QCM 1.2" },
      { variability: "Comportement d'objet", patterns: "Decorator (dynamique), State (selon état)", source: "CM Refactorings p. 26" },
      { variability: "Cas null sans vérification répétée", patterns: "Null Object (hors GoF)", source: "CM 4.3 + CM Refactorings p. 34" },
      { variability: "Grand nombre de petits objets", patterns: "Flyweight (Poids-mouche)", source: "CM 4.4 + CC 2023" },
      { variability: "Contrôle d'accès / initialisation paresseuse", patterns: "Proxy", source: "CM 5.4" },
      { variability: "Squelette d'algorithme + points d'extension", patterns: "Template Method (Hooks)", source: "CM 5.5" },
      { variability: "Interface simple devant un sous-système", patterns: "Facade", source: "CM 5.6" },
      { variability: "Instance unique + point d'accès global", patterns: "Singleton", source: "CM 4.1 + CC 2023/2024" },
      { variability: "Hiérarchie arborescente partie-tout", patterns: "Composite", source: "CM 4.5" }
    ],

    list: [
      {
        id: "decorator",
        nameFr: "Décorateur",
        nameEn: "Decorator",
        family: "Structure",
        priority: "must-code",
        isTop9CM: false,
        examHistory: "CC 2023-24, CC 2025-26 (Character + ShieldDecorator ×3 + SwordDecorator ×5)",
        intention: "Ajouter dynamiquement et de façon transparente un comportement à un objet individuel sans affecter les autres objets, en offrant une alternative souple à l'héritage.",
        problem: "L'héritage statique crée une explosion combinatoire de sous-classes dès que les options/équipements peuvent être cumulés (ex. Starbuzz Coffee : HouseBlendWithSteamedMilkAndMocha).",
        applicability: [
          "Ajouter dynamiquement et de façon transparente des responsabilités à un objet.",
          "Ajouter un comportement qui pourra être retiré ultérieurement.",
          "Lorsque l'extension par sous-classes est impraticable (explosion combinatoire)."
        ],
        participants: [
          "Component (interface/abstraite) : contrat commun aux objets décorables et décorateurs.",
          "ConcreteComponent : l'objet de base auquel on ajoute des responsabilités.",
          "Decorator (abstraite, optionnelle) : implémente Component et agrège 1 Component ; délègue par défaut.",
          "ConcreteDecorator : ajoute son comportement avant/après la délégation au composant encapsulé."
        ],
        umlSvg: umlSvg(470, 215,
          umlClass(165, 10, 140, 64, "Component", "&lt;&lt;interface&gt;&gt;", ["+ operation()"], true) +
          umlClass(20, 122, 150, 56, "ConcreteComponent", "", ["+ operation()"], false) +
          umlClass(260, 122, 190, 68, "Decorator", "&lt;&lt;abstract&gt;&gt;", ["- component : Component", "+ operation()"], true) +
          '<path d="M95,122 L95,94 L215,94 L215,74" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<path d="M350,122 L350,94 L255,94 L255,74" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<path d="M450,145 L464,145 L464,38 L305,38" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-start="url(#diamond-open)" marker-end="url(#arrow-open)"/>' +
          '<text x="392" y="31" font-size="10" fill="var(--uml-muted)" font-family="JetBrains Mono">1 component</text>'
        ),
        javaCode:
"// 1. Interface Component (indispensable : les décorateurs n'héritent PAS de RealCharacter)\n" +
"public interface Character {\n" +
"    int attack();\n" +
"    int defend();\n" +
"    void receiveHit(int intensity);\n" +
"}\n\n" +
"// 2. Décorateur abstrait (factorise la délégation)\n" +
"public abstract class AbstractDecorator implements Character {\n" +
"    protected final Character character;\n" +
"    protected AbstractDecorator(Character character) {\n" +
"        this.character = Objects.requireNonNull(character);\n" +
"    }\n" +
"    @Override public int attack() { return character.attack(); }\n" +
"    @Override public int defend() { return character.defend(); }\n" +
"    @Override public void receiveHit(int i) { character.receiveHit(i); }\n" +
"}\n\n" +
"// 3. Décorateurs concrets (CC 2023 & CC 2025)\n" +
"public class ShieldDecorator extends AbstractDecorator {\n" +
"    public ShieldDecorator(Character c) { super(c); }\n" +
"    @Override public int defend() { return character.defend() * 3; }\n" +
"}\n" +
"public class SwordDecorator extends AbstractDecorator {\n" +
"    public SwordDecorator(Character c) { super(c); }\n" +
"    @Override public int attack() { return character.attack() * 5; }\n" +
"}",
        variantsOrTraps: [
          "Piège d'examen : les décorateurs ne doivent PAS hériter de la classe concrète Character (sinon ils dupliquent ses attributs life/strength). Il faut extraire une interface Component.",
          "La classe abstraite Decorator peut être omise s'il n'y a qu'un seul décorateur (ex. SynchronizedCollection dans JDK ou CC 2025).",
          "Conformité des interfaces et légèreté de Component (le moins d'attributs possible)."
        ],
        pros: [
          "Plus flexible que l'héritage (ajout/retrait dynamique, composition en chaîne).",
          "Évite les classes lourdes et complexes au sommet de la hiérarchie."
        ],
        cons: [
          "Les composants et les décorateurs ne sont pas identiques (les comparaisons d'identité ou equals peuvent échouer).",
          "Peut provoquer une prolifération de petits objets."
        ],
        jdkExamples: [
          "java.io : InputStream <- FileInputStream / FilterInputStream <- DataInputStream, BufferedInputStream.",
          "JCF : Collections.synchronizedCollection(c), Collections.unmodifiableCollection(c).",
          "TD 3.3.4 : SizeLimitedList<E> décorant List<E> pour nicknames [1..3]."
        ]
      },
      {
        id: "state",
        nameFr: "État",
        nameEn: "State",
        family: "Comportement",
        priority: "must-code",
        isTop9CM: true,
        examHistory: "Examen 2025-26 (Thread : Enum vs Patron État), CM 2.2 (TCP/IP), TD 3.6.2 (Connection)",
        intention: "Permettre à un objet de modifier son comportement lorsque son état interne change, tout en isolant chaque état dans une classe dédiée sans disperser de conditionnelles.",
        problem: "Une machine à états codée avec une énumération remplit toutes les méthodes de if/switch sur l'état courant, ce qui rend l'ajout de nouveaux états fragile et difficile à maintenir.",
        applicability: [
          "Le comportement d'un objet dépend de son état et doit changer dynamiquement à l'exécution.",
          "Les opérations contiennent de longues instructions conditionnelles multi-branches basées sur l'état."
        ],
        participants: [
          "Context (ex. Thread, TCP/IP, Connection) : maintient l'état courant et délègue les opérations à cet objet état.",
          "State (interface ou classe abstraite, ex. ThreadState) : déclare les opérations dépendantes de l'état (avec default throw new IllegalStateException()).",
          "ConcreteState (Ready, Running, Blocked, Terminated) : implémente le comportement spécifique à un état et déclenche les transitions."
        ],
        umlSvg: umlSvg(480, 225,
          umlClass(10, 18, 152, 96, "Thread (Context)", "", ["- state : ThreadState", "+ run()", "+ sleep()", "+ interrupt()"], false) +
          umlClass(232, 14, 232, 94, "ThreadState", "&lt;&lt;interface&gt;&gt;", ["+ default run() : throw", "+ default sleep() : throw", "+ default interrupt() : throw"], true) +
          umlClass(170, 144, 88, 66, "Ready", "", ["+ run()"], false) +
          umlClass(270, 144, 102, 68, "Running", "", ["+ sleep()", "+ interrupt()"], false) +
          umlClass(384, 144, 86, 66, "Blocked", "", ["+ timeout()"], false) +
          '<line x1="162" y1="54" x2="232" y2="54" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>' +
          '<text x="197" y="46" text-anchor="middle" font-size="9.5" fill="var(--uml-muted)" font-family="JetBrains Mono">1 state</text>' +
          '<path d="M214,144 L214,124 L348,124 L348,108" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<line x1="321" y1="144" x2="321" y2="124" stroke="var(--uml-border)" stroke-width="1.5"/>' +
          '<path d="M427,144 L427,124 L348,124" fill="none" stroke="var(--uml-border)" stroke-width="1.5"/>'
        ),
        javaCode:
"// Version Patron État (Corrigé officiel Examen 2025-26)\n" +
"public interface ThreadState {\n" +
"    default void interrupt() { throw new IllegalStateException(); }\n" +
"    default void run()       { throw new IllegalStateException(); }\n" +
"    default void sleep()     { throw new IllegalStateException(); }\n" +
"    default void timeout()   { throw new IllegalStateException(); }\n" +
"}\n\n" +
"public class Thread {\n" +
"    private ThreadState state = new Ready(this);\n" +
"    public void run()       { state.run(); }\n" +
"    public void sleep()     { state.sleep(); }\n" +
"    public void interrupt() { state.interrupt(); }\n" +
"    void setStateRunning()    { state = new Running(this); }\n" +
"    void setStateBlocked()    { state = new Blocked(this); }\n" +
"    void setStateTerminated() { state = new Terminated(this); }\n" +
"}\n\n" +
"public class Ready implements ThreadState {\n" +
"    private final Thread thread;\n" +
"    public Ready(Thread thread) { this.thread = thread; }\n" +
"    @Override public void run() { thread.setStateRunning(); }\n" +
"}",
        variantsOrTraps: [
          "Enum vs Patron État (Question exacte Examen 2025) : L'Enum est plus rapide à l'exécution (simple comparaison), mais moins maintenable et difficile à étendre. Le Patron État est légèrement plus lent (appel de méthode), mais bien plus extensible et maintenable (tout le code d'un état est regroupé dans sa classe).",
          "Qui gère les transitions ? Le Contexte (moins robuste) ou les États concrets (nécessite une interface package/méthodes sur le Contexte).",
          "Partage : les instances d'états peuvent être partagées entre plusieurs contextes (Singleton/Flyweight) si elles ne stockent pas d'attributs propres."
        ],
        pros: [
          "Supprime les longues conditionnelles dispersées dans le Contexte.",
          "Très extensible (ajouter un état = ajouter une classe) et très cohésif."
        ],
        cons: [
          "Une nouvelle classe créée pour chaque état (alourdit la structure si peu d'états).",
          "Légèrement plus lent qu'une simple comparaison d'énumération."
        ],
        jdkExamples: [
          "CM 2.2 : Protocole TCP/IP (Open, Close, Idle) et outils de dessin (HotDraw / Unidraw).",
          "TD 3.6.2 : Connection (Offline / Online : FreeForChat, NotAvailable, Available)."
        ]
      },
      {
        id: "singleton",
        nameFr: "Singleton",
        nameEn: "Singleton",
        family: "Création",
        priority: "must-code",
        isTop9CM: false,
        examHistory: "CC 2023-24 (objectif), CC 2024-25 (objectif + coder System avec Holder), TD 3.3.2",
        intention: "Garantir qu'une classe ne possède qu'une seule instance, fournir un point d'accès global à cette instance et encapsuler l'instanciation paresseuse (initialisation juste-à-temps).",
        problem: "Une variable globale rend un objet accessible mais n'empêche pas d'en créer d'autres instances. Il faut confier à la classe elle-même le contrôle de son unicité.",
        applicability: [
          "Il doit exister exactement une instance d'une classe, accessible depuis un point d'accès bien connu (file d'impression, config, logger, fabrique d'ID).",
          "L'unique instance doit pouvoir être étendue par sous-classe sans modifier le code client."
        ],
        participants: [
          "Singleton : déclare un constructeur privé (-make / -Singleton()), une référence statique privée (uniqueInstance) et une méthode statique publique (+getInstance() : Singleton)."
        ],
        umlSvg: umlSvg(320, 145,
          umlClass(55, 22, 210, 96, "Singleton", "", ["- uniqueInstance : Singleton {static}", "- Singleton()", "+ getInstance() : Singleton {static}"], false) +
          '<path d="M265,48 L295,48 L295,95 L265,95" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>' +
          '<text x="275" y="42" font-size="9.5" fill="var(--uml-muted)" font-family="JetBrains Mono">[1]</text>'
        ),
        javaCode:
"// Version recommandée en examen (CC 2024-25 & CM 4.1 p. 10) : idiome Holder\n" +
"// Assure : (1) initialisation paresseuse ET (2) sûreté multithread\n" +
"public class System {\n" +
"    private System() {\n" +
"        // Constructeur privé : interdit new System() depuis l'extérieur\n" +
"    }\n\n" +
"    public static System getInstance() {\n" +
"        return Holder.INSTANCE;\n" +
"    }\n\n" +
"    private static class Holder {\n" +
"        private static final System INSTANCE = new System();\n" +
"    }\n" +
"}\n\n" +
"// ⚠️ Piège à éviter en multithread : la version naive if (instance == null)\n" +
"// peut créer plusieurs instances si deux threads entrent en même temps.",
        variantsOrTraps: [
          "La version naive (if (instance == null) instance = new Singleton()) n'est PAS sûre en environnement multithread.",
          "L'idiome Holder (classe statique interne) garantit à la fois lazy initialization et thread-safety grâce au mécanisme de chargement de classe de la JVM.",
          "Support natif dans d'autres langages : object en Scala, @Singleton en Groovy, module Singleton en Ruby."
        ],
        pros: [
          "Accès contrôlé à l'unique instance.",
          "Réduction de l'espace de noms (évite les variables globales).",
          "Possibilité de faire varier le nombre d'instances (évolutif).",
          "Plus flexible que des méthodes purement statiques (permet sous-classement/interfaces)."
        ],
        cons: [
          "Enfreint le principe de responsabilité unique (SRP : gère sa logique métier + son cycle de vie).",
          "Peut masquer une mauvaise conception (couplage fort caché entre composants).",
          "Risque multithread sur l'implémentation naive.",
          "Réduit la contrôlabilité des clients, qui deviennent plus difficiles à tester (état global persistant)."
        ],
        jdkExamples: [
          "java.lang.Runtime.getRuntime()",
          "TD 3.3.2 : Factory d'identifiants uniques pour Any.",
          "CM 4.3 / 5.8 : Souvent combiné avec Null Object et Abstract Factory."
        ]
      },
      {
        id: "strategy",
        nameFr: "Stratégie",
        nameEn: "Strategy",
        family: "Comportement",
        priority: "must-code",
        isTop9CM: true,
        examHistory: "QCM 1.21, CM Refactorings p. 26–29 (Client::writeOn → WriteStrategy), TD 3.5.2 (CapitalStrategy)",
        intention: "Définir une famille d'algorithmes, encapsuler chacun d'eux dans une classe et les rendre interchangeables pour faire varier l'algorithme indépendamment des clients.",
        problem: "Une classe contient plusieurs variantes d'un algorithme (ex. tri, export HTML/XML/CSV) séparées par des conditionnelles ou nécessite des sous-classes uniquement pour changer un comportement.",
        applicability: [
          "De nombreuses classes apparentées ne diffèrent que par leur comportement.",
          "Besoin de plusieurs variantes d'un algorithme (compromis espace/temps).",
          "Un algorithme manipule des données cachées aux clients.",
          "Une classe possède de multiples conditionnelles sélectionnant différents comportements."
        ],
        participants: [
          "Context (ex. SortedList, Collections, Client) : conserve une référence vers Strategy et lui délègue.",
          "Strategy (interface/abstraite) : interface commune à toute la famille d'algorithmes.",
          "ConcreteStrategy (ex. BubbleSort, QuickSort, AsciiStrategy) : implémente un algorithme précis."
        ],
        umlSvg: umlSvg(470, 195,
          umlClass(15, 22, 150, 68, "Context", "", ["- strategy : Strategy", "+ setStrategy(s)", "+ execute()"], false) +
          umlClass(245, 22, 195, 58, "Strategy", "&lt;&lt;interface&gt;&gt;", ["+ algorithmInterface()"], true) +
          umlClass(200, 128, 125, 50, "ConcreteStrategyA", "", ["+ algorithm()"], false) +
          umlClass(340, 128, 125, 50, "ConcreteStrategyB", "", ["+ algorithm()"], false) +
          '<line x1="165" y1="50" x2="245" y2="50" stroke="var(--uml-border)" stroke-width="1.5" marker-start="url(#diamond-open)" marker-end="url(#arrow-open)"/>' +
          '<text x="206" y="42" text-anchor="middle" font-size="9.5" fill="var(--uml-muted)" font-family="JetBrains Mono">1</text>' +
          '<path d="M262,128 L262,104 L342,104 L342,80" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<path d="M402,128 L402,104 L342,104" fill="none" stroke="var(--uml-border)" stroke-width="1.5"/>'
        ),
        javaCode:
"public interface WriteStrategy {\n" +
"    void writeOn(Client client, OutputStream out);\n" +
"}\n\n" +
"public class AsciiStrategy implements WriteStrategy {\n" +
"    @Override public void writeOn(Client c, OutputStream o) { /* format ASCII */ }\n" +
"}\n" +
"public class HtmlStrategy implements WriteStrategy {\n" +
"    @Override public void writeOn(Client c, OutputStream o) { /* format HTML */ }\n" +
"}\n\n" +
"public class Client {\n" +
"    private WriteStrategy strategy = new AsciiStrategy();\n" +
"    public void setStrategy(WriteStrategy s) {\n" +
"        this.strategy = Objects.requireNonNull(s);\n" +
"    }\n" +
"    public void writeOn(OutputStream out) {\n" +
"        strategy.writeOn(this, out);\n" +
"    }\n" +
"}",
        variantsOrTraps: [
          "Ne pas confondre Stratégie et État ! Stratégie = le client choisit et injecte l'algorithme de l'extérieur (ex. Comparator). État = l'objet change lui-même de comportement/état au fil de son cycle de vie.",
          "Communication Context ↔ Strategy : passer les données nécessaires en paramètre ou passer `this` (le Context).",
          "En Java 8+, une interface Stratégie à méthode unique peut être instanciée par une lambda."
        ],
        pros: [
          "Définit une famille d'algorithmes réutilisables entre contextes.",
          "Remplace avantageusement l'héritage et supprime les conditionnelles.",
          "Changement de comportement possible dynamiquement à l'exécution."
        ],
        cons: [
          "Le client doit connaître les différences entre stratégies pour choisir la bonne.",
          "Coût de communication supplémentaire entre Strategy et Context.",
          "Multiplie le nombre d'objets / de classes."
        ],
        jdkExamples: [
          "java.util.Comparator avec Collections.sort(List, Comparator) / min / max.",
          "javax.servlet.http.HttpServlet (service -> HttpServletRequest / HttpServletResponse)."
        ]
      },
      {
        id: "null-object",
        nameFr: "Objet nul",
        nameEn: "Null Object",
        family: "Comportement (Hors GoF)",
        priority: "must-code",
        isTop9CM: true,
        examHistory: "CM 4.3, CM Refactorings p. 34 (remède aux conditions imbriquées sur null)",
        intention: "Fournir un substitut à un autre objet, partageant la même interface, mais qui ne fait rien ou applique un comportement par défaut, évitant au client de tester la nullité.",
        problem: "Lorsqu'un collaborateur est optionnel (multiplicité [0..1], ex. un Service avec ou sans Log), le client doit répéter `if (log != null)` avant chaque appel, source d'oublis et de NullPointerException.",
        applicability: [
          "Un objet utilise un collaborateur dont certaines instances peuvent être nulles.",
          "Les références doivent être testées avant chaque utilisation.",
          "Le comportement en cas d'absence consiste à ne rien faire ou renvoyer une valeur par défaut neutre."
        ],
        participants: [
          "Client : utilise AbstractCollaborator sans tester null.",
          "AbstractCollaborator : interface ou classe abstraite commune.",
          "ActualCollaborator (ex. RealCustomer, ConsoleLog) : comportement réel.",
          "NullCollaborator (ex. NullCustomer, NullLog) : implémente l'interface en ne faisant rien."
        ],
        umlSvg: umlSvg(450, 200,
          umlClass(15, 22, 105, 48, "Client", "", [], false) +
          umlClass(175, 16, 195, 78, "AbstractCustomer", "&lt;&lt;abstract&gt;&gt;", ["+ isNil() : boolean", "+ getName() : String"], true) +
          umlClass(145, 124, 130, 68, "RealCustomer", "", ["+ isNil() -> false", "+ getName() -> name"], false) +
          umlClass(295, 124, 145, 68, "NullCustomer", "", ["+ isNil() -> true", "+ getName() -> default"], false) +
          '<line x1="120" y1="45" x2="175" y2="45" stroke="var(--uml-border)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open)"/>' +
          '<path d="M210,124 L210,104 L272,104 L272,94" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<path d="M365,124 L365,104 L272,104" fill="none" stroke="var(--uml-border)" stroke-width="1.5"/>'
        ),
        javaCode:
"public abstract class AbstractCustomer {\n" +
"    protected String name;\n" +
"    public abstract boolean isNil();\n" +
"    public abstract String getName();\n" +
"}\n\n" +
"public class NullCustomer extends AbstractCustomer {\n" +
"    @Override public String getName() {\n" +
"        return \"Not Available in Customer Database\";\n" +
"    }\n" +
"    @Override public boolean isNil() { return true; }\n" +
"}\n\n" +
"// Souvent retourné par une fabrique au lieu de null :\n" +
"public static AbstractCustomer getCustomer(String name) {\n" +
"    for (String n : NAMES) {\n" +
"        if (n.equalsIgnoreCase(name)) return new RealCustomer(name);\n" +
"    }\n" +
"    return new NullCustomer(); // jamais null !\n" +
"}",
        variantsOrTraps: [
          "Patron HORS GoF (Bobby Woolf 1996, Kevlin Henney 2003).",
          "Souvent combiné en Singleton (un seul NullLog suffit !), Stratégie particulière ou État particulier.",
          "Alternative moderne en Java 8+ : utiliser `Optional<T>` (Optional.empty(), of(), ofNullable(), ifPresent()).",
          "Variante dans `5,1-Iterateur.pdf` : NullIterator (`isDone()` toujours true) pour les feuilles d'un Composite."
        ],
        pros: [
          "Simplifie le code client (plus de `if (x != null)` partout).",
          "Encapsule et partage le comportement par défaut dans une classe typée."
        ],
        cons: [
          "Oblige parfois à créer une classe Null pour chaque hiérarchie.",
          "Difficile si différents clients attendent des comportements par défaut différents.",
          "Un objet nul reste nul et ne peut pas se transformer en objet réel."
        ],
        jdkExamples: [
          "OpenJDK : Collections.emptyList() / Collections.EMPTY_LIST (classe interne EmptyList dont size()=0, clear() ne fait rien)."
        ]
      },
      {
        id: "flyweight",
        nameFr: "Poids-mouche",
        nameEn: "Flyweight",
        family: "Structure",
        priority: "essential",
        isTop9CM: false,
        examHistory: "CC 2023-24 (contexte + exemple Integer), QCM 1.11, TD 3.2.4 (ImmutableInt cache 0..255)",
        intention: "Partager efficacement un très grand nombre de petits objets en extrayant les données variables (état extrinsèque) hors de l'objet pour réduire l'empreinte mémoire.",
        problem: "Instancier un objet par caractère d'un texte ou par nucléotide d'un brin d'ADN provoque une explosion du nombre d'instances et sature la mémoire.",
        applicability: [
          "L'application utilise un très grand nombre de petits objets.",
          "Les coûts de stockage mémoire sont élevés du fait de cette quantité.",
          "La majorité de l'état d'objet peut être rendue extrinsèque (passée en paramètre)."
        ],
        participants: [
          "FabriquePoidsMouche (ex. FabriqueCaractere) : gère le pool/cache d'instances ; retourne l'existant si déjà créé, sinon crée, stocke et retourne.",
          "PoidsMouche : interface recevant l'étatExtrinsèque en paramètre de ses méthodes.",
          "PoidsMoucheConcret : objet partagé (immuable) ne contenant que l'état intrinsèque (ex. char valeur).",
          "PoidsMoucheConcretNonPartagé : cas optionnel qui n'externalise pas ses données."
        ],
        umlSvg: umlSvg(470, 185,
          umlClass(15, 22, 185, 62, "FabriquePoidsMouche", "", ["- cache : Map&lt;Cle, PM&gt;", "+ obtenir(cle) : PoidsMouche"], false) +
          umlClass(265, 22, 180, 52, "PoidsMouche", "", ["+ afficher(etatExtrinseque)"], true) +
          umlClass(210, 120, 125, 50, "PMConcret", "", ["- etatIntrinseque"], false) +
          umlClass(348, 120, 118, 50, "PMNonPartage", "", ["- toutEtat"], false) +
          '<line x1="200" y1="48" x2="265" y2="48" stroke="var(--uml-border)" stroke-width="1.5" marker-start="url(#diamond-fill)" marker-end="url(#arrow-open)"/>' +
          '<text x="242" y="40" font-size="9.5" fill="var(--uml-muted)" font-family="JetBrains Mono">*</text>' +
          '<path d="M272,120 L272,98 L355,98 L355,74" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<path d="M407,120 L407,98 L355,98" fill="none" stroke="var(--uml-border)" stroke-width="1.5"/>'
        ),
        javaCode:
"public final class FabriqueCaractere {\n" +
"    public static final FabriqueCaractere INSTANCE = new FabriqueCaractere();\n" +
"    private final Map<Character, Caractere> cache = new HashMap<>();\n" +
"    private FabriqueCaractere() {}\n\n" +
"    public Caractere obtenirCaractere(char valeur) {\n" +
"        return cache.computeIfAbsent(valeur, Caractere::new);\n" +
"    }\n" +
"}\n" +
"// L'état extrinsèque (position, police) est passé en paramètre :\n" +
"// caractere.afficher(graphics2D, position);",
        variantsOrTraps: [
          "Les clients doivent passer par la Fabrique (constructeur privé ou contrôlé) ; sinon les instances ne sont plus partagées.",
          "Bien distinguer état intrinsèque (partagé, stocké dans le Flyweight) vs état extrinsèque (contextuel, passé en argument)."
        ],
        pros: [
          "Réduit drastiquement la consommation mémoire et évite l'explosion d'instances."
        ],
        cons: [
          "Ajoute du temps de calcul (recherche dans la fabrique et passage de l'état extrinsèque)."
        ],
        jdkExamples: [
          "java.lang.Integer.valueOf(int) (IntegerCache de -128 à +127 — exemple cité en CC 2023).",
          "TD 3.2.4 : ImmutableInt avec cache statique de 0 à 255 et méthode fabrique valueOf(int)."
        ]
      },
      {
        id: "composite",
        nameFr: "Composite",
        nameEn: "Composite",
        family: "Structure",
        priority: "essential",
        isTop9CM: true,
        examHistory: "QCM 1.7, CM 2.2 (Suite de tests JUnit = Composite !), CM 4.5 (Graphics / File & Folder)",
        intention: "Composer des objets en structures arborescentes pour représenter des hiérarchies partie-tout et permettre aux clients de traiter uniformément objets individuels et compositions.",
        problem: "Un éditeur graphique ou un système de fichiers manipule à la fois des feuilles (Line, SingleFile) et des conteneurs récursifs (Picture, Folder) et souhaite les traiter de façon identique.",
        applicability: [
          "Représenter des hiérarchies de composition partie-tout.",
          "Permettre aux clients d'ignorer la différence entre objets atomiques et compositions."
        ],
        participants: [
          "Component (ex. Graphics, File) : déclare l'interface commune (/operation()).",
          "Leaf (ex. Line, Rectangle, SingleFile) : élément primitif sans enfants.",
          "Composite (ex. Picture, Folder) : agrège * Component (children) et délègue operation() à chaque enfant."
        ],
        umlSvg: umlSvg(470, 200,
          umlClass(165, 10, 140, 54, "Component", "", ["+ operation()"], true) +
          umlClass(45, 122, 125, 54, "Leaf", "", ["+ operation()"], false) +
          umlClass(265, 122, 180, 68, "Composite", "", ["- children : List&lt;Component&gt;", "+ operation() : forall c"], false) +
          '<path d="M107,122 L107,92 L215,92 L215,64" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<path d="M350,122 L350,92 L255,92 L255,64" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<path d="M445,148 L460,148 L460,35 L305,35" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-start="url(#diamond-open)" marker-end="url(#arrow-open)"/>' +
          '<text x="385" y="28" font-size="9.5" fill="var(--uml-muted)" font-family="JetBrains Mono">* children</text>'
        ),
        javaCode:
"public interface FileComponent {\n" +
"    void move();\n" +
"    int getSize();\n" +
"}\n\n" +
"public class Folder implements FileComponent {\n" +
"    private final List<FileComponent> children = new ArrayList<>();\n" +
"    public void add(FileComponent c) { children.add(c); }\n" +
"    @Override public void move() {\n" +
"        children.forEach(FileComponent::move);\n" +
"    }\n" +
"    @Override public int getSize() {\n" +
"        return children.stream().mapToInt(FileComponent::getSize).sum();\n" +
"    }\n" +
"}",
        variantsOrTraps: [
          "Compromis clé (CM 4.5 p. 7) — Où placer add()/remove() ? (1) Dans Component : uniformité totale mais risque d'erreur à l'appel sur une Leaf ; (2) Dans Composite : plus sûr mais nécessite de vérifier le type au préalable.",
          "Possibilité de mise en cache dans le Composite (ex. taille calculée d'un Folder) et référence optionnelle vers le parent.",
          "Dans JUnit : TestSuite est un Composite de TestCase (CM 2.2 p. 3)."
        ],
        pros: [
          "Traitement uniforme des feuilles et des structures composites.",
          "Simplifie le code client et facilite l'ajout de nouveaux types de composants."
        ],
        cons: [
          "Solution parfois trop générale : un Composite accepte n'importe quel Component sans restriction de type."
        ],
        jdkExamples: [
          "java.awt.Component (Leaf: Button, Canvas, Checkbox ; Composite: java.awt.Container)."
        ]
      },
      {
        id: "iterator",
        nameFr: "Itérateur",
        nameEn: "Iterator",
        family: "Comportement",
        priority: "essential",
        isTop9CM: true,
        examHistory: "QCM 1.13, TD 3.6.3 (itérateurs internes select, forAll, forEach, collect)",
        intention: "Fournir un moyen de parcourir séquentiellement les éléments d'un agrégat sans exposer sa représentation interne (tableau, liste chaînée, arbre).",
        problem: "La structure interne d'une collection doit rester cachée et indépendante des différents algorithmes de parcours (ex. profondeur vs largeur).",
        applicability: [
          "Accéder au contenu d'un agrégat sans exposer sa représentation sous-jacente.",
          "Supporter plusieurs parcours simultanés ou plusieurs algorithmes de parcours."
        ],
        participants: [
          "Aggregate (ex. Iterable/Collection) : définit iterator() : Iterator.",
          "ConcreteAggregate : crée et renvoie l'ItérateurConcret approprié.",
          "Iterator : définit hasNext()/hasMore() et next().",
          "ConcreteIterator : implémente le parcours et mémorise la position courante."
        ],
        umlSvg: umlSvg(470, 185,
          umlClass(15, 16, 175, 52, "Aggregate", "&lt;&lt;interface&gt;&gt;", ["+ iterator() : Iterator"], true) +
          umlClass(265, 16, 185, 56, "Iterator", "&lt;&lt;interface&gt;&gt;", ["+ hasNext() : boolean", "+ next() : E"], true) +
          umlClass(15, 118, 175, 52, "ConcreteAggregate", "", ["+ iterator() : Iterator"], false) +
          umlClass(265, 118, 185, 52, "ConcreteIterator", "", ["+ hasNext() / next()"], false) +
          '<line x1="102" y1="118" x2="102" y2="68" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<line x1="357" y1="118" x2="357" y2="72" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<line x1="190" y1="144" x2="265" y2="144" stroke="var(--uml-border)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open)"/>' +
          '<text x="227" y="137" text-anchor="middle" font-size="9" fill="var(--uml-muted)" font-family="JetBrains Mono">&lt;&lt;creates&gt;&gt;</text>'
        ),
        javaCode:
"// Itérateur EXTERNE (le client contrôle l'itération)\n" +
"Iterator<String> it = list.iterator();\n" +
"while (it.hasNext()) {\n" +
"    System.out.println(it.next());\n" +
"}\n\n" +
"// Itérateur INTERNE (la collection/le stream contrôle l'itération)\n" +
"list.stream().forEach(System.out::println);\n" +
"list.removeIf(s -> s.isEmpty());",
        variantsOrTraps: [
          "Externe vs Interne : l'externe est plus souple (facile de comparer 2 collections en parallèle) ; l'interne est plus facile à utiliser (nécessite lambdas/fermetures).",
          "Robustesse & modCount en Java : chaque collection incrémente `modCount` lors des ajouts/suppressions ; l'itérateur compare son `expectedModCount` avant chaque étape pour détecter les modifications concurrentes.",
          "En Java, ConcreteIterator est souvent une classe interne privée de la collection pour accéder aux champs internes sans briser l'encapsulation.",
          "NullIterator : `isDone()` renvoie toujours `true` (pratique sur les feuilles d'un Composite)."
        ],
        pros: [
          "Simplifie l'interface de l'Agrégat et autorise plusieurs parcours simultanés.",
          "Permet plusieurs variantes de parcours sur un même agrégat."
        ],
        cons: [
          "Si l'itérateur définit le parcours hors de l'agrégat, il peut devoir accéder à ses attributs privés.",
          "Difficile d'écrire un itérateur externe sur un agrégat récursif (Composite)."
        ],
        jdkExamples: [
          "java.util.Iterator<E>, java.util.ListIterator<E>, java.util.stream.Stream."
        ]
      },
      {
        id: "command",
        nameFr: "Commande",
        nameEn: "Command",
        family: "Comportement",
        priority: "essential",
        isTop9CM: true,
        examHistory: "QCM 1.6, CM 2.2 (TestCase JUnit = Commande !), CM 5.3 (Macro + lambdas)",
        intention: "Encapsuler une requête sous forme d'objet afin de paramétrer les objets par des actions, découpler l'émetteur du récepteur et supporter l'annulation (Undo/Redo).",
        problem: "Un bouton ou menu d'interface graphique doit déclencher une action sans connaître ni l'opération concrète ni l'objet récepteur qui l'exécutera.",
        applicability: [
          "Paramétrer des objets par une action à effectuer.",
          "Mettre en file d'attente, journaliser ou annuler/rétablir des opérations (Undo/Redo).",
          "Composer des séquences d'actions (Macros)."
        ],
        participants: [
          "Invoker (ex. MenuItem, Executor) : agrège Command et appelle execute().",
          "Command : interface/classe abstraite déclarant execute().",
          "ConcreteCommand (ex. PasteCommand) : lie un Receiver à une action (receiver.action()).",
          "Receiver (ex. Document, Editor) : effectue le traitement métier réel."
        ],
        umlSvg: umlSvg(470, 175,
          umlClass(12, 22, 105, 50, "Invoker", "", ["+ invoke()"], false) +
          umlClass(170, 18, 125, 54, "Command", "&lt;&lt;interface&gt;&gt;", ["+ execute()"], true) +
          umlClass(155, 114, 155, 48, "ConcreteCommand", "", ["+ execute() { rec.act(); }"], false) +
          umlClass(355, 114, 102, 48, "Receiver", "", ["+ action()"], false) +
          '<line x1="117" y1="45" x2="170" y2="45" stroke="var(--uml-border)" stroke-width="1.5" marker-start="url(#diamond-open)" marker-end="url(#arrow-open)"/>' +
          '<line x1="232" y1="114" x2="232" y2="72" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<line x1="310" y1="138" x2="355" y2="138" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>'
        ),
        javaCode:
"public interface Command { void execute(); }\n\n" +
"public class Macro {\n" +
"    private final List<Command> cmds = new ArrayList<>();\n" +
"    public void addCommand(Command c) { cmds.add(c); }\n" +
"    public void run() { cmds.forEach(Command::execute); }\n" +
"}\n" +
"// Java 8+ : lambda ou référence de méthode en guise de ConcreteCommand\n" +
"macro.addCommand(editor::open);",
        variantsOrTraps: [
          "Undo/Redo : la commande mémorise l'état avant exécution pour pouvoir restaurer l'ancien état.",
          "Composition avec Composite : classe Macro regroupant une liste de Command.",
          "Depuis Java 8, une interface fonctionnelle Command se remplace souvent par une lambda `() -> ...`."
        ],
        pros: [
          "Découple l'émetteur (Invoker) du destinataire (Receiver).",
          "Facilite l'annulation, la mise en file et la composition en macros."
        ],
        cons: [
          "Peut multiplier les petites classes si on n'utilise pas les lambdas."
        ],
        jdkExamples: [
          "java.lang.Runnable exécuté par Executor / Thread.",
          "CM 2.2 : Dans JUnit, un cas de test (TestCase) est une Commande."
        ]
      },
      {
        id: "proxy",
        nameFr: "Proxy",
        nameEn: "Proxy",
        family: "Structure",
        priority: "essential",
        isTop9CM: true,
        examHistory: "QCM 1.18, CM 5.4 (ImageProxy, Java RMI Stub/Skeleton)",
        intention: "Fournir un substitut léger implémentant la même interface qu'un autre objet pour en contrôler l'accès ou différer sa création coûteuse.",
        problem: "Charger toutes les images lourdes d'un document dès l'ouverture ralentit tout le programme alors que seules celles affichées sont nécessaires.",
        applicability: [
          "Proxy virtuel : création à la demande (lazy) d'objets coûteux.",
          "Proxy distant : représentation locale d'un objet situé dans un autre espace d'adressage (Java RMI).",
          "Proxy de protection : contrôle des droits d'accès à l'objet.",
          "Références intelligentes (smart pointers) : actions supplémentaires lors de l'accès."
        ],
        participants: [
          "Subject (ex. Graphic) : interface commune à RealSubject et Proxy.",
          "RealSubject (ex. Image) : l'objet réel coûteux ou distant.",
          "Proxy (ex. ImageProxy) : conserve une référence [0..1] vers RealSubject et le crée/protège au besoin."
        ],
        umlSvg: umlSvg(470, 200,
          umlClass(12, 22, 95, 48, "Client", "", [], false) +
          umlClass(185, 16, 150, 64, "Subject", "&lt;&lt;interface&gt;&gt;", ["+ request()"], true) +
          umlClass(135, 122, 120, 54, "RealSubject", "", ["+ request()"], false) +
          umlClass(295, 122, 155, 68, "Proxy", "", ["- real : RealSubject", "+ request()"], false) +
          '<line x1="107" y1="45" x2="185" y2="45" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>' +
          '<path d="M195,122 L195,98 L260,98 L260,80" fill="none" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<path d="M372,122 L372,98 L260,98" fill="none" stroke="var(--uml-border)" stroke-width="1.5"/>' +
          '<line x1="295" y1="148" x2="255" y2="148" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>'
        ),
        javaCode:
"public class ImageProxy implements Graphic {\n" +
"    private final String fileName;\n" +
"    private Image realImage; // 0..1 : instanciation paresseuse\n" +
"\n" +
"    public ImageProxy(String fileName) { this.fileName = fileName; }\n\n" +
"    @Override public void draw() {\n" +
"        if (realImage == null) {\n" +
"            realImage = loadImage(fileName);\n" +
"        }\n" +
"        realImage.draw();\n" +
"    }\n" +
"}",
        variantsOrTraps: [
          "Proxy vs Décorateur : même structure de délégation, mais intention opposée — Proxy contrôle l'accès ou gère le cycle de vie d'un objet (même créé par lui), tandis que Décorateur ajoute dynamiquement des responsabilités à un objet existant passé de l'extérieur.",
          "Connaître par cœur les 4 types de Proxy du cours : Distant, Virtuel, Protection, Smart Pointer."
        ],
        pros: [
          "Proxy distant masque la distribution réseau.",
          "Proxy virtuel optimise mémoire et temps de démarrage.",
          "Protection/Smart pointers ajoutent des contrôles transparents."
        ],
        cons: [
          "Ajoute une indirection supplémentaire."
        ],
        jdkExamples: [
          "Java RMI : java.rmi.Remote, UnicastRemoteObject, Stub (proxy client) & Skeleton (serveur)."
        ]
      },
      {
        id: "template-method",
        nameFr: "Méthode patron",
        nameEn: "Template Method",
        family: "Comportement",
        priority: "essential",
        isTop9CM: true,
        examHistory: "QCM 1.22, CM 5.5 (Application::openDocument & Crochets/Hooks)",
        intention: "Définir le squelette d'un algorithme dans une classe de base et déléguer certaines étapes variables (crochets / hooks) aux sous-classes sans modifier la structure globale.",
        problem: "Plusieurs classes partagent exactement le même enchaînement d'étapes (ex. ouvrir un document : vérifier -> créer -> ajouter -> ouvrir -> lire) mais varient sur des détails précis.",
        applicability: [
          "Contrôler les points d'extension des sous-classes uniquement via des méthodes crochets (élément de base des frameworks).",
          "Factoriser les parties invariantes d'un algorithme et laisser les sous-classes définir les variations."
        ],
        participants: [
          "AbstractClass (ex. Application) : définit templateMethod() (ex. openDocument()) qui appelle des méthodes #hook() abstraites.",
          "ConcreteClass (ex. MyApplication) : implémente uniquement les méthodes crochets (doCreateDocument(), doRead())."
        ],
        umlSvg: umlSvg(400, 208,
          umlClass(95, 14, 210, 94, "AbstractClass", "&lt;&lt;abstract&gt;&gt;", ["+ templateMethod()", "# hook1() {abstract}", "# hook2() {abstract}"], true) +
          umlClass(115, 140, 170, 56, "ConcreteClass", "", ["# hook1() / # hook2()"], false) +
          '<line x1="200" y1="140" x2="200" y2="108" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>'
        ),
        javaCode:
"public abstract class Application {\n" +
"    // Template Method : squelette figé\n" +
"    public final void openDocument(String name) {\n" +
"        if (!canOpenDocument(name)) return;\n" +
"        Document doc = doCreateDocument(); // Crochet / Factory Method\n" +
"        if (doc != null) {\n" +
"            docs.add(doc);\n" +
"            aboutToOpenDocument(doc);\n" +
"            doc.open();\n" +
"            doc.doRead();\n" +
"        }\n" +
"    }\n" +
"    protected abstract Document doCreateDocument();\n" +
"    protected boolean canOpenDocument(String name) { return true; }\n" +
"}",
        variantsOrTraps: [
          "Convention de nommage MacApp : préfixer les crochets par `do...` (`doCreateDocument`, `doRead`).",
          "Template Method utilise l'héritage (variation statique d'étapes), alors que Stratégie utilise la composition (variation dynamique d'algorithme entier).",
          "Réduire au minimum le nombre d'opérations primitives à redéfinir sinon l'usage devient fastidieux."
        ],
        pros: [
          "Élimine la duplication du squelette d'algorithme et contrôle strictement l'extension."
        ],
        cons: [
          "Fastidieux si trop de méthodes crochets doivent être redéfinies dans chaque sous-classe."
        ],
        jdkExamples: [
          "Framework MacApp (préfixe Do-), AbstractList / HttpServlet (doGet, doPost appelés par service())."
        ]
      },
      {
        id: "facade",
        nameFr: "Façade",
        nameEn: "Facade",
        family: "Structure",
        priority: "essential",
        isTop9CM: true,
        examHistory: "QCM 1.9, CM 5.6 (Compiler devant Scanner/Parser/CodeGenerator)",
        intention: "Fournir une interface unique et simplifiée à un sous-système complexe afin de réduire les communications et le couplage entre les clients et les classes internes.",
        problem: "Un sous-système (ex. un compilateur avec Scanner, Token, Parser, ProgramNodeBuilder, CodeGenerator) expose de nombreuses classes interdépendantes complexes à orchestrer pour un client ordinaire.",
        applicability: [
          "Fournir une interface simple à un composant/sous-système complexe.",
          "Réduire la dépendance directe entre les clients et les classes d'implémentation."
        ],
        participants: [
          "Facade (ex. Compiler) : connaît les classes du sous-système et leur délègue les requêtes clients.",
          "Classes du sous-système (Scanner, Parser, CodeGenerator…) : réalisent le travail effectif sans connaître la Façade."
        ],
        umlSvg: umlSvg(450, 170,
          umlClass(15, 25, 90, 44, "Client A", "", [], false) +
          umlClass(15, 95, 90, 44, "Client B", "", [], false) +
          umlClass(165, 55, 115, 54, "Facade", "", ["+ compile()"], false) +
          umlClass(335, 14, 100, 38, "Scanner", "", [], false) +
          umlClass(335, 64, 100, 38, "Parser", "", [], false) +
          umlClass(335, 114, 100, 38, "CodeGen", "", [], false) +
          '<line x1="105" y1="47" x2="165" y2="75" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>' +
          '<line x1="105" y1="117" x2="165" y2="90" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>' +
          '<line x1="280" y1="72" x2="335" y2="33" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>' +
          '<line x1="280" y1="82" x2="335" y2="83" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>' +
          '<line x1="280" y1="92" x2="335" y2="133" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-open)"/>'
        ),
        javaCode:
"// Exemple conceptuel du compilateur (CM 5.6)\n" +
"public class Compiler {\n" +
"    public void compile(InputStream source, BytecodeStream out) {\n" +
"        Scanner scanner = new Scanner(source);\n" +
"        ProgramNodeBuilder builder = new ProgramNodeBuilder();\n" +
"        Parser parser = new Parser();\n" +
"        parser.parse(scanner, builder);\n" +
"        CodeGenerator gen = new StackMachineCodeGenerator(out);\n" +
"        builder.getRootNode().traverse(gen);\n" +
"    }\n" +
"}",
        variantsOrTraps: [
          "Façade vs Adaptateur : Adaptateur convertit une interface existante en une interface incompatible attendue ; Façade simplifie l'accès à tout un sous-système.",
          "La Façade seule n'empêche pas les clients avancés d'accéder directement aux classes du sous-système.",
          "Code Smell Intermédiaire (`6-Code_Smells.pdf` p. 27) : Médiateur et Façade sont des exceptions légitimes au smell Intermédiaire."
        ],
        pros: [
          "Le client n'a besoin de connaître qu'une seule classe.",
          "Réduit fortement le couplage entre clients et sous-système."
        ],
        cons: [
          "Ne bloque pas l'accès direct au sous-système ; peut évoluer en façade abstraite si plusieurs sous-systèmes existent."
        ],
        jdkExamples: [
          "javax.faces.context.FacesContext, java.util.logging.LogManager (ou toute API unifiée devant un sous-système)."
        ]
      },
      {
        id: "factory-method",
        nameFr: "Méthode de fabrication",
        nameEn: "Factory Method",
        family: "Création",
        priority: "essential",
        isTop9CM: false,
        examHistory: "QCM 1.10, CM 5.7 (Editor JSON/XML), TD 3.3.2 & 3.5.3 (Loan::createTermLoan)",
        intention: "Définir une interface pour créer un objet, tout en laissant aux sous-classes le soin de décider quelle classe concrète instancier (différer l'instanciation aux sous-classes).",
        problem: "Un éditeur générique doit pouvoir créer de nouveaux documents (JSON, XML, Texte) dans son code commun sans connaître leur type concret à l'avance.",
        applicability: [
          "Une classe ne peut pas anticiper la classe exacte des objets qu'elle doit créer.",
          "Une classe souhaite que ses sous-classes spécifient les objets qu'elle crée."
        ],
        participants: [
          "Product (ex. Document) : interface des objets créés.",
          "ConcreteProduct (ex. JSONDocument) : implémentation concrète.",
          "Creator (ex. Editor) : déclare factoryMethod() : Product (abstraite ou implémentation par défaut).",
          "ConcreteCreator (ex. JSONEditor) : redéfinit factoryMethod() pour instancier ConcreteProduct."
        ],
        umlSvg: umlSvg(470, 185,
          umlClass(15, 16, 175, 54, "Creator", "&lt;&lt;abstract&gt;&gt;", ["+ factoryMethod() : Product"], true) +
          umlClass(265, 16, 185, 50, "Product", "&lt;&lt;abstract&gt;&gt;", [], true) +
          umlClass(15, 118, 175, 52, "ConcreteCreator", "", ["+ factoryMethod() : Product"], false) +
          umlClass(265, 118, 185, 52, "ConcreteProduct", "", [], false) +
          '<line x1="102" y1="118" x2="102" y2="70" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<line x1="357" y1="118" x2="357" y2="66" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<line x1="190" y1="144" x2="265" y2="144" stroke="var(--uml-border)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open)"/>' +
          '<text x="227" y="137" text-anchor="middle" font-size="9" fill="var(--uml-muted)" font-family="JetBrains Mono">&lt;&lt;instantiate&gt;&gt;</text>'
        ),
        javaCode:
"public abstract class Editor {\n" +
"    public void modifyText() {\n" +
"        Document doc = createSupportFormat(); // appel polymorphique\n" +
"        doc.open();\n" +
"    }\n" +
"    protected abstract Document createSupportFormat(); // Factory Method\n" +
"}\n" +
"public class JsonEditor extends Editor {\n" +
"    @Override protected Document createSupportFormat() {\n" +
"        return new JsonDocument();\n" +
"    }\n" +
"}",
        variantsOrTraps: [
          "Deux variantes : (1) Creator abstrait sans implémentation ; (2) Creator concret avec implémentation par défaut. Peut aussi être paramétrée.",
          "Autre sens fréquent en Java (TD 3.5.3 / Refactoring) : méthode statique nommée `Loan.createTermLoan(...)` remplaçant un constructeur pour communiquer l'intention et lever l'ambiguïté de signatures identiques."
        ],
        pros: [
          "Le code ne manipule que l'interface Product (couplage lâche).",
          "Fournit des « Crochets » aux sous-classes (lien avec Template Method) et relie des hiérarchies parallèles."
        ],
        cons: [
          "Peut conduire à créer des sous-classes de Créateur juste pour instancier un Produit (hiérarchies parallèles)."
        ],
        jdkExamples: [
          "Collections.synchronizedCollection(...) (cité CM 5.2 p. 14), Integer.valueOf(int), Calendar.getInstance()."
        ]
      },
      {
        id: "abstract-factory",
        nameFr: "Fabrique abstraite",
        nameEn: "Abstract Factory",
        family: "Création",
        priority: "essential",
        isTop9CM: false,
        examHistory: "QCM 1.1, CM 5.8 (WidgetFactory Motif / Presentation Manager)",
        intention: "Fournir une interface permettant de créer des familles d'objets apparentés ou dépendants sans préciser leurs classes concrètes.",
        problem: "Une interface graphique portable doit créer des boutons et fenêtres cohérents pour un même système (Motif ou PM) sans jamais mélanger MotifWindow avec PMScrollBar.",
        applicability: [
          "Un système doit être configuré avec une famille de produits parmi plusieurs.",
          "Les objets d'une même famille doivent impérativement être utilisés ensemble.",
          "Proposer une bibliothèque de produits en exposant leurs interfaces, pas leurs implémentations."
        ],
        participants: [
          "AbstractFactory (ex. WidgetFactory) : déclare les méthodes de création de chaque type de produit.",
          "ConcreteFactory (MotifWidgetFactory, PMWidgetFactory) : crée les produits d'une famille cohérente.",
          "AbstractProduct (Window, ScrollBar) : interfaces des produits.",
          "ConcreteProduct (MotifWindow, PMWindow…) : implémentations par famille."
        ],
        umlSvg: umlSvg(470, 195,
          umlClass(15, 16, 175, 58, "AbstractFactory", "&lt;&lt;abstract&gt;&gt;", ["+ createWindow()", "+ createScrollBar()"], true) +
          umlClass(15, 118, 175, 54, "MotifWidgetFactory", "", ["+ createWindow() -> MotifW"], false) +
          umlClass(265, 16, 185, 50, "AbstractProduct (Window)", "&lt;&lt;abstract&gt;&gt;", [], true) +
          umlClass(265, 118, 185, 54, "MotifWindow", "", [], false) +
          '<line x1="102" y1="118" x2="102" y2="74" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<line x1="357" y1="118" x2="357" y2="66" stroke="var(--uml-border)" stroke-width="1.5" marker-end="url(#arrow-inherit)"/>' +
          '<line x1="190" y1="145" x2="265" y2="145" stroke="var(--uml-border)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open)"/>' +
          '<text x="227" y="138" text-anchor="middle" font-size="9" fill="var(--uml-muted)" font-family="JetBrains Mono">&lt;&lt;creates&gt;&gt;</text>'
        ),
        javaCode:
"public interface WidgetFactory {\n" +
"    Window createWindow();\n" +
"    ScrollBar createScrollBar();\n" +
"}\n" +
"public class MotifWidgetFactory implements WidgetFactory {\n" +
"    @Override public Window createWindow() { return new MotifWindow(); }\n" +
"    @Override public ScrollBar createScrollBar() { return new MotifScrollBar(); }\n" +
"}",
        variantsOrTraps: [
          "Factory Method (1 seul produit via héritage) vs Abstract Factory (famille de plusieurs produits via composition/objet fabrique).",
          "Compromis CM 5.8 p. 6 : les fabriques sont souvent des Singletons, et leurs méthodes sont implémentées par Factory Method ou Prototype."
        ],
        pros: [
          "Isole les clients des classes concrètes.",
          "Facilite le changement complet d'une famille de produits.",
          "Garantit la cohérence au sein d'une famille."
        ],
        cons: [
          "Formulation littérale CM 5.8 p. 6 : « Il est difficile d'ajouter de nouvelles familles de produits » (et plus généralement d'étendre l'interface avec de nouveaux types de produits)."
        ],
        jdkExamples: [
          "javax.xml.parsers.DocumentBuilderFactory, java.sql.Connection (crée Statement, PreparedStatement cohérents pour un SGBD)."
        ]
      }
    ]
  };
})();
