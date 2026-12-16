(function () {
  'use strict';

  window.CEL = window.CEL || {};

  // Contenu HTML calibré pour tenir STRICTEMENT sur 2 pages A4 (Recto + Verso)
  window.CEL.cheatsheet = {
    rectoHtml:
      '<div class="a4-sheet-header">' +
        '<h2>CEL — FEUILLE A4 (RECTO) : Coding Techniques • Tests • Refactoring • Intro &amp; Évolution</h2>' +
        '<span>Page 1 / 2</span>' +
      '</div>' +
      '<div class="a4-cols-2">' +
        '<div class="a4-col">' +
          '<div class="a4-block">' +
            '<div class="a4-block-title p0"><span>1. CODING TECHNIQUES &amp; IMMUTABILITÉ</span><span>P0</span></div>' +
            '<table class="a4-table">' +
              '<thead><tr><th>Critère</th><th>Assertions (Assertive)</th><th>Gardes (Defensive)</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>But</strong></td><td>Fail fast &amp; visibly (bugs internes)</td><td>Code sûr malgré entrées invalides</td></tr>' +
                '<tr><td><strong>Cas</strong></td><td>Ne doit JAMAIS arriver</td><td>Erreurs attendues / possibles</td></tr>' +
                '<tr><td><strong>Portée</strong></td><td>Méthodes <code>private</code></td><td>Méthodes &amp; constr. <code>public</code></td></tr>' +
                '<tr><td><strong>Java</strong></td><td><code>assert cond : "msg";</code> (<code>-ea</code>/<code>-da</code>)</td><td><code>if(bad) throw new IllegalArg/NPE();</code></td></tr>' +
                '<tr><td><strong>Note</strong></td><td><code>AssertionError</code> ≠ <code>catch(Exception)</code></td><td>Client peut traiter l\'exception</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<ul>' +
              '<li><strong>Null-safe :</strong> <code>"end".equals(s)</code>, <code>Objects.equals(a,b)</code>, <code>StringUtils.equals</code>.</li>' +
              '<li><strong>@NotNull / @Nullable :</strong> doc &amp; analyse statique (SpotBugs/IDE) — <strong>0 impact runtime !</strong></li>' +
              '<li><strong>Optional :</strong> <code>Optional.empty()</code>, <code>of(t)</code> (NPE si null), <code>ofNullable(t)</code>, <code>ifPresent</code>.</li>' +
              '<li><strong>Logging :</strong> JDK <code>SEVERE &gt; WARNING &gt; INFO &gt; CONFIG &gt; FINE &gt; FINER &gt; FINEST</code> | Log4j <code>FATAL &gt; ERROR &gt; WARN &gt; INFO &gt; DEBUG &gt; TRACE</code>. Impact perf.</li>' +
              '<li><strong>Immuable (vs Mutable clé Map interdite) :</strong> (1) classe <code>final</code> ; (2) champs <code>private final</code> ; (3) gardes constructeur ; (4) opérations renvoient <code>new</code> instance.</li>' +
            '</ul>' +
            '<pre class="a4-code">public final class Price {\n' +
            '  private final double val;\n' +
            '  public Price(double v) { if(v&lt;0) throw new IllegalArgumentException(); val=v; }\n' +
            '  public Price add(Price o) { return new Price(val + o.val); }\n' +
            '}</pre>' +
          '</div>' +

          '<div class="a4-block">' +
            '<div class="a4-block-title p0"><span>2. TESTS LOGICIELS &amp; JUNIT 5 / MAVEN</span><span>P0</span></div>' +
            '<ul>' +
              '<li><strong>Définition :</strong> TU &amp; TI = fonctionnels &amp; dynamiques. Analyse statique = statique. Impossible de tout tester ; ne prouve pas l\'absence de bugs.</li>' +
              '<li><strong>TestCase :</strong> <code>Script</code> + <code>Data</code> + <code>Oracle</code> (ensemble = <code>TestSuite</code>).</li>' +
              '<li><strong>Unité :</strong> la plus petite partie testable d\'un logiciel.</li>' +
              '<li><strong>3 propriétés TU :</strong> <strong>Isolation</strong> (indépendant ordre/autres tests), <strong>Reproductibilité</strong> (même résultat), <strong>Atomicité</strong> (réussit ou échoue, pas à moitié).</li>' +
              '<li><strong>Combien de code ?</strong> Exécuter le <strong>moins de code possible</strong> → localisation d\'erreur plus simple (espace de recherche réduit).</li>' +
              '<li><strong>Bonnes pratiques :</strong> tester comportements (1 scénario/test), flux unique (<strong>0 if/switch/boucle</strong>), Given-When-Then, <code>actual</code>/<code>expected</code>, ≤ 1 assertion avec msg clair, ne pas avaler les exceptions.</li>' +
              '<li><strong>Truth (Guava) :</strong> <code>assertThat(a).isEqualTo(b)</code> (msgs d\'échec descriptifs).</li>' +
              '<li><strong>Intégration :</strong> Big Bang, <strong>Bottom-Up</strong> (feuilles→racine), <strong>Top-Down</strong> (racine→feuilles). Séparer TU/TI (TU d\'abord), garder logs.</li>' +
              '<li><strong>Maven :</strong> Validate→Compile→<strong>Test</strong>→Package→<strong>IntegrationTest</strong>→Verify→Deploy.<br><strong>Surefire</strong> (test) : <code>**/Test*.java</code>, <code>**/*Test.java</code> (ignore <code>*Abstract*</code>).<br><strong>Failsafe</strong> (IT) : <code>**/IT*.java</code>, <code>**/*IT.java</code>, <code>**/*ITCase.java</code>.</li>' +
            '</ul>' +
            '<pre class="a4-code">@BeforeEach void setup() { x = new X(1, 10); } // avant CHAQUE @Test\n' +
            '@Test @DisplayName("...") void m_state_expected() { assertEquals(exp, act); }\n' +
            '@ParameterizedTest @ValueSource(ints={-1, 11}) void out(int v){assertFalse(x.has(v));}</pre>' +
          '</div>' +
        '</div>' +

        '<div class="a4-col">' +
          '<div class="a4-block">' +
            '<div class="a4-block-title p1"><span>3. REFACTORINGS (OPÉRATIONS, PRÉCONDITIONS, STRATÉGIES)</span><span>P1</span></div>' +
            '<ul>' +
              '<li><strong>Opération vs Activité :</strong> Opération = transfo source→source préservant le comportement visible. Activité = améliorer la conception par ces opérations.</li>' +
              '<li><strong>3 Origines :</strong> (1) Maintenance/évolution ; (2) Dév. d\'applications ; (3) Dév. de cadres logiciels (frameworks).</li>' +
              '<li><strong>Filet :</strong> tests verts AVANT et APRÈS (préserve aussi les bugs !).</li>' +
              '<li><strong>Base :</strong> Classes (<code>Add, Remove, Rename</code>) | Attributs (<code>+ Move, PushDown, PullUp</code>) | Méthodes (<code>+ Changement signature</code>) | Intra (<code>Extract/Inline Method &amp; Var</code>) | Composites (<code>Encapsuler, Extract Interface/InnerClass, Factory Method, Visibilité</code>).</li>' +
              '<li><strong>Préconditions Java :</strong><br>• <code>PushDownField(C, f)</code> : non <code>private</code>, non référencé par méthodes de C, non référencé sur instances de C.<br>• <code>DeleteField(C, f)</code> : jamais référencé.<br>• <code>PullUpField</code> : pas de conflit de nom dans mère/sœurs, types compatibles.</li>' +
              '<li><strong>5 Stratégies :</strong> Étendre puis refactoriser ; Refactoriser pour étendre ; Déboguer puis refactoriser ; Refactoriser pour déboguer ; Refactoriser pour comprendre.</li>' +
              '<li><strong>TD 3.5 :</strong> <em>Composed Method</em> (gardes, extract constant/method) ; <em>Chain Constructors</em> (<code>this(...)</code> vers le constr. complet) ; <em>Factory Method</em> (noms explicites, mêmes signatures).</li>' +
              '<li><strong>Recette Wrapper/Strategy :</strong> AddEntity → Rename → Add champ → Visibility package → Move Static/Instance Fields &amp; Methods → Visibility private.</li>' +
            '</ul>' +
          '</div>' +

          '<div class="a4-block">' +
            '<div class="a4-block-title p2"><span>4. INTRO, MAPPING UML &amp; ÉVOLUTION LOGICIELLE</span><span>P2</span></div>' +
            '<ul>' +
              '<li><strong>Construction vs Mise en œuvre vs Évolution :</strong> Mise en œuvre = phase cascade (traduction conception→code). Construction (SWEBOK) = activité (conception + code + TU + TI + debug). Évolution (Lehman) = nouvelle version depuis version opérationnelle.</li>' +
              '<li><strong>UML 2.5.1 :</strong> notation + méta-modèle. <strong>2 inconvénients :</strong> syntaxe unique multi-contextes (confusion) ; pas de sémantique unique.</li>' +
              '<li><strong>3 Approches attributs :</strong> Naïve | Getter/Setter (encapsulation + lecture seule/dérivés vs naïve ; moins mémoire &amp; pas de prolifération d\'objets vs Wrappers) | Wrappers (<code>default, isSet, reset</code>).</li>' +
              '<li><strong>Collections UML→JCF :</strong> <code>{unique,ordered}</code>=LinkedHashSet ; <code>{unique,unord}</code>=Set ; <code>{nonunique,ord}</code>=List ; <code>{nonunique,unord}</code>=Collection.</li>' +
              '<li><strong>Intégrité 1-1 :</strong> <code>this.unsetB(); b.unsetA(); b.basicSetA(this); this.basicSetB(b);</code></li>' +
              '<li><strong>Double Dispatch :</strong> Java = dynamique sur récepteur, STATIQUE sur args → double appel <code>arg.addX(this)</code>.</li>' +
              '<li><strong>Maintenance (4) :</strong> Perfective <strong>50–55%</strong> (perf/ergonomie) • Adaptative <strong>20–25%</strong> (env/lois) • Corrective <strong>~20%</strong> (bugs) • Préventive <strong>~5%</strong>. (40–60% = lire du code ; dette technique = intérêts cumulés.)</li>' +
              '<li><strong>8 Lois de Lehman (type E ; 4 1ères en Open Source) :</strong> (1) Changement continu, (2) Complexité croissante, (3) Autorégulation, (4) Stabilité org., (5) Familiarité, (6) Croissance, (7) Dégradation qualité, (8) Rétroaction.</li>' +
              '<li><strong>Réingénierie :</strong> Rétro-ingénierie (MoDisco) + Ingénierie directe. <strong>Métriques :</strong> Taille, Effort, Calendrier, Qualité.</li>' +
              '<li><strong>ISO 14764 (6) :</strong> Mise en place → Analyse → Mise en œuvre (+ non-régression) → Revue/acceptation → Migration → Retrait.</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</div>',

    versoHtml:
      '<div class="a4-sheet-header">' +
        '<h2>CEL — FEUILLE A4 (VERSO) : 14 Design Patterns • Snippets Java • 25 Code Smells</h2>' +
        '<span>Page 2 / 2</span>' +
      '</div>' +
      '<div class="a4-cols-2">' +
        '<div class="a4-col">' +
          '<div class="a4-block">' +
            '<div class="a4-block-title p0"><span>5. LES 14 DESIGN PATTERNS DU COURS</span><span>P0</span></div>' +
            '<p><strong>Théorie :</strong> « Pas du code, de la documentation. » Réutilisable = <strong>connaissance, expérience, logique</strong>. 6 élém. : Nom, Contexte, <strong>Problème (1er)</strong>, Forces, Solution, Auteur (rarement inventeur).</p>' +
            '<table class="a4-table">' +
              '<thead><tr><th>Patron</th><th>Quand l\'utiliser / Point clé / Piège</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>Décorateur</strong> ★</td><td>Ajoute comportement dynamique/transparent (vs explosion héritage). Interface <code>Component</code> obligatoire (ne PAS hériter du concret !). JDK : <code>FilterInputStream</code>, <code>synchronizedCollection</code>.</td></tr>' +
                '<tr><td><strong>État (State)</strong> ★</td><td>Comportement selon état interne sans <code>if/switch</code>. Enum = + rapide mais - maintenable ; État = + lent mais extensible &amp; cohésif. Interface avec <code>default throw IllegalStateException</code>.</td></tr>' +
                '<tr><td><strong>Singleton</strong> ★</td><td>1 instance + accès global + lazy. Utiliser <code>Holder</code> (lazy + thread-safe). 4 inconv. : viole SRP, masque mauvais design, multithread naïf, nuit testabilité.</td></tr>' +
                '<tr><td><strong>Stratégie</strong> ★</td><td>Famille d\'algos interchangeables (client choisit). JDK : <code>Comparator</code>, <code>HttpServlet</code>. Remplace héritage/conditionnelles.</td></tr>' +
                '<tr><td><strong>Objet nul</strong> ★</td><td>Hors GoF. Substitut neutre évitant <code>if(x!=null)</code>. JDK : <code>Collections.emptyList()</code>. Alt : <code>Optional</code>. Souvent Singleton.</td></tr>' +
                '<tr><td><strong>Poids-mouche</strong></td><td>Beaucoup de petits objets → partager intrinsèque via Fabrique, passer <code>étatExtrinsèque</code> en param. JDK : <code>Integer.valueOf</code>.</td></tr>' +
                '<tr><td><strong>Composite</strong></td><td>Arbre partie-tout uniforme (Leaf vs Composite). Compromis <code>add/remove</code> : Component (risque Leaf) vs Composite (check type).</td></tr>' +
                '<tr><td><strong>Itérateur</strong></td><td>Parcourir sans exposer structure. Externe (souple, <code>modCount</code>) vs Interne (<code>forEach</code>). <code>NullIterator</code> (<code>isDone=true</code>).</td></tr>' +
                '<tr><td><strong>Commande</strong></td><td>Requête en objet (<code>Invoker→Command→Receiver</code>). Undo/Redo, <code>Macro</code>, lambdas, <code>Runnable</code>, JUnit <code>TestCase</code>.</td></tr>' +
                '<tr><td><strong>Proxy</strong></td><td>Contrôler accès / lazy. <strong>4 types :</strong> Distant (RMI Stub), Virtuel (ImageProxy), Protection, Smart pointer.</td></tr>' +
                '<tr><td><strong>Template Method</strong></td><td>Squelette d\'algo + Crochets (<code>protected abstract do...</code>). Base des frameworks (MacApp).</td></tr>' +
                '<tr><td><strong>Façade</strong></td><td>Interface simple devant sous-système complexe. Limite : n\'empêche pas accès direct interne.</td></tr>' +
                '<tr><td><strong>Factory Method</strong></td><td>Sous-classes choisissent le produit créé (variantes abstract vs défaut ; relie hiérarchies parallèles).</td></tr>' +
                '<tr><td><strong>Abstract Factory</strong></td><td>Créer familles de produits cohérents sans classes concrètes. Difficile d\'ajouter familles/types.</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p style="font-size:6.5pt;color:#52606D;">Autres GoF du QCM : <em>Adapter</em> (convertit interface), <em>Bridge</em> (découple abstraction/impl), <em>Builder</em> (représentations), <em>Chain of Resp.</em>, <em>Interpreter</em>, <em>Mediator</em>, <em>Memento</em> (snapshot), <em>Observer</em> (notifications), <em>Prototype</em> (clonage), <em>Visitor</em>.</p>' +
          '</div>' +
        '</div>' +

        '<div class="a4-col">' +
          '<div class="a4-block">' +
            '<div class="a4-block-title p0"><span>6. SNIPPETS JAVA INCONTOURNABLES (★)</span><span>CODE</span></div>' +
            '<pre class="a4-code">// 1. SINGLETON HOLDER (lazy + thread-safe)\n' +
            'public class Sys {\n' +
            '  private Sys() {}\n' +
            '  public static Sys getInstance() { return Holder.I; }\n' +
            '  private static class Holder { private static final Sys I = new Sys(); }\n' +
            '}</pre>' +
            '<pre class="a4-code">// 2. DÉCORATEUR (interface + abstrait + concret)\n' +
            'public interface Character { int attack(); int defend(); }\n' +
            'public abstract class CharDec implements Character {\n' +
            '  protected final Character c;\n' +
            '  protected CharDec(Character c) { this.c = c; }\n' +
            '  public int attack(){ return c.attack(); } public int defend(){ return c.defend(); }\n' +
            '}\n' +
            'public class ShieldDec extends CharDec {\n' +
            '  public ShieldDec(Character c){super(c);} public int defend(){return c.defend()*3;}\n' +
            '}</pre>' +
            '<pre class="a4-code">// 3. PATRON ÉTAT (Context + Interface default + État concret)\n' +
            'public interface State {\n' +
            '  default void run(){ throw new IllegalStateException(); }\n' +
            '  default void sleep(){ throw new IllegalStateException(); }\n' +
            '}\n' +
            'public class Thread {\n' +
            '  private State state = new Ready(this);\n' +
            '  public void run(){ state.run(); }  void setRunning(){ state = new Running(this); }\n' +
            '}\n' +
            'public class Ready implements State {\n' +
            '  private final Thread t; public Ready(Thread t){this.t=t;}\n' +
            '  public void run(){ t.setRunning(); }\n' +
            '}</pre>' +
          '</div>' +

          '<div class="a4-block">' +
            '<div class="a4-block-title p1"><span>7. CODE SMELLS (6 FAMILLES, 25 ODEURS — KENT BECK)</span><span>P1</span></div>' +
            '<p>Heuristique (indice ≠ certitude, ≠ forcément mauvais, toujours laid). Remède par Refactoring.</p>' +
            '<table class="a4-table">' +
              '<thead><tr><th>Famille</th><th>Odeurs &amp; Principe violé / Remède</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>Comprehensive</strong></td><td>• <em>Code dupliqué</em> (viole « 1 fois et 1 seule »)<br>• <em>Commentaires</em> (doit dire l\'intention ; Ron Jeffries)<br>• <em>Code mort</em> (fausse faible couverture)</td></tr>' +
                '<tr><td><strong>Overweighted</strong></td><td>• <em>Classes volumineuses</em> (Large) • <em>Classes omnipotentes</em> (God Class) • <em>Méthodes longues</em> (complexité cyclo) → Viol SRP</td></tr>' +
                '<tr><td><strong>Lack of abstraction</strong></td><td>• <em>Types primitifs</em> (Wrappers) • <em>Longue liste params</em> (&gt;3-4) • <em>Groupes données</em> (Point, Date) • <em>Shotgun Surgery</em> (modifs dispersées)</td></tr>' +
                '<tr><td><strong>OO Gluttons</strong></td><td>• <em>Trop de méthodes privées</em> • <em>Hiérarchies parallèles</em><br>• <em>Chaînes de messages</em> (viole <strong>Déméter</strong>)<br>• <em>Généralité spéculative</em> (viole <strong>YAGNI</strong>)<br>• <em>Intermédiaire</em> (exc. Médiateur/Façade)</td></tr>' +
                '<tr><td><strong>OO Timidness</strong></td><td>• <em>Data Class</em> • <em>Feature Envy</em> • <em>Code imbriqué</em> • <em>Attributs temp.</em><br>• <em>Héritage refusé</em> (viole <strong>Liskov</strong>)<br>• <em>Classes similaires / interfaces diff.</em> • <em>Méthodes utilitaires</em> (static)</td></tr>' +
                '<tr><td><strong>Naming</strong></td><td>• <em>Type dans le nom</em> (<code>priceInt</code>) • <em>Nom peu explicite</em> • <em>Noms incohérents</em></td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>'
  };
})();
