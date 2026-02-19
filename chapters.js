// ===== Chapter Content =====
const CHAPTERS = [

// ======================== CHAPTER 1 ========================
{id:'ch1', html:`
<section class="chapter" id="ch1">
<div class="chapter-header">
  <div class="chapter-era">Prelude &middot; 1840s&ndash;1940s</div>
  <h2>Chapter 1: Intellectual Foundations</h2>
</div>

<p>The story of artificial intelligence does not begin with computers. It begins with a question as old as philosophy itself: <em>Can a machine think?</em> The intellectual ancestry of AI stretches back centuries, through logic, mathematics, and the mechanization of reason. But the specific technical foundations that made AI possible crystallized in a remarkable burst of insight during the 1930s and 1940s.</p>

<h3>1.1 Babbage, Lovelace, and the Dream of Mechanical Computation</h3>

<p>In the 1830s, <span class="key-figure">Charles Babbage</span> designed the Analytical Engine — a mechanical general-purpose computer that anticipated virtually every feature of modern computing: an arithmetic logic unit (the "mill"), memory (the "store"), conditional branching, and loops. <span class="key-figure">Ada Lovelace</span>, working with Babbage, wrote what is often considered the first computer program (for computing Bernoulli numbers) and made a prescient observation: the Engine "has no pretensions whatever to <em>originate</em> anything. It can do whatever we <em>know how to order it</em> to perform." This framing of computation as executing instructions — and its limitations — would echo through AI debates for the next two centuries.</p>

<h3>1.2 Formal Logic: Boole, Frege, and Russell</h3>

<p><span class="key-figure">George Boole</span>'s <em>The Laws of Thought</em> (1854) showed that logical reasoning could be reduced to algebraic manipulation of symbols — TRUE and FALSE as 1 and 0, AND as multiplication, OR as addition. This was the first demonstration that thought (at least deductive thought) could be mechanized. <span class="key-figure">Gottlob Frege</span>'s <em>Begriffsschrift</em> (1879) created predicate logic, and <span class="key-figure">Bertrand Russell</span> and <span class="key-figure">Alfred North Whitehead</span>'s <em>Principia Mathematica</em> (1910&ndash;13) attempted to derive all of mathematics from logical axioms. These formal systems became the substrate upon which symbolic AI would be built.</p>

<h3>1.3 Gödel, Turing, and the Limits of Computation</h3>

<p>In 1931, <span class="key-figure">Kurt Gödel</span> shattered the Hilbert program with his incompleteness theorems: any consistent formal system powerful enough to express arithmetic contains true statements that cannot be proven within the system. This revealed fundamental limits to what formal reasoning can achieve.</p>

<p><span class="key-figure">Alan Turing</span>'s 1936 paper "On Computable Numbers" introduced the Turing machine — an abstract device with an infinite tape and a finite set of states that can compute anything that is computable. Turing proved that the <em>halting problem</em> (determining whether an arbitrary program will finish) is undecidable, establishing absolute limits on what computation can determine. But his framework also established something extraordinary: a single, universal machine can simulate any other computing machine. The <strong>Church-Turing thesis</strong> — that Turing machines capture the full extent of effective computability — remains a foundational assumption of computer science and AI.</p>

<div class="concept-card">
<div class="card-label">Key Concept</div>
<h4>The Universal Turing Machine</h4>
<p>Turing showed that one machine, given the right program (encoded on its tape), can simulate any other Turing machine. This is the theoretical basis for general-purpose computers — and for the belief that a single physical machine could, in principle, exhibit any form of intelligence, provided we write the right program.</p>
</div>

<h3>1.4 Claude Shannon and Information Theory (1948)</h3>

<p><span class="key-figure">Claude Shannon</span>'s landmark paper "A Mathematical Theory of Communication" (1948) created information theory, arguably the most important mathematical framework of the 20th century. Shannon defined <strong>information entropy</strong>:</p>

<div class="concept-card">
<div class="card-label">Mathematical Foundation</div>
<h4>Shannon Entropy</h4>
<p>H(X) = &minus;&sum; p(x<sub>i</sub>) log<sub>2</sub> p(x<sub>i</sub>)</p>
<p>This measures the average uncertainty (in bits) of a random variable X. A fair coin has H = 1 bit. Shannon showed that entropy is the fundamental limit on data compression and that channel capacity is the fundamental limit on reliable communication. His framework provided the mathematical vocabulary for measuring information content, redundancy, and noise — concepts that permeate modern machine learning, from cross-entropy loss functions to information-theoretic bounds on generalization.</p>
</div>

<p>Shannon's 1950 paper on chess programming also outlined the first algorithm for computer chess, introducing minimax search with evaluation functions — techniques that would dominate game-playing AI for decades. His earlier master's thesis (1937) had already shown that Boolean algebra could be implemented with electrical switching circuits, bridging Boole's abstract logic with physical hardware.</p>

<h3>1.5 Norbert Wiener and Cybernetics (1948)</h3>

<p><span class="key-figure">Norbert Wiener</span>'s <em>Cybernetics: or Control and Communication in the Animal and the Machine</em> (1948) established the study of feedback systems. Wiener argued that both biological organisms and machines use negative feedback loops to maintain stability and pursue goals. A thermostat adjusting temperature, an anti-aircraft gun tracking a target, and a human reaching for a cup all use the same principle: measuring the difference between the desired state and the actual state, then acting to reduce that difference.</p>

<p>Cybernetics profoundly influenced early AI by suggesting that intelligence is not mysterious — it is the product of information processing and feedback. Wiener also presciently warned about automation's societal effects in <em>The Human Use of Human Beings</em> (1950).</p>

<h3>1.6 McCulloch-Pitts Neurons (1943)</h3>

<p><span class="key-figure">Warren McCulloch</span> (a neurophysiologist) and <span class="key-figure">Walter Pitts</span> (a mathematical prodigy) published "A Logical Calculus of the Ideas Immanent in Nervous Activity" (1943), proposing the first mathematical model of a neuron. Their model was a binary threshold unit: it sums weighted inputs and fires (outputs 1) if the sum exceeds a threshold, otherwise outputs 0.</p>

<div class="figure">
<svg viewBox="0 0 500 200" width="500" height="200">
  <defs>
    <marker id="arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6Z" fill="#5c4510"/></marker>
  </defs>
  <!-- Inputs -->
  <circle cx="60" cy="40" r="22" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <text x="60" y="45" text-anchor="middle" font-family="EB Garamond" font-size="14" fill="#3a2a0a">x₁</text>
  <circle cx="60" cy="110" r="22" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <text x="60" y="115" text-anchor="middle" font-family="EB Garamond" font-size="14" fill="#3a2a0a">x₂</text>
  <circle cx="60" cy="170" r="22" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <text x="60" y="175" text-anchor="middle" font-family="EB Garamond" font-size="14" fill="#3a2a0a">x₃</text>
  <!-- Weights -->
  <line x1="82" y1="40" x2="195" y2="95" stroke="#5c4510" stroke-width="2" marker-end="url(#arr)"/>
  <text x="130" y="58" font-family="EB Garamond" font-size="12" fill="#8b6914">w₁</text>
  <line x1="82" y1="110" x2="195" y2="105" stroke="#5c4510" stroke-width="2" marker-end="url(#arr)"/>
  <text x="135" y="100" font-family="EB Garamond" font-size="12" fill="#8b6914">w₂</text>
  <line x1="82" y1="170" x2="195" y2="115" stroke="#5c4510" stroke-width="2" marker-end="url(#arr)"/>
  <text x="130" y="155" font-family="EB Garamond" font-size="12" fill="#8b6914">w₃</text>
  <!-- Neuron -->
  <circle cx="220" cy="105" r="30" fill="#f5d16a" stroke="#8b6914" stroke-width="2.5"/>
  <text x="220" y="100" text-anchor="middle" font-family="EB Garamond" font-size="11" fill="#3a2a0a">Σwᵢxᵢ</text>
  <text x="220" y="116" text-anchor="middle" font-family="EB Garamond" font-size="11" fill="#3a2a0a">&gt; θ ?</text>
  <!-- Output -->
  <line x1="250" y1="105" x2="340" y2="105" stroke="#5c4510" stroke-width="2" marker-end="url(#arr)"/>
  <text x="295" y="97" font-family="EB Garamond" font-size="12" fill="#8b6914">output</text>
  <!-- Step function -->
  <rect x="350" y="55" width="120" height="100" fill="none" stroke="#b8860b" stroke-width="1" rx="4"/>
  <text x="410" y="72" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#8b6914">Step Function</text>
  <line x1="370" y1="135" x2="405" y2="135" stroke="#8b2500" stroke-width="2"/>
  <line x1="405" y1="135" x2="405" y2="85" stroke="#8b2500" stroke-width="2"/>
  <line x1="405" y1="85" x2="450" y2="85" stroke="#8b2500" stroke-width="2"/>
  <text x="395" y="148" font-family="EB Garamond" font-size="10" fill="#5c4510">θ</text>
  <text x="365" y="132" font-family="EB Garamond" font-size="10" fill="#5c4510">0</text>
  <text x="435" y="82" font-family="EB Garamond" font-size="10" fill="#5c4510">1</text>
</svg>
<div class="figure-caption">The McCulloch-Pitts neuron: inputs are weighted, summed, and passed through a threshold step function. This binary unit is the ancestor of all artificial neural networks.</div>
</div>

<p>McCulloch and Pitts proved that networks of these simple units could compute any Boolean function — effectively showing that neural networks are computationally universal. This paper, along with <span class="key-figure">Donald Hebb</span>'s learning rule (1949) — "neurons that fire together wire together" — laid the groundwork for connectionism and would ultimately lead to the deep learning revolution sixty years later.</p>

<h3>1.7 Von Neumann and the Architecture of Digital Computers</h3>

<p><span class="key-figure">John von Neumann</span>'s 1945 "First Draft of a Report on the EDVAC" described the stored-program computer architecture that bears his name: a single memory storing both instructions and data, a central processing unit, and sequential instruction execution. Nearly all modern computers follow this blueprint. Von Neumann was also deeply interested in the parallels between brains and computers, and his unfinished <em>The Computer and the Brain</em> (1958) explored these connections. His architecture became the physical platform on which AI would be built.</p>

<h3>1.8 Early Hardware: From Vacuum Tubes to Transistors</h3>

<p><strong>ENIAC</strong> (1945), with 17,468 vacuum tubes, was the first general-purpose electronic computer, capable of ~5,000 additions per second. It filled a room, weighed 30 tons, and consumed 150 kilowatts. The invention of the <strong>transistor</strong> at Bell Labs (1947, by Bardeen, Brattain, and Shockley) began the miniaturization revolution. The first integrated circuit (Jack Kilby, 1958; Robert Noyce, 1959) put multiple transistors on a single chip, setting the stage for Moore's Law and the exponential growth in computing power that would eventually make AI practical.</p>

<div class="tech-spec">
<h4>Hardware Evolution: Vacuum Tubes to Early ICs</h4>
<table>
<tr><td>ENIAC (1945)</td><td>17,468 vacuum tubes, 5,000 adds/sec, 150 kW</td></tr>
<tr><td>Transistor (1947)</td><td>Bell Labs — smaller, reliable, low power</td></tr>
<tr><td>First IC (1958)</td><td>Kilby/Noyce — multiple components on one chip</td></tr>
<tr><td>IBM 7090 (1959)</td><td>Transistorized mainframe, ~229K adds/sec</td></tr>
<tr><td>PDP-1 (1960)</td><td>$120K minicomputer — made computing interactive</td></tr>
</table>
</div>

</section>
`},

// ======================== CHAPTER 2 ========================
{id:'ch2', html:`
<section class="chapter" id="ch2">
<div class="chapter-header">
  <div class="chapter-era">The Birth of a Field &middot; 1950&ndash;1956</div>
  <h2>Chapter 2: The Dawn of Artificial Intelligence</h2>
</div>

<h3>2.1 Turing's Foundational Question (1950)</h3>

<p>In October 1950, <span class="key-figure">Alan Turing</span> published "Computing Machinery and Intelligence" in the journal <em>Mind</em>, posing the question that would define a field: "Can machines think?" Rather than debating the definition of "think," Turing proposed an operational test — the <strong>Imitation Game</strong> (now called the Turing Test). A human interrogator communicates via text with both a human and a machine. If the interrogator cannot reliably distinguish which is which, the machine can be said to exhibit intelligence.</p>

<p>Turing systematically addressed nine objections to machine intelligence, including the theological objection ("thinking is a function of the soul"), the mathematical objection (Gödel's limitations), Lady Lovelace's objection ("machines can only do what they are told"), and the argument from consciousness. He predicted that by the year 2000, computers with ~128 MB of memory could fool 30% of interrogators in a 5-minute test. He proposed that machine learning — particularly learning in the manner of a child — would be more productive than trying to program adult-level intelligence directly.</p>

<blockquote>
"We can only see a short distance ahead, but we can see plenty there that needs to be done."
<cite>— Alan Turing, "Computing Machinery and Intelligence" (1950)</cite>
</blockquote>

<h3>2.2 Arthur Samuel and Machine Learning (1952&ndash;1962)</h3>

<p><span class="key-figure">Arthur Samuel</span> at IBM began building a checkers-playing program in 1952 that could improve through experience — and in doing so, coined the term <strong>"machine learning."</strong> Samuel's program used two key techniques: <em>rote learning</em> (memorizing board positions and their outcomes) and <em>generalization</em> (using a polynomial evaluation function over board features, whose coefficients were adjusted through self-play). The program used alpha-beta pruning for search and learned by playing thousands of games against itself.</p>

<p>By 1962, Samuel's program defeated Robert Nealey, a former Connecticut state checkers champion (though Nealey was not at full strength — this is sometimes overstated in the literature). The program was demonstrated on television and became one of the earliest public examples of AI. Samuel's work established the fundamental paradigm of machine learning: rather than explicitly programming knowledge, create systems that learn from experience.</p>

<h3>2.3 The Dartmouth Workshop (Summer 1956)</h3>

<p>The event that officially founded artificial intelligence as a discipline was a summer workshop at Dartmouth College, organized by four young scientists: <span class="key-figure">John McCarthy</span> (Dartmouth), <span class="key-figure">Marvin Minsky</span> (Harvard), <span class="key-figure">Nathaniel Rochester</span> (IBM), and <span class="key-figure">Claude Shannon</span> (Bell Labs). Their proposal, submitted in August 1955, contained one of the most ambitious statements in the history of science:</p>

<blockquote>
"We propose that a 2 month, 10 man study of artificial intelligence be carried out during the summer of 1956 at Dartmouth College in Hanover, New Hampshire. The study is to proceed on the basis of the conjecture that every aspect of learning or any other feature of intelligence can in principle be so precisely described that a machine can be made to simulate it."
<cite>— Dartmouth Proposal (1955), McCarthy, Minsky, Rochester, Shannon</cite>
</blockquote>

<p>The workshop brought together the leading figures who would shape AI for decades. <span class="key-figure">Allen Newell</span> and <span class="key-figure">Herbert Simon</span> presented the Logic Theorist, which could prove theorems in propositional logic from Russell and Whitehead's <em>Principia Mathematica</em> — arguably the first AI program. Other attendees included <span class="key-figure">Ray Solomonoff</span> (who would develop algorithmic probability theory), <span class="key-figure">Oliver Selfridge</span> (pattern recognition pioneer), and <span class="key-figure">Trenchard More</span>.</p>

<p>McCarthy coined the term "Artificial Intelligence" specifically for this workshop, choosing it over alternatives like "automata studies" or "complex information processing" to emphasize the ambition of the project and to distinguish it from cybernetics (Wiener's domain). The term stuck, and with it, the field was born.</p>

<div class="figure">
<svg viewBox="0 0 520 280" width="520" height="280">
  <rect x="0" y="0" width="520" height="280" fill="#faf6eb" rx="10"/>
  <text x="260" y="30" text-anchor="middle" font-family="Playfair Display" font-size="14" font-weight="700" fill="#3a2a0a">Dartmouth Workshop Attendees (1956)</text>
  <!-- Grid of people -->
  <g font-family="EB Garamond" font-size="11" fill="#2c1810">
    <rect x="20" y="50" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="92" y="68" text-anchor="middle" font-weight="700">John McCarthy</text>
    <text x="92" y="84" text-anchor="middle" font-size="9.5" fill="#7a6655">Coined "AI", created LISP</text>

    <rect x="185" y="50" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="257" y="68" text-anchor="middle" font-weight="700">Marvin Minsky</text>
    <text x="257" y="84" text-anchor="middle" font-size="9.5" fill="#7a6655">Co-founded MIT AI Lab</text>

    <rect x="350" y="50" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="422" y="68" text-anchor="middle" font-weight="700">Claude Shannon</text>
    <text x="422" y="84" text-anchor="middle" font-size="9.5" fill="#7a6655">Information Theory</text>

    <rect x="20" y="115" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="92" y="133" text-anchor="middle" font-weight="700">Allen Newell</text>
    <text x="92" y="149" text-anchor="middle" font-size="9.5" fill="#7a6655">Logic Theorist, GPS</text>

    <rect x="185" y="115" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="257" y="133" text-anchor="middle" font-weight="700">Herbert Simon</text>
    <text x="257" y="149" text-anchor="middle" font-size="9.5" fill="#7a6655">Bounded rationality, Nobel</text>

    <rect x="350" y="115" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="422" y="133" text-anchor="middle" font-weight="700">Nat Rochester</text>
    <text x="422" y="149" text-anchor="middle" font-size="9.5" fill="#7a6655">IBM, neural net simulations</text>

    <rect x="20" y="180" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="92" y="198" text-anchor="middle" font-weight="700">Ray Solomonoff</text>
    <text x="92" y="214" text-anchor="middle" font-size="9.5" fill="#7a6655">Algorithmic probability</text>

    <rect x="185" y="180" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="257" y="198" text-anchor="middle" font-weight="700">Oliver Selfridge</text>
    <text x="257" y="214" text-anchor="middle" font-size="9.5" fill="#7a6655">Pandemonium model</text>

    <rect x="350" y="180" width="145" height="52" rx="6" fill="#fcefc7" stroke="#d4a843" stroke-width="1"/>
    <text x="422" y="198" text-anchor="middle" font-weight="700">Trenchard More</text>
    <text x="422" y="214" text-anchor="middle" font-size="9.5" fill="#7a6655">Princeton, formal languages</text>
  </g>
  <text x="260" y="260" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#7a6655" font-style="italic">The workshop ran for approximately 6 weeks at Dartmouth College, Hanover, NH</text>
</svg>
<div class="figure-caption">Key attendees at the 1956 Dartmouth Workshop — the founding event of AI as a field.</div>
</div>

<h3>2.4 The Perceptron (1958)</h3>

<p><span class="key-figure">Frank Rosenblatt</span>, a psychologist at the Cornell Aeronautical Laboratory, built the Perceptron — the first machine that could <em>learn</em> to classify inputs. Inspired by McCulloch-Pitts neurons and Hebb's learning rule, the Perceptron was implemented on custom hardware (the Mark I Perceptron machine, connected to a 20&times;20 photocell array) and could learn to distinguish simple shapes.</p>

<p>The Perceptron learning algorithm is elegant: for each misclassified input, adjust the weights in the direction that would correct the error. Rosenblatt proved the <strong>Perceptron Convergence Theorem</strong>: if the training data is linearly separable, the algorithm is guaranteed to find a separating hyperplane in a finite number of steps. This was the first formal learning guarantee in AI.</p>

<p>The New York Times reported on the Perceptron with a headline claiming the Navy had built a machine that could "learn" — generating both excitement and, from the symbolic AI camp, skepticism that would simmer for a decade.</p>

<h3>2.5 Early Optimism</h3>

<p>The late 1950s were marked by extraordinary optimism. Herbert Simon and Allen Newell predicted in 1958 that within ten years, a computer would be chess champion and would discover and prove an important mathematical theorem. Simon predicted in 1965 that "machines will be capable, within twenty years, of doing any work a man can do." These predictions reflected genuine excitement about early successes but dramatically underestimated the difficulty of common-sense reasoning, perception, and language understanding.</p>

</section>
`},

// ======================== CHAPTER 3 ========================
{id:'ch3', html:`
<section class="chapter" id="ch3">
<div class="chapter-header">
  <div class="chapter-era">The Symbolic Era &middot; 1956&ndash;1974</div>
  <h2>Chapter 3: Symbolic AI & Early Programs</h2>
</div>

<h3>3.1 LISP and the Language of AI (1958)</h3>

<p><span class="key-figure">John McCarthy</span> created LISP (LISt Processing) in 1958, and it became the lingua franca of AI research for three decades. LISP was revolutionary in multiple ways: it treated code as data (homoiconicity), introduced recursive functions as a programming paradigm, pioneered garbage collection for automatic memory management, and supported dynamic typing and interactive development. Its fundamental data structure — the linked list — was perfect for representing the symbolic expressions central to AI reasoning.</p>

<p>McCarthy also introduced key AI concepts during this period: <strong>time-sharing</strong> (allowing multiple users to share a computer interactively), the <strong>situation calculus</strong> (a formal language for reasoning about actions and change), and the <strong>frame problem</strong> (how to efficiently represent what <em>doesn't</em> change when an action is performed — a challenge that would bedevil symbolic AI for decades).</p>

<h3>3.2 The General Problem Solver (1957&ndash;1961)</h3>

<p><span class="key-figure">Allen Newell</span> and <span class="key-figure">Herbert Simon</span>'s General Problem Solver (GPS) embodied the hypothesis that intelligence is search through a problem space. GPS used <strong>means-ends analysis</strong>: compare the current state with the goal state, identify the most important difference, find an operator that reduces that difference, and if the operator's preconditions aren't met, set satisfying them as a sub-goal. This recursive decomposition strategy mimicked how humans described their own problem-solving (based on think-aloud protocols).</p>

<p>GPS could solve logic puzzles, the Tower of Hanoi, simple algebraic problems, and parsing tasks. Its significance lay not in its narrow capabilities but in its architecture: the idea that a general-purpose reasoning strategy could be separated from domain-specific knowledge. This separation of <em>inference engine</em> from <em>knowledge base</em> would become the core architecture of expert systems two decades later.</p>

<h3>3.3 ELIZA and Natural Language (1964&ndash;1966)</h3>

<p><span class="key-figure">Joseph Weizenbaum</span> at MIT created ELIZA, one of the first programs to process natural language. Its most famous script, DOCTOR, simulated a Rogerian psychotherapist. ELIZA worked through simple pattern matching and substitution rules — it had no understanding of meaning whatsoever. For example, if a user typed "My mother hates me," ELIZA would match the pattern "My [FAMILY_MEMBER] [VERB] me" and respond with "Tell me more about your family."</p>

<p>What shocked Weizenbaum was not ELIZA's sophistication (it was deliberately simple) but users' <em>reactions</em>. His secretary asked him to leave the room so she could have a private conversation with the program. Students spent hours confiding in it. Weizenbaum's own secretary knew the program was just pattern matching, yet still felt it understood her. Weizenbaum called this the <strong>"ELIZA effect"</strong> — humans' deep tendency to attribute understanding to systems that merely manipulate symbols convincingly. He became one of AI's sharpest critics, arguing in <em>Computer Power and Human Reason</em> (1976) that there are things computers <em>ought not</em> to do, even if they can.</p>

<h3>3.4 Shakey the Robot (1966&ndash;1972)</h3>

<p>Built at the Stanford Research Institute (SRI), <span class="key-figure">Shakey</span> was the first general-purpose mobile robot that could reason about its own actions. Shakey combined computer vision (using a TV camera to identify objects and walls), natural language input (simple commands), and planning. Its most important contribution was <strong>STRIPS</strong> (Stanford Research Institute Problem Solver) — a planning system that represented actions by their preconditions and effects. For example, PUSH(box, room1, room2) has precondition [robot_in(room1) AND box_in(room1)] and effects [box_in(room2) AND NOT box_in(room1)].</p>

<p>STRIPS' action representation — preconditions and effects on a state — became the foundation of AI planning and influenced robotics, game AI, and even modern systems like PDDL (Planning Domain Definition Language). Shakey itself was slow and fragile, but its ideas were foundational.</p>

<h3>3.5 Micro-Worlds: SHRDLU and Blocks World (1968&ndash;1970)</h3>

<p><span class="key-figure">Terry Winograd</span>'s SHRDLU (1968&ndash;70) could understand and respond to English commands about a simulated world of colored blocks on a table. Users could say "Pick up a big red block" or "Put the blue pyramid on the block in the box" and SHRDLU would execute the command, understanding context and resolving ambiguities. It combined natural language parsing (using a systemic grammar), semantic reasoning, and planning in one integrated system.</p>

<p>SHRDLU was remarkably fluent within its micro-world — but this was also its limitation. The "blocks world" approach assumed that intelligence could be studied in toy domains and then scaled up. This assumption proved deeply flawed: real-world language and reasoning involve open-ended common sense that cannot be captured by small, closed systems. The gap between blocks-world success and real-world competence became known as the <strong>qualification problem</strong> and the broader challenge of <strong>common-sense reasoning</strong>.</p>

<h3>3.6 Minsky & Papert's "Perceptrons" (1969)</h3>

<p><span class="key-figure">Marvin Minsky</span> and <span class="key-figure">Seymour Papert</span>'s book <em>Perceptrons</em> (1969) rigorously analyzed the limitations of single-layer perceptrons. They proved that a single perceptron cannot compute the XOR function (or any non-linearly-separable function), cannot determine whether a figure is connected, and cannot compute parity. While these were limitations of <em>single-layer</em> networks — multi-layer networks could overcome them — the book's impact went far beyond its mathematical claims.</p>

<div class="figure">
<svg viewBox="0 0 480 220" width="480" height="220">
  <rect x="0" y="0" width="480" height="220" fill="#faf6eb" rx="8"/>
  <text x="240" y="25" text-anchor="middle" font-family="Playfair Display" font-size="13" font-weight="700" fill="#3a2a0a">The XOR Problem — Why Single-Layer Perceptrons Fail</text>
  <!-- AND (linearly separable) -->
  <text x="120" y="50" text-anchor="middle" font-family="EB Garamond" font-size="12" font-weight="600" fill="#5c4510">AND (Separable)</text>
  <rect x="40" y="60" width="160" height="140" fill="none" stroke="#d4a843" stroke-width="1" rx="4"/>
  <circle cx="80" cy="170" r="8" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <text x="80" y="174" text-anchor="middle" font-size="10" fill="#3a2a0a">0,0</text>
  <circle cx="160" cy="170" r="8" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <text x="160" y="174" text-anchor="middle" font-size="10" fill="#3a2a0a">1,0</text>
  <circle cx="80" cy="90" r="8" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <text x="80" y="94" text-anchor="middle" font-size="10" fill="#3a2a0a">0,1</text>
  <circle cx="160" cy="90" r="8" fill="#8b2500" stroke="#8b2500" stroke-width="2"/>
  <text x="160" y="94" text-anchor="middle" font-size="10" fill="white">1,1</text>
  <line x1="50" y1="75" x2="190" y2="155" stroke="#27ae60" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- XOR (not linearly separable) -->
  <text x="360" y="50" text-anchor="middle" font-family="EB Garamond" font-size="12" font-weight="600" fill="#5c4510">XOR (Not Separable)</text>
  <rect x="280" y="60" width="160" height="140" fill="none" stroke="#d4a843" stroke-width="1" rx="4"/>
  <circle cx="320" cy="170" r="8" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <text x="320" y="174" text-anchor="middle" font-size="10" fill="#3a2a0a">0,0</text>
  <circle cx="400" cy="170" r="8" fill="#8b2500" stroke="#8b2500" stroke-width="2"/>
  <text x="400" y="174" text-anchor="middle" font-size="10" fill="white">1,0</text>
  <circle cx="320" cy="90" r="8" fill="#8b2500" stroke="#8b2500" stroke-width="2"/>
  <text x="320" y="94" text-anchor="middle" font-size="10" fill="white">0,1</text>
  <circle cx="400" cy="90" r="8" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <text x="400" y="94" text-anchor="middle" font-size="10" fill="#3a2a0a">1,1</text>
  <text x="360" y="135" text-anchor="middle" font-family="EB Garamond" font-size="11" fill="#8b2500">No single line</text>
  <text x="360" y="148" text-anchor="middle" font-family="EB Garamond" font-size="11" fill="#8b2500">can separate!</text>
</svg>
<div class="figure-caption">AND is linearly separable (a single line divides the classes), but XOR is not. Minsky and Papert proved this limitation rigorously.</div>
</div>

<p>The book was widely interpreted — fairly or not — as a proof that neural networks were fundamentally limited, and it devastated funding for connectionist research. Minsky and Papert acknowledged that multi-layer networks <em>could</em> in theory overcome these limitations but expressed pessimism about training them. This pessimism would not be overturned until backpropagation became practical in the 1980s.</p>

<h3>3.7 The Knowledge Representation Challenge</h3>

<p>Throughout the 1960s and early 1970s, AI researchers grappled with how to represent knowledge. <span class="key-figure">Minsky</span>'s <strong>frames</strong> (1974) represented stereotypical situations as structures with slots and default values (e.g., a "restaurant" frame has slots for menu, waiter, bill). <span class="key-figure">Roger Schank</span>'s conceptual dependency theory tried to reduce all language to a small set of primitive actions. <strong>Semantic networks</strong> represented knowledge as graphs of concepts linked by relations. Each approach had strengths but none could capture the full complexity of common-sense knowledge — a problem that remains partially unsolved today.</p>

</section>
`},

// ======================== CHAPTER 4 ========================
{id:'ch4', html:`
<section class="chapter" id="ch4">
<div class="chapter-header">
  <div class="chapter-era">Disillusionment &middot; 1974&ndash;1980</div>
  <h2>Chapter 4: The First AI Winter</h2>
</div>

<p>By the early 1970s, the bold predictions of AI's founders had not materialized. Machines could not understand natural language beyond toy domains. Robots could barely navigate a room. Theorem provers bogged down on anything beyond simple logic. The gap between promise and reality triggered a devastating backlash.</p>

<h3>4.1 The Lighthill Report (1973)</h3>

<p>In 1973, the UK Science Research Council commissioned mathematician <span class="key-figure">Sir James Lighthill</span> to evaluate the state of AI research. His report was damning: AI had failed to achieve its "grandiose objectives," and the techniques that worked in small domains suffered from <strong>combinatorial explosion</strong> — performance degraded catastrophically as problems scaled up. Lighthill specifically attacked the "building bridges" claim that basic research would eventually lead to powerful applications.</p>

<p>The report led to the near-total collapse of AI funding in the UK (except at Edinburgh and a few other centers) and was accompanied by a memorable BBC debate where Lighthill faced off against McCarthy, Michie, and Gregory. The episode demonstrated how quickly scientific establishments could turn against a field perceived as overpromising.</p>

<h3>4.2 DARPA Retrenchment</h3>

<p>In the United States, the Defense Advanced Research Projects Agency (DARPA) — which had funded most American AI research through its Information Processing Techniques Office (IPTO) — grew disillusioned after the Speech Understanding Research (SUR) program (1971&ndash;1976) produced mixed results. While Carnegie Mellon's HARPY system met the program's goals, other funded systems fell short. DARPA shifted toward more applied, milestone-driven research, and pure AI funding declined sharply. The Mansfield Amendment (1969), requiring defense research to have direct military relevance, further constricted basic AI research funding.</p>

<h3>4.3 The Combinatorial Explosion</h3>

<p>The fundamental technical problem underlying the first AI Winter was <strong>combinatorial explosion</strong>. Early AI programs worked by searching through possibilities: possible moves in a game, possible proof steps, possible parses of a sentence. But the number of possibilities grows exponentially with problem size. A chess game has roughly 10<sup>120</sup> possible games (the Shannon number). Exhaustive search was (and remains) impossible for most real-world problems.</p>

<div class="concept-card">
<div class="card-label">Key Concept</div>
<h4>Combinatorial Explosion</h4>
<p>If a problem has <em>b</em> choices at each step and requires <em>d</em> steps, the search space is <em>b<sup>d</sup></em>. For chess, b ≈ 35 (branching factor) and d ≈ 80 (moves per game), giving 35<sup>80</sup> ≈ 10<sup>123</sup> possible paths. No amount of hardware improvement can make brute-force search feasible — you need <em>intelligence</em> (heuristics, pruning, abstraction) to navigate these spaces. This is the core challenge that AI, in various forms, has always confronted.</p>
</div>

<h3>4.4 The Limits of Microworlds</h3>

<p>Successes like SHRDLU worked in constrained micro-worlds but failed to generalize. The real world has no neat boundaries, no closed set of objects, no finite set of rules. <span class="key-figure">Hubert Dreyfus</span>, a philosopher at MIT and later Berkeley, published <em>What Computers Can't Do</em> (1972), arguing that human intelligence relies on embodied, intuitive understanding — knowing <em>how</em> rather than knowing <em>that</em> — which cannot be captured by symbolic rules. The AI community mostly dismissed Dreyfus, but his critiques proved prescient: the symbolic approach alone was indeed insufficient.</p>

<h3>4.5 Neural Networks in Exile</h3>

<p>After Minsky and Papert's <em>Perceptrons</em>, neural network research entered a period of near-total dormancy. Major conferences stopped accepting neural network papers. Funding agencies viewed connectionism as discredited. A few researchers persisted in obscurity: <span class="key-figure">Paul Werbos</span> developed backpropagation in his 1974 PhD thesis (it went largely unnoticed), <span class="key-figure">Stephen Grossberg</span> continued work on adaptive resonance theory, and <span class="key-figure">Teuvo Kohonen</span> explored self-organizing maps. But mainstream AI had moved decisively toward symbolic methods, and neural networks would remain in the wilderness for over a decade.</p>

<h3>4.6 What Survived</h3>

<p>Not everything died. The first AI Winter was selective. Logic programming (Prolog, developed by Colmerauer and Roussel in 1972) gained traction in Europe. Knowledge representation research continued. McCarthy's group at Stanford and Minsky's at MIT maintained funding. And crucially, the foundational techniques — search, logic, planning, learning theory — continued to develop even as grand ambitions were scaled back. The winter was not the death of AI but a painful maturation.</p>

</section>
`},

// ======================== CHAPTER 5 ========================
{id:'ch5', html:`
<section class="chapter" id="ch5">
<div class="chapter-header">
  <div class="chapter-era">Renaissance &amp; Excess &middot; 1980&ndash;1988</div>
  <h2>Chapter 5: Expert Systems & the AI Boom</h2>
</div>

<h3>5.1 The Rise of Expert Systems</h3>

<p>The AI revival of the 1980s was driven by a specific, practical technology: <strong>expert systems</strong>. These programs encoded the knowledge of human experts as collections of IF-THEN rules and used inference engines to derive conclusions. The key insight was that knowledge — not general reasoning ability — was the bottleneck for intelligent behavior. As <span class="key-figure">Edward Feigenbaum</span> (Stanford) argued, "Knowledge is power" in AI.</p>

<h4>MYCIN (1976)</h4>
<p>Developed by <span class="key-figure">Edward Shortliffe</span> at Stanford, MYCIN diagnosed bacterial infections and recommended antibiotics. It had ~600 rules and used certainty factors (a numerical system for handling uncertainty, ranging from -1 to +1). In a blind evaluation, MYCIN's recommendations were rated acceptable by experts in 69% of cases — outperforming most of the human doctors tested, including infectious disease specialists. Despite this, MYCIN was never deployed clinically due to legal and ethical concerns about computer-aided diagnosis.</p>

<h4>DENDRAL (1965&ndash;) and Meta-DENDRAL</h4>
<p>DENDRAL, one of the earliest expert systems, determined molecular structures from mass spectrometry data. Meta-DENDRAL went further: it <em>learned</em> new rules for mass spectrometry fragmentation by analyzing data, making it one of the first systems to automate scientific knowledge acquisition.</p>

<h4>R1/XCON (1980)</h4>
<p>The commercial breakthrough came from <span class="key-figure">John McDermott</span>'s R1 (later XCON) at Digital Equipment Corporation. R1 configured VAX computer orders — a complex task involving thousands of components and compatibility constraints. By 1986, XCON had ~10,000 rules and was saving DEC an estimated $40 million per year by reducing errors in order configuration. R1 demonstrated that expert systems could deliver real business value, triggering a massive commercial wave.</p>

<h3>5.2 The AI Industry Boom</h3>

<p>R1's success sparked an industry. By 1985, companies were spending over $1 billion per year on expert systems. Dedicated AI companies proliferated: <strong>Symbolics</strong>, <strong>Lisp Machines Inc.</strong>, <strong>Teknowledge</strong>, <strong>Intellicorp</strong>, <strong>Applied Intelligence Systems</strong>. Large corporations — DEC, Boeing, AT&T, American Express — built internal AI groups. The LISP machine market boomed, with Symbolics selling dedicated workstations optimized for running LISP at prices of $50,000&ndash;$100,000.</p>

<h3>5.3 Japan's Fifth Generation Project (1982)</h3>

<p>In 1982, Japan's Ministry of International Trade and Industry (MITI) announced the <strong>Fifth Generation Computer Systems</strong> project — a 10-year, $850 million initiative to build massively parallel computers running Prolog that would achieve human-level AI, including natural language understanding and automated reasoning. The project aimed to leapfrog American computing dominance.</p>

<p>The announcement triggered near-panic in the West. The US responded with the <strong>Microelectronics and Computer Technology Corporation</strong> (MCC, 1982), DARPA's <strong>Strategic Computing Initiative</strong> ($1 billion over 1983&ndash;1993), and increased university AI funding. The UK launched the <strong>Alvey Programme</strong> (£350 million). Europe launched ESPRIT. The Cold War and trade competition amplified AI funding far beyond what the technology's maturity warranted.</p>

<h3>5.4 Backpropagation Resurfaces (1986)</h3>

<p>While the expert systems boom dominated the headlines, a quiet revolution was brewing in neural networks. <span class="key-figure">David Rumelhart</span>, <span class="key-figure">Geoffrey Hinton</span>, and <span class="key-figure">Ronald Williams</span> published "Learning Representations by Back-Propagating Errors" in <em>Nature</em> (1986), demonstrating that multi-layer neural networks could be trained effectively using backpropagation — the chain rule applied systematically to compute gradients of the loss function with respect to each weight in the network.</p>

<div class="figure">
<svg viewBox="0 0 520 280" width="520" height="280">
  <rect x="0" y="0" width="520" height="280" fill="#faf6eb" rx="8"/>
  <text x="260" y="25" text-anchor="middle" font-family="Playfair Display" font-size="13" font-weight="700" fill="#3a2a0a">Backpropagation in a Multi-Layer Network</text>

  <!-- Input layer -->
  <text x="60" y="55" text-anchor="middle" font-family="EB Garamond" font-size="11" fill="#8b6914">Input</text>
  <circle cx="60" cy="90" r="16" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <circle cx="60" cy="145" r="16" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>
  <circle cx="60" cy="200" r="16" fill="#fcefc7" stroke="#b8860b" stroke-width="2"/>

  <!-- Hidden layer -->
  <text x="210" y="55" text-anchor="middle" font-family="EB Garamond" font-size="11" fill="#8b6914">Hidden</text>
  <circle cx="210" cy="105" r="16" fill="#f5d16a" stroke="#8b6914" stroke-width="2"/>
  <circle cx="210" cy="170" r="16" fill="#f5d16a" stroke="#8b6914" stroke-width="2"/>

  <!-- Output layer -->
  <text x="370" y="55" text-anchor="middle" font-family="EB Garamond" font-size="11" fill="#8b6914">Output</text>
  <circle cx="370" cy="140" r="16" fill="#d4a843" stroke="#5c4510" stroke-width="2"/>

  <!-- Forward connections -->
  <g stroke="#b8860b" stroke-width="1.2" opacity="0.5">
    <line x1="76" y1="90" x2="194" y2="105"/><line x1="76" y1="90" x2="194" y2="170"/>
    <line x1="76" y1="145" x2="194" y2="105"/><line x1="76" y1="145" x2="194" y2="170"/>
    <line x1="76" y1="200" x2="194" y2="105"/><line x1="76" y1="200" x2="194" y2="170"/>
    <line x1="226" y1="105" x2="354" y2="140"/><line x1="226" y1="170" x2="354" y2="140"/>
  </g>

  <!-- Backprop arrows (red, dashed) -->
  <defs><marker id="redarr" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5Z" fill="#8b2500"/></marker></defs>
  <g stroke="#8b2500" stroke-width="1.8" stroke-dasharray="6,3" marker-end="url(#redarr)">
    <line x1="354" y1="133" x2="230" y2="110"/>
    <line x1="354" y1="147" x2="230" y2="168"/>
    <line x1="194" y1="100" x2="80" y2="90"/>
    <line x1="194" y1="175" x2="80" y2="200"/>
  </g>

  <!-- Labels -->
  <text x="290" y="108" font-family="EB Garamond" font-size="10" fill="#8b2500">∂L/∂w</text>
  <text x="130" y="88" font-family="EB Garamond" font-size="10" fill="#8b2500">∂L/∂w</text>

  <!-- Legend -->
  <line x1="30" y1="250" x2="60" y2="250" stroke="#b8860b" stroke-width="1.5"/>
  <text x="65" y="254" font-family="EB Garamond" font-size="10" fill="#5c4510">Forward pass</text>
  <line x1="160" y1="250" x2="190" y2="250" stroke="#8b2500" stroke-width="1.8" stroke-dasharray="6,3"/>
  <text x="195" y="254" font-family="EB Garamond" font-size="10" fill="#8b2500">Backward pass (gradient flow)</text>

  <text x="260" y="270" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#7a6655">w ← w − η · ∂L/∂w (gradient descent update)</text>
</svg>
<div class="figure-caption">Backpropagation: forward pass computes outputs; backward pass propagates error gradients using the chain rule to update every weight.</div>
</div>

<p>Backpropagation had been independently discovered several times: by <span class="key-figure">Paul Werbos</span> (1974), <span class="key-figure">David Parker</span> (1985), and <span class="key-figure">Yann LeCun</span> (1985). But the Rumelhart-Hinton-Williams paper, published in a high-profile journal with compelling demonstrations on tasks like learning family trees and symmetry detection, captured the field's attention. The PDP (Parallel Distributed Processing) books edited by Rumelhart and McClelland (1986) became instant classics, launching the <strong>connectionist</strong> revival.</p>

<h3>5.5 Semiconductor Progress: The Microprocessor Revolution</h3>

<p>Throughout the 1980s, semiconductor advances powered by <strong>Moore's Law</strong> provided ever-more-capable hardware. Intel's progression tells the story:</p>

<div class="tech-spec">
<h4>Semiconductor Progress: 1970s&ndash;1980s</h4>
<table>
<tr><td>Intel 4004 (1971)</td><td>2,300 transistors, 740 kHz, 10 μm process</td></tr>
<tr><td>Intel 8080 (1974)</td><td>4,500 transistors, 2 MHz, 6 μm</td></tr>
<tr><td>Intel 8086 (1978)</td><td>29,000 transistors, 10 MHz, 3 μm</td></tr>
<tr><td>Intel 80386 (1985)</td><td>275,000 transistors, 16&ndash;33 MHz, 1.5 μm</td></tr>
<tr><td>Intel 80486 (1989)</td><td>1.2 million transistors, 25&ndash;50 MHz, 1 μm</td></tr>
<tr><td>Symbolics 3600 (1983)</td><td>Dedicated LISP machine, $110K</td></tr>
</table>
</div>

<p>These improvements were steady and predictable — transistor count doubling roughly every 24 months, exactly as <span class="key-figure">Gordon Moore</span> had predicted in 1965. But critically, the hardware of the 1980s was still nowhere near powerful enough to train the large neural networks that would prove necessary for AI breakthroughs. The LISP machines that expert system companies depended on were expensive, specialized hardware — and they were about to be made obsolete.</p>

</section>
`},

// ======================== CHAPTER 6 ========================
{id:'ch6', html:`
<section class="chapter" id="ch6">
<div class="chapter-header">
  <div class="chapter-era">Collapse &amp; Rebuilding &middot; 1988&ndash;1993</div>
  <h2>Chapter 6: The Second AI Winter</h2>
</div>

<h3>6.1 The LISP Machine Crash (1987)</h3>

<p>The trigger for the second AI Winter was brutally commercial: the collapse of the LISP machine market. By 1987, general-purpose workstations from Sun Microsystems and others could run LISP nearly as fast as dedicated LISP machines — at a fraction of the cost. Symbolics, the poster child of the AI industry, saw revenues collapse. The company went from $36 million in revenue (1988) to bankruptcy proceedings by the early 1990s. Lisp Machines Inc. folded. Dozens of AI startups disappeared almost overnight.</p>

<h3>6.2 Expert System Brittleness</h3>

<p>The deeper problem was that expert systems had fundamental limitations that became apparent as companies tried to scale them:</p>

<ul>
<li><strong>Knowledge Acquisition Bottleneck</strong>: Extracting rules from human experts was painfully slow. A typical expert system took years to build and required dedicated "knowledge engineers" to interview experts and encode their reasoning.</li>
<li><strong>Brittleness</strong>: Expert systems failed catastrophically on inputs outside their training domain, with no graceful degradation. A medical diagnosis system trained on infectious diseases would give confidently wrong answers when presented with a cardiac case.</li>
<li><strong>Maintenance Nightmare</strong>: As rule bases grew to thousands of rules, they became nearly impossible to maintain. Rules interacted in unexpected ways, and modifying one rule could break others.</li>
<li><strong>No Learning</strong>: Most expert systems couldn't learn from experience. Every piece of knowledge had to be manually encoded.</li>
</ul>

<h3>6.3 The Fifth Generation Failure</h3>

<p>Japan's Fifth Generation project ended in 1992 without achieving its grand goals. The parallel Prolog machines worked but were not commercially viable. Natural language understanding and machine translation remained primitive. The project produced useful technology but failed as an AI moonshot. The failure deflated government enthusiasm for AI worldwide.</p>

<h3>6.4 DARPA's Retreat</h3>

<p>DARPA's Strategic Computing Initiative, which had aimed to build autonomous vehicles, pilot's associates, and battle management systems, wound down by 1993. While it produced useful spinoff technologies, the ambitious AI goals were not met. DARPA shifted funding toward more applied work and renamed its AI programs to avoid the stigmatized term. Researchers learned to pitch their work as "machine learning," "pattern recognition," "data mining," or "knowledge discovery" — anything but "AI."</p>

<h3>6.5 Seeds of the Future</h3>

<p>Yet the second AI Winter, like the first, was not total. Important work continued:</p>

<ul>
<li><span class="key-figure">Yann LeCun</span> at Bell Labs developed <strong>convolutional neural networks</strong> (CNNs), applying backpropagation to image recognition. His LeNet system (1989) read handwritten zip codes for the US Postal Service — a real-world deployment of neural networks that processed millions of pieces of mail.</li>
<li><span class="key-figure">Gerald Tesauro</span>'s TD-Gammon (1992) used temporal difference reinforcement learning to train a backgammon program that reached expert human level — a quiet vindication of neural network approaches.</li>
<li><strong>Probabilistic methods</strong> gained ground: Bayesian networks (Judea Pearl, 1988), Hidden Markov Models for speech recognition, and statistical natural language processing began replacing rule-based approaches.</li>
<li>Reinforcement learning theory matured with <span class="key-figure">Chris Watkins</span>' Q-learning (1989) and Sutton & Barto's comprehensive framework.</li>
</ul>

<p>The second AI Winter taught the field a crucial lesson: overpromising destroys credibility. The researchers who survived this period were those who made modest claims, delivered measurable results, and let performance speak for itself. This culture of empiricism — benchmark-driven, statistically rigorous — would define the next era of AI.</p>

</section>
`},

// ======================== CHAPTER 7 ========================
{id:'ch7', html:`
<section class="chapter" id="ch7">
<div class="chapter-header">
  <div class="chapter-era">Quiet Revolution &middot; 1993&ndash;2010</div>
  <h2>Chapter 7: Statistical Machine Learning & the Silicon Foundation</h2>
</div>

<p>The period from the early 1990s to the late 2000s is sometimes called AI's "quiet revolution." Without the hype cycles of previous decades, researchers made steady, measurable progress — driven by the convergence of three forces: better algorithms (statistical and probabilistic methods), more data (the internet), and exponentially growing hardware (Moore's Law in full force).</p>

<h3>7.1 The Statistical Turn</h3>

<p>The dominant paradigm shift was from hand-crafted rules to <strong>statistical learning from data</strong>. <span class="key-figure">Frederick Jelinek</span>, leading IBM's speech recognition group, captured the ethos: "Every time I fire a linguist, the performance of our speech recognizer goes up." This was not anti-intellectualism — it was the empirical observation that statistical models trained on large corpora outperformed hand-engineered rules.</p>

<h4>Support Vector Machines (1992&ndash;1995)</h4>
<p><span class="key-figure">Vladimir Vapnik</span> and colleagues developed SVMs based on rigorous statistical learning theory. An SVM finds the maximum-margin hyperplane separating two classes — the decision boundary with the largest gap between the nearest data points (support vectors). The <strong>kernel trick</strong> maps data into higher-dimensional feature spaces where linear separation becomes possible, without explicitly computing the mapping. SVMs achieved state-of-the-art results on handwriting recognition, text classification, and bioinformatics, and dominated ML benchmarks through the 2000s.</p>

<div class="concept-card">
<div class="card-label">Key Concept</div>
<h4>The Kernel Trick</h4>
<p>If data isn't linearly separable in its original space, the kernel trick maps it into a higher-dimensional space where it is — without ever computing coordinates in that space. Instead, you compute inner products via a kernel function: K(x, y) = φ(x) · φ(y). Common kernels: polynomial K(x,y) = (x·y + c)<sup>d</sup>, Gaussian RBF K(x,y) = exp(-||x-y||²/2σ²). This elegant mathematical trick made SVMs powerful yet computationally tractable.</p>
</div>

<h4>Probabilistic Graphical Models</h4>
<p><span class="key-figure">Judea Pearl</span>'s <em>Probabilistic Reasoning in Intelligent Systems</em> (1988) introduced Bayesian networks — directed acyclic graphs representing probabilistic dependencies between variables, with efficient algorithms for inference and learning. This framework unified much of AI and statistics, providing principled methods for reasoning under uncertainty. Pearl later won the Turing Award (2011) for his foundational work on causal reasoning.</p>

<h4>Ensemble Methods</h4>
<p><strong>Random Forests</strong> (<span class="key-figure">Leo Breiman</span>, 2001) combined many decision trees, each trained on random subsets of data and features, using bagging to reduce variance. <strong>Gradient Boosting</strong> (Friedman, 2001) sequentially fit weak learners to the residuals of previous models. <strong>AdaBoost</strong> (Freund & Schapire, 1997) adaptively reweighted training examples, focusing on hard cases. These ensemble methods were robust, interpretable, and became workhorses of applied ML — XGBoost (2016) would later dominate Kaggle competitions.</p>

<h3>7.2 LeNet-5 and Convolutional Neural Networks (1998)</h3>

<p><span class="key-figure">Yann LeCun</span>'s LeNet-5 (1998) was a refined CNN architecture for handwritten digit recognition that crystallized key design principles:</p>

<div class="figure">
<svg viewBox="0 0 560 200" width="560" height="200">
  <rect x="0" y="0" width="560" height="200" fill="#faf6eb" rx="8"/>
  <text x="280" y="22" text-anchor="middle" font-family="Playfair Display" font-size="12" font-weight="700" fill="#3a2a0a">LeNet-5 Architecture (LeCun, 1998)</text>
  <!-- Input -->
  <rect x="15" y="55" width="45" height="55" fill="#fcefc7" stroke="#b8860b" stroke-width="1.5" rx="3"/>
  <text x="37" y="87" text-anchor="middle" font-family="EB Garamond" font-size="9" fill="#3a2a0a">32×32</text>
  <text x="37" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#7a6655">Input</text>
  <!-- C1 -->
  <rect x="80" y="50" width="40" height="60" fill="#f5d16a" stroke="#8b6914" stroke-width="1.5" rx="3"/>
  <text x="100" y="78" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="#3a2a0a">28×28</text>
  <text x="100" y="88" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="#3a2a0a">×6</text>
  <text x="100" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#7a6655">Conv</text>
  <!-- S2 -->
  <rect x="140" y="58" width="35" height="46" fill="#d4a843" stroke="#8b6914" stroke-width="1.5" rx="3"/>
  <text x="157" y="80" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="white">14×14</text>
  <text x="157" y="90" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="white">×6</text>
  <text x="157" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#7a6655">Pool</text>
  <!-- C3 -->
  <rect x="195" y="55" width="40" height="52" fill="#f5d16a" stroke="#8b6914" stroke-width="1.5" rx="3"/>
  <text x="215" y="80" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="#3a2a0a">10×10</text>
  <text x="215" y="90" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="#3a2a0a">×16</text>
  <text x="215" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#7a6655">Conv</text>
  <!-- S4 -->
  <rect x="255" y="62" width="30" height="38" fill="#d4a843" stroke="#8b6914" stroke-width="1.5" rx="3"/>
  <text x="270" y="80" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="white">5×5</text>
  <text x="270" y="90" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="white">×16</text>
  <text x="270" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#7a6655">Pool</text>
  <!-- C5 -->
  <rect x="305" y="65" width="28" height="32" fill="#f5d16a" stroke="#8b6914" stroke-width="1.5" rx="3"/>
  <text x="319" y="85" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="#3a2a0a">120</text>
  <text x="319" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#7a6655">Conv</text>
  <!-- F6 -->
  <rect x="353" y="68" width="22" height="26" fill="#b8860b" stroke="#5c4510" stroke-width="1.5" rx="3"/>
  <text x="364" y="85" text-anchor="middle" font-family="EB Garamond" font-size="7.5" fill="white">84</text>
  <text x="364" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#7a6655">FC</text>
  <!-- Output -->
  <rect x="395" y="72" width="18" height="18" fill="#8b2500" stroke="#5c4510" stroke-width="1.5" rx="3"/>
  <text x="404" y="85" text-anchor="middle" font-family="EB Garamond" font-size="7" fill="white">10</text>
  <text x="404" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#7a6655">Out</text>
  <!-- Arrows -->
  <g stroke="#5c4510" stroke-width="1" opacity="0.4">
    <line x1="60" y1="82" x2="80" y2="82"/>
    <line x1="120" y1="82" x2="140" y2="82"/>
    <line x1="175" y1="82" x2="195" y2="82"/>
    <line x1="235" y1="82" x2="255" y2="82"/>
    <line x1="285" y1="82" x2="305" y2="82"/>
    <line x1="333" y1="82" x2="353" y2="82"/>
    <line x1="375" y1="82" x2="395" y2="82"/>
  </g>
  <!-- Stats -->
  <text x="280" y="155" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#5c4510">~60,000 parameters · 5×5 convolution kernels · Subsampling (average pooling)</text>
  <text x="280" y="170" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#5c4510">Deployed by USPS and banks for check reading — processing millions of checks daily</text>
</svg>
<div class="figure-caption">LeNet-5: convolution → pooling → convolution → pooling → fully connected layers. This architecture is the ancestor of all modern CNNs.</div>
</div>

<p>LeNet-5 introduced the pattern of alternating convolutional and pooling layers, with shared weights (reducing parameters dramatically) and learned feature hierarchies (edges → shapes → digits). It was deployed commercially by NCR and others for check reading, processing millions of checks daily. Despite this practical success, CNNs remained niche — SVMs and ensemble methods dominated academic benchmarks through the 2000s, partly because CNNs required more data and compute than was readily available.</p>

<h3>7.3 Recurrent Networks and LSTM (1997)</h3>

<p>Standard recurrent neural networks (RNNs) process sequences by maintaining a hidden state that is updated at each time step. However, they suffer from the <strong>vanishing gradient problem</strong>: during backpropagation through time, gradients shrink exponentially across many time steps, making it impossible to learn long-range dependencies.</p>

<p><span class="key-figure">Sepp Hochreiter</span> and <span class="key-figure">Jürgen Schmidhuber</span>'s <strong>Long Short-Term Memory</strong> (LSTM, 1997) solved this with a gated cell architecture: an <em>input gate</em> controls what new information enters the cell state, a <em>forget gate</em> controls what information is discarded, and an <em>output gate</em> controls what the cell exposes. The key innovation is the <strong>cell state</strong> — an information highway that runs through the entire sequence with only linear interactions, allowing gradients to flow unimpeded over hundreds of time steps.</p>

<p>LSTMs became the dominant architecture for sequence tasks — machine translation, speech recognition, handwriting generation — and remained so until transformers arrived in 2017.</p>

<h3>7.4 The Internet and Data</h3>

<p>The explosive growth of the World Wide Web (invented by Tim Berners-Lee, 1991; Mosaic browser, 1993) created vast quantities of digital data — text, images, user behavior logs. Search engines (AltaVista, Google) applied ML techniques like PageRank and spam classification at massive scale. Amazon's recommendation engine, Netflix's movie predictions, and Google's ad targeting became among the largest machine learning deployments. The data half of the AI equation was finally materializing.</p>

<h3>7.5 Moore's Law in Full Stride: Semiconductor Progress 1990&ndash;2010</h3>

<div class="tech-spec">
<h4>Moore's Law Progression: CPUs, 1990&ndash;2010</h4>
<table>
<tr><td>Intel 486 (1989)</td><td>1.2M transistors, 1 μm, 25&ndash;50 MHz</td></tr>
<tr><td>Pentium (1993)</td><td>3.1M transistors, 0.8 μm, 60&ndash;66 MHz</td></tr>
<tr><td>Pentium III (1999)</td><td>9.5M transistors, 250 nm, up to 1.4 GHz</td></tr>
<tr><td>Pentium 4 (2000)</td><td>42M transistors, 180 nm, up to 3.8 GHz</td></tr>
<tr><td>Core 2 Duo (2006)</td><td>291M transistors, 65 nm, multi-core era begins</td></tr>
<tr><td>Core i7 (2008)</td><td>731M transistors, 45 nm, 4 cores</td></tr>
</table>
</div>

<p>A critical transition occurred around <strong>2004&ndash;2006</strong>: <strong>Dennard scaling</strong> (the observation that power density stays constant as transistors shrink) broke down. Clock speeds hit a wall at ~3&ndash;4 GHz due to heat dissipation limits. The industry's response was <strong>multi-core processors</strong> — but most software (including ML algorithms) couldn't easily exploit parallelism. This "end of free lunch" for single-threaded performance would make GPUs — which had been parallel from the start — unexpectedly central to AI's future.</p>

<h3>7.6 The Emergence of GPUs and CUDA (2007)</h3>

<p>Graphics Processing Units evolved for rendering — computing millions of pixel values in parallel. <span class="key-figure">NVIDIA</span>'s release of <strong>CUDA</strong> (Compute Unified Device Architecture) in 2007 was a pivotal moment: for the first time, researchers could easily program GPUs for general-purpose computation. A GPU's thousands of simple cores, optimized for the matrix arithmetic at the heart of both graphics and neural networks, offered 10&ndash;50x speedups over CPUs for data-parallel workloads.</p>

<p>Early adopters in ML recognized the opportunity. In 2009, <span class="key-figure">Raina, Madhavan, and Ng</span> at Stanford published "Large-scale Deep Unsupervised Learning using Graphics Processors," showing 70x speedups for deep belief networks on GPUs. <span class="key-figure">Dan Ciresan</span> and colleagues used GPUs to train deep CNNs that won multiple pattern recognition competitions (2010&ndash;2012). The stage was set for the deep learning explosion.</p>

<h3>7.7 Deep Belief Networks: Hinton's 2006 Breakthrough</h3>

<p><span class="key-figure">Geoffrey Hinton</span> and <span class="key-figure">Ruslan Salakhutdinov</span>'s 2006 paper in <em>Science</em> — "Reducing the Dimensionality of Data with Neural Networks" — demonstrated that deep networks could be effectively trained through a two-phase approach:</p>

<ol>
<li><strong>Greedy layer-wise pre-training</strong>: Train each layer as a Restricted Boltzmann Machine (RBM), an undirected graphical model that learns to model the distribution of its inputs. Stack these pre-trained layers to form a deep belief network.</li>
<li><strong>Fine-tuning with backpropagation</strong>: Use the pre-trained weights as initialization and fine-tune the entire network end-to-end with standard backpropagation.</li>
</ol>

<p>The pre-training step provided good weight initialization, avoiding the vanishing gradient problem that had plagued deep networks. The resulting networks produced far better dimensionality reduction than standard methods like PCA. This paper reignited interest in deep learning after decades of dormancy and is widely considered the spark that started the deep learning revolution.</p>

<h3>7.8 ImageNet and the Data Revolution (2009)</h3>

<p><span class="key-figure">Fei-Fei Li</span>, then at Princeton (later Stanford), led the creation of <strong>ImageNet</strong> — a dataset of over 14 million images, each hand-labeled with one of 20,000+ categories from the WordNet hierarchy. Li's insight was that the bottleneck for computer vision was not better algorithms but better data. Using Amazon Mechanical Turk for annotation, her team built the largest labeled image dataset in history.</p>

<p>The <strong>ImageNet Large Scale Visual Recognition Challenge</strong> (ILSVRC), launched in 2010, standardized evaluation across 1,000 categories with 1.2 million training images. ILSVRC became the benchmark that would crown deep learning as the dominant paradigm in 2012.</p>

</section>
`},

// ======================== CHAPTER 8 ========================
{id:'ch8', html:`
<section class="chapter" id="ch8">
<div class="chapter-header">
  <div class="chapter-era">Revolution &middot; 2012&ndash;2017</div>
  <h2>Chapter 8: The Deep Learning Revolution</h2>
</div>

<h3>8.1 AlexNet: The Shot Heard Round the World (2012)</h3>

<p>In September 2012, <span class="key-figure">Alex Krizhevsky</span>, <span class="key-figure">Ilya Sutskever</span>, and <span class="key-figure">Geoffrey Hinton</span> entered the ImageNet challenge with a deep convolutional neural network called <strong>AlexNet</strong>. The result was seismic: AlexNet achieved a <strong>top-5 error rate of 15.3%</strong>, compared to 26.2% for the second-place entry (which used hand-engineered features). This wasn't an incremental improvement — it was nearly a halving of the error rate, the largest single improvement in the history of the competition.</p>

<div class="tech-spec">
<h4>AlexNet: Technical Specifications</h4>
<table>
<tr><td>Parameters</td><td>~60 million (across 8 layers)</td></tr>
<tr><td>Architecture</td><td>5 conv layers + 3 fully-connected layers</td></tr>
<tr><td>Activation Function</td><td>ReLU (not sigmoid/tanh) — 6x faster training</td></tr>
<tr><td>Regularization</td><td>Dropout (p=0.5) in FC layers — first major use</td></tr>
<tr><td>Normalization</td><td>Local Response Normalization (across channels)</td></tr>
<tr><td>Data Augmentation</td><td>Random crops, horizontal flips, PCA color jitter</td></tr>
<tr><td>Training Hardware</td><td>2× NVIDIA GTX 580 GPUs (3 GB VRAM each)</td></tr>
<tr><td>Training Time</td><td>5&ndash;6 days on 1.2M images</td></tr>
<tr><td>Training Data</td><td>ImageNet ILSVRC-2010 (1.2M images, 1000 classes)</td></tr>
<tr><td>Top-5 Error</td><td>15.3% (vs. 26.2% second place)</td></tr>
</table>
</div>

<p>AlexNet's innovations were individually known but had never been combined at this scale:</p>

<ul>
<li><strong>ReLU activations</strong>: f(x) = max(0, x) instead of sigmoid. ReLU doesn't saturate for positive inputs, dramatically reducing the vanishing gradient problem and training 6x faster than tanh.</li>
<li><strong>Dropout</strong>: During training, randomly set 50% of neurons to zero. This prevents co-adaptation of feature detectors and acts as an ensemble of exponentially many sub-networks. At test time, multiply all weights by 0.5.</li>
<li><strong>GPU training</strong>: The model was split across two GTX 580s (model parallelism), with cross-GPU communication at specific layers. This was among the first demonstrations that GPUs could train large neural networks.</li>
<li><strong>Data augmentation</strong>: Generate additional training examples through image transformations, effectively increasing dataset size and reducing overfitting.</li>
</ul>

<p>The impact was immediate and total. Within a year, almost every competitive ILSVRC entry used deep CNNs. Computer vision researchers abandoned decades of hand-crafted feature engineering (SIFT, HOG, bag-of-words) in favor of end-to-end learning. The deep learning revolution had begun.</p>

<h3>8.2 The CNN Architecture Race (2013&ndash;2015)</h3>

<h4>ZFNet (2013)</h4>
<p><span class="key-figure">Matthew Zeiler</span> and <span class="key-figure">Rob Fergus</span> won ILSVRC 2013 with ZFNet, which improved on AlexNet primarily through better hyperparameter tuning and smaller first-layer filters (7×7 vs 11×11). More importantly, their paper introduced <strong>deconvolutional visualization</strong> — techniques for understanding what each layer of a CNN learns, showing that lower layers learn edges and textures while higher layers learn object parts and whole objects.</p>

<h4>VGGNet (2014)</h4>
<p>The VGG group at Oxford (<span class="key-figure">Karen Simonyan</span> and <span class="key-figure">Andrew Zisserman</span>) demonstrated that network depth is crucial. VGG-16 and VGG-19 used uniform architectures with only 3×3 convolutional filters, stacked deep (16&ndash;19 layers). The principle: two 3×3 conv layers have the same receptive field as one 5×5 layer but with fewer parameters and more nonlinearity. VGGNet achieved 7.3% top-5 error and its pretrained features became widely used for transfer learning.</p>

<h4>GoogLeNet / Inception (2014)</h4>
<p>Google's <span class="key-figure">Christian Szegedy</span> and team introduced the <strong>Inception module</strong> — performing 1×1, 3×3, and 5×5 convolutions in parallel at each layer, then concatenating results. This "network within a network" approach captured features at multiple scales simultaneously. GoogLeNet had 22 layers but only ~6.8M parameters (12× fewer than AlexNet) through aggressive use of 1×1 convolutions for dimensionality reduction. Top-5 error: 6.67%.</p>

<h4>ResNet (2015): Surpassing Human Performance</h4>
<p><span class="key-figure">Kaiming He</span>, <span class="key-figure">Xiangyu Zhang</span>, <span class="key-figure">Shaoqing Ren</span>, and <span class="key-figure">Jian Sun</span> at Microsoft Research introduced <strong>Residual Networks</strong> (ResNets). The key insight was devastatingly simple: instead of learning a mapping H(x), learn the residual F(x) = H(x) − x, with skip connections that add the input directly to the output:</p>

<div class="concept-card">
<div class="card-label">Key Innovation</div>
<h4>Residual / Skip Connections</h4>
<p><strong>y = F(x) + x</strong></p>
<p>The skip connection provides an identity shortcut — if the optimal mapping is close to identity, the network only needs to learn the small residual F(x) ≈ 0. More crucially, skip connections allow gradients to flow directly through the network during backpropagation, solving the degradation problem that prevented training of very deep networks. With residual connections, He et al. trained networks with 152 layers (and later 1,000+ layers).</p>
</div>

<p>ResNet-152 won ILSVRC 2015 with a <strong>3.57% top-5 error rate</strong> — surpassing the estimated human performance of ~5.1% (measured by Andrej Karpathy on the same task). The age of superhuman visual recognition had arrived. ResNet's skip connections became arguably the most important architectural idea in deep learning, appearing in virtually every subsequent architecture.</p>

<div class="figure">
<svg viewBox="0 0 520 180" width="520" height="180">
  <rect x="0" y="0" width="520" height="180" fill="#faf6eb" rx="8"/>
  <text x="260" y="22" text-anchor="middle" font-family="Playfair Display" font-size="12" font-weight="700" fill="#3a2a0a">ILSVRC Top-5 Error Rate: The March of Deep Learning</text>
  <!-- Axes -->
  <line x1="70" y1="140" x2="490" y2="140" stroke="#5c4510" stroke-width="1.5"/>
  <line x1="70" y1="140" x2="70" y2="35" stroke="#5c4510" stroke-width="1.5"/>
  <!-- Y labels -->
  <text x="62" y="140" text-anchor="end" font-family="EB Garamond" font-size="9" fill="#7a6655">0%</text>
  <text x="62" y="105" text-anchor="end" font-family="EB Garamond" font-size="9" fill="#7a6655">10%</text>
  <text x="62" y="70" text-anchor="end" font-family="EB Garamond" font-size="9" fill="#7a6655">20%</text>
  <text x="62" y="42" text-anchor="end" font-family="EB Garamond" font-size="9" fill="#7a6655">28%</text>
  <!-- Grid -->
  <line x1="70" y1="105" x2="490" y2="105" stroke="#d4a843" stroke-width="0.5" stroke-dasharray="3,3"/>
  <line x1="70" y1="70" x2="490" y2="70" stroke="#d4a843" stroke-width="0.5" stroke-dasharray="3,3"/>
  <!-- Human line -->
  <line x1="70" y1="122" x2="490" y2="122" stroke="#27ae60" stroke-width="1.5" stroke-dasharray="6,3"/>
  <text x="495" y="125" font-family="EB Garamond" font-size="8" fill="#27ae60">Human ~5.1%</text>
  <!-- Bars -->
  <rect x="100" y="44" width="40" height="96" fill="#d4a843" rx="3"/>
  <text x="120" y="39" text-anchor="middle" font-family="EB Garamond" font-size="8" font-weight="600" fill="#3a2a0a">28.2%</text>
  <text x="120" y="157" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#5c4510">2010</text>

  <rect x="160" y="48" width="40" height="92" fill="#d4a843" rx="3"/>
  <text x="180" y="43" text-anchor="middle" font-family="EB Garamond" font-size="8" font-weight="600" fill="#3a2a0a">25.8%</text>
  <text x="180" y="157" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#5c4510">2011</text>

  <rect x="220" y="87" width="40" height="53" fill="#8b2500" rx="3"/>
  <text x="240" y="82" text-anchor="middle" font-family="EB Garamond" font-size="8" font-weight="700" fill="#8b2500">15.3%</text>
  <text x="240" y="157" text-anchor="middle" font-family="EB Garamond" font-size="8" font-weight="600" fill="#8b2500">2012</text>
  <text x="240" y="167" text-anchor="middle" font-family="EB Garamond" font-size="7" fill="#8b2500">AlexNet</text>

  <rect x="280" y="99" width="40" height="41" fill="#b8860b" rx="3"/>
  <text x="300" y="95" text-anchor="middle" font-family="EB Garamond" font-size="8" font-weight="600" fill="#3a2a0a">11.7%</text>
  <text x="300" y="157" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#5c4510">2013</text>

  <rect x="340" y="117" width="40" height="23" fill="#b8860b" rx="3"/>
  <text x="360" y="113" text-anchor="middle" font-family="EB Garamond" font-size="8" font-weight="600" fill="#3a2a0a">6.7%</text>
  <text x="360" y="157" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#5c4510">2014</text>

  <rect x="400" y="127" width="40" height="13" fill="#8b2500" rx="3"/>
  <text x="420" y="125" text-anchor="middle" font-family="EB Garamond" font-size="8" font-weight="700" fill="#8b2500">3.57%</text>
  <text x="420" y="157" text-anchor="middle" font-family="EB Garamond" font-size="8" font-weight="600" fill="#8b2500">2015</text>
  <text x="420" y="167" text-anchor="middle" font-family="EB Garamond" font-size="7" fill="#8b2500">ResNet</text>

  <rect x="460" y="130" width="25" height="10" fill="#b8860b" rx="3"/>
  <text x="472" y="128" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#3a2a0a">2.3%</text>
  <text x="472" y="157" text-anchor="middle" font-family="EB Garamond" font-size="8" fill="#5c4510">2017</text>
</svg>
<div class="figure-caption">ImageNet top-5 error rate plummeted after AlexNet (2012), surpassing human-level performance with ResNet (2015).</div>
</div>

<h3>8.3 Word2Vec and the NLP Revolution (2013)</h3>

<p><span class="key-figure">Tomas Mikolov</span> and colleagues at Google published Word2Vec (2013), which learned dense vector representations (embeddings) of words from large text corpora using simple neural networks. Two architectures were proposed: <strong>Skip-gram</strong> (predict context words from a target word) and <strong>CBOW</strong> (Continuous Bag of Words — predict target from context).</p>

<p>The stunning discovery was that word embeddings captured semantic relationships as vector arithmetic: <em>king</em> − <em>man</em> + <em>woman</em> ≈ <em>queen</em>; <em>Paris</em> − <em>France</em> + <em>Italy</em> ≈ <em>Rome</em>. This showed that neural networks could discover latent semantic structure without explicit supervision. Word2Vec replaced sparse one-hot encodings and became the foundation for transfer learning in NLP — pre-train embeddings on large unlabeled corpora, then use them for downstream tasks with limited labeled data.</p>

<h3>8.4 Sequence-to-Sequence and Attention (2014)</h3>

<p><span class="key-figure">Ilya Sutskever</span>, <span class="key-figure">Oriol Vinyals</span>, and <span class="key-figure">Quoc Le</span> (Google, 2014) introduced the <strong>sequence-to-sequence</strong> (seq2seq) model for machine translation: an encoder LSTM reads the input sentence into a fixed-length vector, and a decoder LSTM generates the output sentence from that vector. This simple framework produced surprisingly good translations and was the first neural machine translation system competitive with statistical methods.</p>

<p>The bottleneck was the fixed-length encoding — compressing an entire sentence into one vector. <span class="key-figure">Dzmitry Bahdanau</span>, <span class="key-figure">Kyunghyun Cho</span>, and <span class="key-figure">Yoshua Bengio</span> (2014) solved this with the <strong>attention mechanism</strong>: at each decoding step, the decoder computes a weighted sum over all encoder hidden states, dynamically focusing on the relevant parts of the input. This was the most important precursor to the Transformer architecture.</p>

<h3>8.5 Generative Adversarial Networks (2014)</h3>

<p><span class="key-figure">Ian Goodfellow</span> and colleagues introduced GANs in a landmark 2014 paper. The framework pits two networks against each other in a minimax game:</p>

<ul>
<li><strong>Generator G</strong>: Takes random noise z and produces a fake sample G(z).</li>
<li><strong>Discriminator D</strong>: Takes a sample and outputs the probability that it is real (from the training data) vs. fake (from the generator).</li>
</ul>

<p>They play the game: min<sub>G</sub> max<sub>D</sub> [E[log D(x)] + E[log(1 − D(G(z)))]]. At equilibrium (in theory), G produces samples indistinguishable from real data and D outputs 0.5 for everything. GANs produced remarkably realistic images and spawned a vast literature: DCGAN (convolutional GANs), Wasserstein GAN (improved training stability), StyleGAN (Karras et al., NVIDIA, 2018 — photorealistic face generation), and many more.</p>

<h3>8.6 Batch Normalization (2015)</h3>

<p><span class="key-figure">Sergey Ioffe</span> and <span class="key-figure">Christian Szegedy</span> introduced batch normalization (BatchNorm), which normalizes each layer's inputs to have zero mean and unit variance within each mini-batch. This reduces <strong>internal covariate shift</strong> (the change in layer input distributions during training), allows much higher learning rates, and provides a regularization effect. BatchNorm became a near-universal component of deep networks and dramatically accelerated training.</p>

<h3>8.7 AlphaGo: AI Masters Go (2016)</h3>

<p>In March 2016, <span class="key-figure">DeepMind</span>'s AlphaGo defeated <span class="key-figure">Lee Sedol</span>, one of the greatest Go players in history, 4 games to 1. Go has a branching factor of ~250 (vs. ~35 for chess) and roughly 10<sup>170</sup> possible board positions, making brute-force search impossible. AlphaGo combined:</p>

<ul>
<li><strong>Policy network</strong>: A deep CNN trained on millions of human games to predict expert moves, then improved through self-play reinforcement learning (REINFORCE algorithm).</li>
<li><strong>Value network</strong>: A deep CNN trained to predict the winner from any board position.</li>
<li><strong>Monte Carlo Tree Search (MCTS)</strong>: Uses the policy network to guide exploration and the value network to evaluate positions, combining tree search with neural network evaluation.</li>
</ul>

<p>Move 37 of Game 2 — where AlphaGo played a move that no human would consider, on the 5th line — became iconic. Lee Sedol called it "creative" and "beautiful." AlphaGo's successors went further: <strong>AlphaGo Zero</strong> (2017) learned purely from self-play with no human data, surpassing the original AlphaGo in 3 days of training. <strong>AlphaZero</strong> (2018) generalized to chess and shogi, achieving superhuman play in each game within hours.</p>

<h3>8.8 GPU Hardware: NVIDIA's AI Platform (2012&ndash;2017)</h3>

<div class="tech-spec">
<h4>NVIDIA GPU Evolution for AI</h4>
<table>
<tr><td>GTX 580 (2010)</td><td>Fermi, 512 CUDA cores, 3 GB, AlexNet's GPU</td></tr>
<tr><td>GTX 680 (2012)</td><td>Kepler, 1536 CUDA cores, 28nm TSMC</td></tr>
<tr><td>Tesla K40 (2013)</td><td>Kepler, 2880 cores, 12 GB, first major data center GPU</td></tr>
<tr><td>Tesla K80 (2014)</td><td>Dual Kepler, 24 GB, powering early DL clusters</td></tr>
<tr><td>Tesla P100 (2016)</td><td>Pascal, 3584 cores, 16nm FinFET, HBM2, NVLink</td></tr>
<tr><td>Tesla V100 (2017)</td><td>Volta, 5120 cores + 640 Tensor Cores, 12nm</td></tr>
</table>
</div>

<p>The V100's <strong>Tensor Cores</strong> were purpose-built for deep learning: each performs a 4×4 matrix multiply-accumulate in one cycle, using mixed precision (FP16 inputs, FP32 accumulation). This delivered 125 teraflops of tensor performance — a 12× improvement over the P100 for DL workloads. NVIDIA's software ecosystem (cuDNN, TensorRT, NCCL for multi-GPU communication) was equally important, creating a deep moat around their AI hardware platform.</p>

<p>Meanwhile, <strong>Google</strong> developed the <strong>Tensor Processing Unit</strong> (TPU), a custom ASIC announced in 2016. The TPU was designed specifically for matrix multiplications in neural network inference, delivering 92 TOPS (tera operations per second) at only 40 watts. TPU v2 (2017) added training capability and was organized in "pods" of up to 64 chips, connected via a 2D torus network.</p>

</section>
`},

// ======================== CHAPTER 9 ========================
{id:'ch9', html:`
<section class="chapter" id="ch9">
<div class="chapter-header">
  <div class="chapter-era">A New Architecture &middot; 2017&ndash;2020</div>
  <h2>Chapter 9: Transformers & the Reinvention of NLP</h2>
</div>

<h3>9.1 "Attention Is All You Need" (2017)</h3>

<p>In June 2017, <span class="key-figure">Ashish Vaswani</span>, <span class="key-figure">Noam Shazeer</span>, <span class="key-figure">Niki Parmar</span>, <span class="key-figure">Jakob Uszkoreit</span>, <span class="key-figure">Llion Jones</span>, <span class="key-figure">Aidan Gomez</span>, <span class="key-figure">Łukasz Kaiser</span>, and <span class="key-figure">Illia Polosukhin</span> at Google published "Attention Is All You Need," introducing the <strong>Transformer</strong> architecture. This paper may be the most consequential publication in AI since the backpropagation paper of 1986.</p>

<p>The Transformer dispensed with recurrence and convolution entirely, relying solely on <strong>self-attention</strong> to model dependencies regardless of distance in the sequence. The core mechanism:</p>

<div class="concept-card">
<div class="card-label">Core Mechanism</div>
<h4>Scaled Dot-Product Attention</h4>
<p>Attention(Q, K, V) = softmax(QK<sup>T</sup> / √d<sub>k</sub>) V</p>
<p>Each input token is projected into three vectors: Query (Q), Key (K), and Value (V). The attention score between two positions is the dot product of their Q and K vectors, scaled by √d<sub>k</sub> to prevent softmax saturation, then normalized with softmax. The output is a weighted sum of V vectors. This allows each token to "attend to" every other token with learned, data-dependent weights — capturing both local and long-range dependencies.</p>
</div>

<p><strong>Multi-head attention</strong> runs h parallel attention computations with different learned projections, then concatenates and projects the results. This allows the model to attend to different types of relationships (syntactic, semantic, positional) simultaneously. The original Transformer used h=8 heads with d<sub>k</sub>=64 dimensions each.</p>

<p>The full Transformer architecture consists of:</p>
<ul>
<li><strong>Encoder</strong>: Stack of N=6 identical layers, each with multi-head self-attention + position-wise feed-forward network, with residual connections and layer normalization.</li>
<li><strong>Decoder</strong>: Stack of N=6 layers with masked self-attention (preventing attending to future positions), encoder-decoder cross-attention, and feed-forward layers.</li>
<li><strong>Positional encodings</strong>: Since there's no recurrence, position information is injected via sinusoidal functions of different frequencies: PE(pos, 2i) = sin(pos/10000^(2i/d)).</li>
</ul>

<div class="figure">
<svg viewBox="0 0 500 340" width="500" height="340">
  <rect x="0" y="0" width="500" height="340" fill="#faf6eb" rx="8"/>
  <text x="250" y="22" text-anchor="middle" font-family="Playfair Display" font-size="12" font-weight="700" fill="#3a2a0a">Transformer Architecture (Simplified)</text>

  <!-- Encoder side -->
  <text x="145" y="45" text-anchor="middle" font-family="Playfair Display" font-size="11" font-weight="700" fill="#8b6914">ENCODER</text>
  <rect x="60" y="55" width="170" height="230" fill="none" stroke="#d4a843" stroke-width="1.5" stroke-dasharray="5,3" rx="8"/>

  <!-- Encoder blocks -->
  <rect x="75" y="65" width="140" height="35" fill="#fcefc7" stroke="#b8860b" stroke-width="1.5" rx="5"/>
  <text x="145" y="87" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#3a2a0a">Multi-Head Self-Attention</text>

  <rect x="75" y="110" width="140" height="25" fill="#f5d16a" stroke="#8b6914" stroke-width="1.5" rx="5"/>
  <text x="145" y="127" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#3a2a0a">Add & Layer Norm</text>

  <rect x="75" y="145" width="140" height="35" fill="#fcefc7" stroke="#b8860b" stroke-width="1.5" rx="5"/>
  <text x="145" y="167" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#3a2a0a">Feed-Forward Network</text>

  <rect x="75" y="190" width="140" height="25" fill="#f5d16a" stroke="#8b6914" stroke-width="1.5" rx="5"/>
  <text x="145" y="207" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#3a2a0a">Add & Layer Norm</text>

  <text x="145" y="235" text-anchor="middle" font-family="EB Garamond" font-size="9" fill="#7a6655">×N (N=6)</text>

  <rect x="85" y="250" width="120" height="25" fill="#d4a843" stroke="#8b6914" stroke-width="1.5" rx="5"/>
  <text x="145" y="267" text-anchor="middle" font-family="EB Garamond" font-size="9.5" fill="white">Positional Encoding</text>

  <!-- Decoder side -->
  <text x="365" y="45" text-anchor="middle" font-family="Playfair Display" font-size="11" font-weight="700" fill="#8b6914">DECODER</text>
  <rect x="275" y="55" width="180" height="230" fill="none" stroke="#d4a843" stroke-width="1.5" stroke-dasharray="5,3" rx="8"/>

  <rect x="290" y="65" width="150" height="30" fill="#fcefc7" stroke="#b8860b" stroke-width="1.5" rx="5"/>
  <text x="365" y="84" text-anchor="middle" font-family="EB Garamond" font-size="9.5" fill="#3a2a0a">Masked Self-Attention</text>

  <rect x="290" y="103" width="150" height="22" fill="#f5d16a" stroke="#8b6914" stroke-width="1.5" rx="5"/>
  <text x="365" y="118" text-anchor="middle" font-family="EB Garamond" font-size="9" fill="#3a2a0a">Add & Norm</text>

  <rect x="290" y="133" width="150" height="30" fill="#fcefc7" stroke="#b8860b" stroke-width="1.5" rx="5"/>
  <text x="365" y="152" text-anchor="middle" font-family="EB Garamond" font-size="9.5" fill="#3a2a0a">Cross-Attention (Enc→Dec)</text>

  <rect x="290" y="171" width="150" height="22" fill="#f5d16a" stroke="#8b6914" stroke-width="1.5" rx="5"/>
  <text x="365" y="186" text-anchor="middle" font-family="EB Garamond" font-size="9" fill="#3a2a0a">Add & Norm</text>

  <rect x="290" y="201" width="150" height="30" fill="#fcefc7" stroke="#b8860b" stroke-width="1.5" rx="5"/>
  <text x="365" y="220" text-anchor="middle" font-family="EB Garamond" font-size="9.5" fill="#3a2a0a">Feed-Forward Network</text>

  <text x="365" y="255" text-anchor="middle" font-family="EB Garamond" font-size="9" fill="#7a6655">×N (N=6)</text>

  <!-- Cross arrow -->
  <line x1="215" y1="148" x2="288" y2="148" stroke="#8b2500" stroke-width="1.5" marker-end="url(#redarr)"/>

  <!-- Bottom labels -->
  <text x="145" y="310" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#5c4510">Input Embeddings</text>
  <text x="365" y="310" text-anchor="middle" font-family="EB Garamond" font-size="10" fill="#5c4510">Output Embeddings</text>
  <text x="250" y="330" text-anchor="middle" font-family="EB Garamond" font-size="9" fill="#7a6655" font-style="italic">Key innovation: O(1) sequential operations — all positions processed in parallel</text>
</svg>
<div class="figure-caption">The Transformer encoder-decoder architecture. Self-attention replaces recurrence, enabling massive parallelism.</div>
</div>

<p>The Transformer's critical advantage: unlike RNNs, which process tokens sequentially (O(n) serial operations), self-attention connects every position to every other position in O(1) serial operations — all attention computations are parallel. This made Transformers dramatically faster to train on modern GPU/TPU hardware and enabled scaling to much larger models.</p>

<h3>9.2 BERT: Pre-Train Then Fine-Tune (2018)</h3>

<p><span class="key-figure">Jacob Devlin</span> and colleagues at Google introduced <strong>BERT</strong> (Bidirectional Encoder Representations from Transformers) in October 2018, establishing the paradigm that would dominate NLP. BERT uses only the Transformer encoder, pre-trained on two tasks:</p>

<ul>
<li><strong>Masked Language Modeling (MLM)</strong>: Randomly mask 15% of input tokens and predict them from bidirectional context. Unlike left-to-right language models, BERT attends to both left and right context simultaneously.</li>
<li><strong>Next Sentence Prediction (NSP)</strong>: Given two sentences, predict whether the second follows the first in the original text.</li>
</ul>

<p>BERT-Base had 110M parameters (12 layers, 768 hidden dimensions, 12 attention heads). BERT-Large had 340M parameters (24 layers, 1024 hidden, 16 heads). Both were pre-trained on BookCorpus + English Wikipedia (~3.3 billion words). After pre-training, BERT could be <strong>fine-tuned</strong> on specific tasks (question answering, sentiment analysis, named entity recognition) by adding a simple output layer — achieving state-of-the-art results on 11 NLP benchmarks simultaneously.</p>

<p>BERT's impact was transformative. It showed that massive unsupervised pre-training, followed by lightweight supervised fine-tuning, was dramatically more effective than training from scratch. This <strong>"pre-train, then fine-tune"</strong> paradigm became the dominant approach in NLP and later spread to vision, speech, and multimodal AI.</p>

<h3>9.3 GPT: The Generative Path (2018&ndash;2020)</h3>

<p>While BERT used the Transformer encoder, <span class="key-figure">OpenAI</span> pursued the decoder-only approach with the <strong>GPT</strong> (Generative Pre-trained Transformer) series:</p>

<h4>GPT-1 (June 2018)</h4>
<p>117M parameters, 12 layers. Trained as a left-to-right language model on BookCorpus (~7,000 unpublished books). Demonstrated that generative pre-training followed by discriminative fine-tuning yielded strong results across diverse NLP tasks.</p>

<h4>GPT-2 (February 2019)</h4>
<p>1.5B parameters, 48 layers, trained on WebText (40 GB of text from Reddit outbound links with 3+ karma). GPT-2 demonstrated remarkable <strong>zero-shot</strong> capabilities: it could perform tasks it was never explicitly trained for, simply by conditioning on appropriate prompts. OpenAI initially withheld the full model over concerns about misuse for generating disinformation — sparking the first major public debate about responsible AI release.</p>

<h4>GPT-3 (May 2020)</h4>
<p>175B parameters, 96 layers, 96 attention heads, trained on 300 billion tokens from Common Crawl, WebText2, Books, and Wikipedia. GPT-3 demonstrated <strong>few-shot and in-context learning</strong>: given just a few examples in the prompt (no gradient updates), it could perform translation, arithmetic, code generation, and creative writing. This suggested that sufficiently large language models develop emergent abilities that smaller models lack.</p>

<div class="tech-spec">
<h4>GPT Model Scaling</h4>
<table>
<tr><td>GPT-1 (2018)</td><td>117M params, 12 layers, 768 dim, BooksCorpus</td></tr>
<tr><td>GPT-2 (2019)</td><td>1.5B params, 48 layers, 1600 dim, WebText 40 GB</td></tr>
<tr><td>GPT-3 (2020)</td><td>175B params, 96 layers, 12288 dim, 300B tokens</td></tr>
<tr><td>Training compute (GPT-3)</td><td>~3,640 petaflop-days (~$4.6M estimated)</td></tr>
</table>
</div>

<h3>9.4 ELMo, XLNet, T5, and Other Landmarks</h3>

<p><strong>ELMo</strong> (Peters et al., 2018) introduced <em>contextualized</em> word embeddings using bidirectional LSTMs — the same word gets different vectors depending on context (e.g., "bank" in "river bank" vs. "bank account"). This preceded BERT and showed the power of contextualization.</p>

<p><strong>XLNet</strong> (Yang et al., 2019) combined autoregressive modeling with bidirectional context through permutation language modeling, outperforming BERT on several benchmarks. <strong>T5</strong> (Raffel et al., Google, 2020) framed every NLP task as text-to-text — "translate English to German: ..." or "summarize: ..." — and systematically studied scaling laws across architectures, training objectives, and data sizes. The T5-11B model with 11 billion parameters set new records across multiple benchmarks.</p>

<h3>9.5 Scaling Laws: The Bitter Lesson Quantified</h3>

<p><span class="key-figure">Jared Kaplan</span> et al. at OpenAI (2020) discovered that language model performance follows <strong>power laws</strong> in three variables: model size (N), dataset size (D), and compute budget (C). Loss decreases smoothly and predictably as any of these increase, with no sign of plateauing. Specifically:</p>

<ul>
<li>L(N) ∝ N<sup>−0.076</sup> (loss scales as a power law in parameter count)</li>
<li>L(D) ∝ D<sup>−0.095</sup> (loss scales as a power law in data size)</li>
<li>L(C) ∝ C<sup>−0.050</sup> (loss scales as a power law in compute)</li>
</ul>

<p>This meant AI progress was, to a remarkable degree, <em>predictable</em> — just add more compute, data, and parameters. It formalized what <span class="key-figure">Rich Sutton</span> called "The Bitter Lesson" (2019): methods that leverage computation scale better than methods that leverage human knowledge. The implications were profound: the path to better AI was straightforward (if expensive) — scale up.</p>

</section>
`},

// ======================== CHAPTER 10 ========================
{id:'ch10', html:`
<section class="chapter" id="ch10">
<div class="chapter-header">
  <div class="chapter-era">The Present &middot; 2020&ndash;2025</div>
  <h2>Chapter 10: The Age of Large Models</h2>
</div>

<h3>10.1 RLHF and the Alignment Revolution</h3>

<p>Raw language models are powerful but uncontrolled — they generate plausible text regardless of truthfulness, helpfulness, or safety. <strong>Reinforcement Learning from Human Feedback</strong> (RLHF), developed by <span class="key-figure">Christiano et al.</span> (2017) and refined by <span class="key-figure">Ouyang et al.</span> (InstructGPT, 2022), provided the solution:</p>

<ol>
<li><strong>Supervised Fine-Tuning (SFT)</strong>: Fine-tune the base model on demonstrations of desired behavior written by human labelers.</li>
<li><strong>Reward Model Training</strong>: Collect human comparisons (which of two model outputs is better?) and train a reward model to predict human preferences.</li>
<li><strong>PPO Optimization</strong>: Fine-tune the language model to maximize the reward model's score using Proximal Policy Optimization, with a KL-divergence penalty to prevent straying too far from the base model.</li>
</ol>

<p>RLHF transformed language models from erratic text generators into aligned assistants that follow instructions, refuse harmful requests, and admit uncertainty. This was the crucial missing piece that enabled consumer AI products.</p>

<h3>10.2 ChatGPT and the AI Inflection Point (November 2022)</h3>

<p>On November 30, 2022, OpenAI released <strong>ChatGPT</strong> — GPT-3.5 fine-tuned with RLHF for multi-turn conversation. The public reaction was explosive: ChatGPT reached <strong>100 million monthly active users in just two months</strong>, making it the fastest-growing consumer application in history (faster than TikTok, Instagram, or any prior technology).</p>

<p>ChatGPT could write essays, explain code, draft emails, summarize documents, help with homework, generate creative writing, and engage in extended conversations — all with a fluency that stunned even AI researchers. It democratized access to AI capabilities that had previously been available only to researchers with API access. The release triggered:</p>

<ul>
<li>An AI investment boom: Microsoft invested $10 billion in OpenAI; Google declared a "code red" and rushed Bard (later Gemini) to market; Anthropic raised billions for Claude; venture capital flooded into AI startups.</li>
<li>Corporate adoption: enterprises rushed to integrate LLMs into products, customer service, code generation, and knowledge management.</li>
<li>Public debate: concerns about job displacement, academic integrity, misinformation, and existential risk entered mainstream discourse.</li>
<li>Regulatory response: the EU AI Act, US executive orders on AI safety, and international summits (Bletchley Park, Seoul).</li>
</ul>

<h3>10.3 GPT-4 and Multimodal Models (2023)</h3>

<p>OpenAI released <strong>GPT-4</strong> in March 2023 — a multimodal model accepting both text and image inputs. While OpenAI disclosed minimal architectural details, GPT-4 demonstrated dramatic capability improvements: it scored in the 90th percentile on the bar exam (vs. 10th for GPT-3.5), passed the AP Biology exam with a 5, and showed strong performance on coding competitions. The model exhibited more nuanced reasoning, better factual accuracy, and stronger adherence to complex instructions.</p>

<p>Google released <strong>Gemini</strong> (December 2023) as a natively multimodal model family (Ultra, Pro, Nano) designed for text, image, audio, and video understanding. Anthropic's <strong>Claude</strong> models emphasized safety and long-context processing (up to 200K tokens). The competition intensified AI progress across all major labs.</p>

<h3>10.4 The Open-Source Revolution</h3>

<p>Meta's release of <strong>LLaMA</strong> (Large Language Model Meta AI) in February 2023 catalyzed an open-source AI revolution. LLaMA demonstrated that smaller, well-trained models could match or approach the performance of much larger ones. LLaMA-65B approached GPT-3.5 performance despite being far smaller.</p>

<p><strong>LLaMA 2</strong> (July 2023) was officially released as open-source with a permissive license, spurring an explosion of community innovation. <strong>Mistral 7B</strong> (September 2023) showed that a 7-billion parameter model with careful training could outperform LLaMA-2 13B. <strong>Mixtral 8x7B</strong> (December 2023) introduced efficient Mixture-of-Experts to the open-source world, with 8 expert networks and top-2 routing — using only ~13B active parameters per token from a total of 46.7B.</p>

<p>Community innovations accelerated progress: <strong>LoRA</strong> (Low-Rank Adaptation) and <strong>QLoRA</strong> enabled fine-tuning large models on consumer GPUs by updating only small adapter matrices. <strong>GGML/GGUF</strong> quantization formats and <strong>llama.cpp</strong> enabled running LLMs on laptops and phones. <strong>vLLM</strong> and other inference frameworks optimized throughput through techniques like PagedAttention. The open-source ecosystem demonstrated that the largest models were not necessarily the most useful — smaller, specialized, efficiently served models often provided better cost-performance tradeoffs.</p>

<h3>10.5 Diffusion Models and Generative AI</h3>

<p><strong>Diffusion models</strong> became the dominant approach for image generation. The core idea (Sohl-Dickstein et al. 2015, refined by Ho et al. DDPM 2020):</p>

<ul>
<li><strong>Forward process</strong>: Gradually add Gaussian noise to a data sample over T steps until it becomes pure noise: q(x<sub>t</sub>|x<sub>t-1</sub>) = N(x<sub>t</sub>; √(1-β<sub>t</sub>)x<sub>t-1</sub>, β<sub>t</sub>I)</li>
<li><strong>Reverse process</strong>: Train a neural network to predict the noise at each step, then iteratively denoise from pure noise to generate new samples.</li>
</ul>

<p><strong>Latent Diffusion</strong> (Rombach et al., 2022) made this practical by operating in a compressed latent space (via a VAE encoder/decoder), dramatically reducing computational cost. This powered <strong>Stable Diffusion</strong> (Stability AI, August 2022) — the first high-quality open-source image generation model. OpenAI's <strong>DALL-E 2</strong> (April 2022) and <strong>DALL-E 3</strong> (2023), Midjourney, and Adobe Firefly brought text-to-image generation to mainstream users.</p>

<p>Generative video followed: <strong>Runway Gen-2</strong>, <strong>Pika</strong>, and OpenAI's <strong>Sora</strong> (2024) demonstrated text-to-video generation of increasing quality and coherence, applying diffusion model principles to temporal sequences.</p>

<h3>10.6 AlphaFold: AI's Scientific Breakthrough</h3>

<p>DeepMind's <strong>AlphaFold 2</strong> (2020) solved the protein folding problem — predicting a protein's 3D structure from its amino acid sequence with near-experimental accuracy. At the Critical Assessment of Structure Prediction (CASP14) competition, AlphaFold achieved a median GDT (Global Distance Test) score of 92.4 out of 100, far surpassing all competitors and matching experimental methods. This was arguably the most significant scientific application of AI to date, with implications for drug discovery, enzyme engineering, and understanding of disease.</p>

<p>In 2022, DeepMind released predicted structures for over 200 million proteins — essentially every known protein — for free via the AlphaFold Protein Structure Database. The Nobel Prize in Chemistry 2024 was awarded to <span class="key-figure">Demis Hassabis</span>, <span class="key-figure">John Jumper</span> (for AlphaFold), and <span class="key-figure">David Baker</span> (for computational protein design).</p>

<h3>10.7 The Semiconductor Arms Race (2020&ndash;2025)</h3>

<div class="tech-spec">
<h4>AI Semiconductor Evolution: 2020&ndash;2025</h4>
<table>
<tr><td>NVIDIA A100 (2020)</td><td>Ampere, 54B transistors, 7nm TSMC, 312 TFLOPS (TF32)</td></tr>
<tr><td>NVIDIA H100 (2022)</td><td>Hopper, 80B transistors, 4nm TSMC, ~4 PFLOPS (FP8)</td></tr>
<tr><td>NVIDIA B200 (2024)</td><td>Blackwell, 208B transistors, 4nm, 2nd-gen Transformer Engine</td></tr>
<tr><td>Google TPU v4 (2022)</td><td>Custom ASIC, BF16, 275 TFLOPS, 4096-chip pods</td></tr>
<tr><td>Google TPU v5e (2023)</td><td>Cost-optimized for inference and training</td></tr>
<tr><td>AMD MI300X (2023)</td><td>192 GB HBM3, CDNA 3, challenging NVIDIA's data center dominance</td></tr>
<tr><td>TSMC Process Nodes</td><td>7nm (2018) → 5nm (2020) → 3nm (2022) → 2nm (planned ~2025)</td></tr>
</table>
</div>

<p>The demand for AI compute created a semiconductor gold rush. <strong>NVIDIA</strong>'s data center revenue grew from $3B (2020) to over $47B (2024), driven by H100 GPU sales. NVIDIA's market capitalization surged past $1 trillion (2023) and then $2 trillion (2024), making it one of the most valuable companies in history.</p>

<p><strong>TSMC</strong> (Taiwan Semiconductor Manufacturing Company) became the most strategically important company in technology. Manufacturing ~90% of the world's most advanced chips (<7nm), TSMC is the sole manufacturer of NVIDIA's AI GPUs, Apple's M-series chips, AMD's processors, and most AI accelerators. Its process technology leadership — first to mass-produce at 7nm, 5nm, 3nm — directly determines the pace of AI hardware improvement. The geopolitical significance of Taiwan's semiconductor industry became a major factor in US-China relations, leading to the US CHIPS Act ($52 billion in semiconductor subsidies) and export controls on advanced AI chips to China.</p>

<p><strong>Memory bandwidth</strong> became as critical as compute. High Bandwidth Memory (HBM) — 3D-stacked DRAM connected via through-silicon vias — evolved from HBM2 (~900 GB/s) to HBM2e (~1.6 TB/s) to HBM3 (~3.2 TB/s) to HBM3e (~4.8 TB/s). SK Hynix and Samsung dominated HBM production, with demand far outstripping supply as every AI GPU required multiple HBM stacks.</p>

<h3>10.8 The Chinchilla Scaling Laws (2022)</h3>

<p><span class="key-figure">Jordan Hoffmann</span> et al. at DeepMind published the <strong>Chinchilla</strong> paper, challenging the prevailing approach to model scaling. They showed that for a fixed compute budget, the optimal strategy is to scale model size and training data proportionally. By this criterion, GPT-3 (175B parameters, 300B tokens) was significantly <em>undertrained</em> — the optimal model for that compute budget would have been ~70B parameters trained on ~1.4 trillion tokens.</p>

<p>Chinchilla (70B parameters, 1.4T tokens) matched or exceeded the performance of the much larger Gopher (280B parameters, 300B tokens) while using the same compute. This insight shifted the field: newer models like LLaMA were trained on far more data relative to their size, following Chinchilla-optimal ratios.</p>

<h3>10.9 Mixture-of-Experts and Efficient Architectures</h3>

<p><strong>Mixture-of-Experts</strong> (MoE) architectures route each input token to only a subset of the model's "expert" sub-networks, decoupling total parameter count from per-token compute cost. <span class="key-figure">Noam Shazeer</span> et al. (2017) introduced sparsely-gated MoE for language modeling. In practice, an MoE layer replaces the standard feed-forward block: a gating network selects the top-k experts (typically k=1 or 2) for each token, and only those experts process the input.</p>

<p>This allows models with hundreds of billions of total parameters to run at the inference cost of a much smaller dense model. Switch Transformer (Fedus et al., Google, 2021) pushed this to 1.6 trillion parameters with top-1 routing. Mixtral 8x7B (2023) demonstrated the approach's practical value in open-source models.</p>

<h3>10.10 AI Safety and Alignment</h3>

<p>As AI systems grew more capable, safety and alignment research became increasingly urgent. Key concerns:</p>

<ul>
<li><strong>Alignment Problem</strong>: Ensuring AI systems pursue intended goals. <span class="key-figure">Stuart Russell</span> (<em>Human Compatible</em>, 2019) proposed that AI should be uncertain about human preferences and defer to humans. <span class="key-figure">Nick Bostrom</span> (<em>Superintelligence</em>, 2014) analyzed scenarios where misaligned superintelligent AI poses existential risks.</li>
<li><strong>Constitutional AI</strong>: Anthropic's approach (Bai et al., 2022) trains AI systems to follow a set of principles, using AI feedback (rather than human feedback) to generate training data for harmlessness.</li>
<li><strong>Interpretability</strong>: Understanding what neural networks learn internally. Mechanistic interpretability (Olah et al., Anthropic) aims to reverse-engineer circuits within neural networks. This is considered crucial for verifying alignment.</li>
<li><strong>Red-teaming</strong>: Systematically probing AI systems for failures and dangerous capabilities before deployment.</li>
<li><strong>Governance</strong>: The EU AI Act (2024) established the first comprehensive AI regulation. International coordination efforts (AI Safety Summits) attempted to develop shared frameworks for managing advanced AI risks.</li>
</ul>

<h3>10.11 AI Agents and Tool Use (2023&ndash;2025)</h3>

<p>A major frontier in 2023&ndash;2025 was <strong>AI agents</strong> — systems that use LLMs to plan and execute multi-step tasks by invoking tools (web browsers, code interpreters, APIs, databases). Rather than generating a single response, agents iteratively reason about what to do, take actions, observe results, and plan next steps. Frameworks like ReAct (Reason + Act), LangChain, AutoGPT, and Claude's tool use demonstrated that LLMs could orchestrate complex workflows spanning multiple tools and information sources.</p>

<p>Code generation became a particularly powerful application: GitHub Copilot (powered by OpenAI Codex) and competitors transformed software development, with studies showing 55% faster task completion. AI-powered coding assistants evolved from autocomplete to full agent-based systems that could create, test, debug, and iterate on code autonomously.</p>

<h3>10.12 The Frontier: Where We Stand</h3>

<p>As of early 2025, the field stands at a remarkable juncture. Language models have demonstrated broad reasoning capabilities, multimodal understanding spans text, images, audio, and video, and AI agents are beginning to automate complex real-world tasks. Training runs for frontier models cost $100M+ and use tens of thousands of GPUs. The compute required for the largest training runs has grown by roughly 4× per year, far outpacing Moore's Law.</p>

<p>The fundamental questions that animated AI from its beginning remain alive: What is the nature of intelligence? Can machines truly understand, or merely simulate understanding? Are current approaches — scaling Transformers on internet data — sufficient for artificial general intelligence, or is something fundamentally different required? The history surveyed in these pages suggests both humility (many confident predictions have been wrong) and ambition (the field has repeatedly achieved what critics said was impossible). The next chapters of this history are being written now.</p>

<blockquote>
"We are entering an era in which machines can outperform humans at most economically valuable work — with all the profound challenges and opportunities that entails."
<cite>— A recurring observation, stated in various forms by researchers across the field, 2023&ndash;2025</cite>
</blockquote>

</section>
`}

];
