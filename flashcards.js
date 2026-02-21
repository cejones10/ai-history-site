// ===== Spaced Repetition Flashcard System (SM-2 Algorithm) =====

const FLASHCARD_DATA = [
  // --- Era 1: Foundations (1940s-1950s) ---
  { id: 'f1', category: 'Foundations (1940s)', q: 'What was the McCulloch-Pitts neuron (1943), and why was it significant?', a: 'Warren McCulloch and Walter Pitts proposed the first mathematical model of a biological neuron — a binary threshold unit that fires (outputs 1) if the weighted sum of its inputs exceeds a threshold. It proved that networks of such simple units could, in principle, compute any logical function, establishing the theoretical foundation for neural networks and connecting neuroscience to computation.' },
  { id: 'f2', category: 'Foundations (1940s)', q: 'What is Claude Shannon\'s Information Theory (1948), and what key quantity did it define?', a: 'Shannon\'s "A Mathematical Theory of Communication" founded information theory. It defined entropy H = -Σ p(x) log₂ p(x) as the measure of information content / uncertainty in a message. It established the bit as the fundamental unit of information, proved channel capacity theorems, and gave the mathematical framework for understanding communication, data compression, and later, machine learning and AI.' },
  { id: 'f3', category: 'Foundations (1940s)', q: 'What is Norbert Wiener\'s Cybernetics (1948)?', a: 'Wiener\'s Cybernetics defined the study of "control and communication in the animal and the machine." It emphasized feedback loops — where a system\'s output is fed back as input to guide future behavior. This concept of self-regulating systems influenced early AI, robotics, control theory, and the idea that machines could exhibit goal-directed, adaptive behavior.' },
  { id: 'f4', category: 'Foundations (1950s)', q: 'What is the Turing Test and when was it proposed?', a: 'Proposed by Alan Turing in his 1950 paper "Computing Machinery and Intelligence," the Turing Test (originally the "Imitation Game") proposes that a machine can be considered intelligent if a human interrogator cannot reliably distinguish it from a human through text-based conversation. Turing also preemptively addressed objections to machine intelligence and argued machines could eventually think.' },
  { id: 'f5', category: 'Foundations (1950s)', q: 'What happened at the Dartmouth Workshop of 1956?', a: 'Organized by John McCarthy, Marvin Minsky, Nathaniel Rochester, and Claude Shannon, the Dartmouth Summer Research Project on Artificial Intelligence (1956) coined the term "Artificial Intelligence" and is considered the founding event of AI as a field. The proposal boldly claimed that "every aspect of learning or any other feature of intelligence can in principle be so precisely described that a machine can be made to simulate it."' },
  { id: 'f6', category: 'Foundations (1950s)', q: 'What was the Perceptron, and who created it?', a: 'Frank Rosenblatt\'s Perceptron (1958) was the first implemented artificial neural network that could learn from data. It was a single-layer network for binary classification with a learning rule that adjusted weights based on errors. Rosenblatt proved the Perceptron Convergence Theorem: if data is linearly separable, the algorithm is guaranteed to find a separating hyperplane.' },
  { id: 'f7', category: 'Foundations (1940s)', q: 'What was the significance of ENIAC and early vacuum-tube computers for AI?', a: 'ENIAC (1945) and similar vacuum-tube computers demonstrated that machines could perform general-purpose computation at electronic speeds. With ~17,468 vacuum tubes, ENIAC could perform ~5,000 additions/second. These machines made the theoretical ideas of Turing, von Neumann, and others physically realizable and set the hardware stage for AI research.' },
  { id: 'f8', category: 'Foundations (1950s)', q: 'What were Arthur Samuel\'s contributions to AI?', a: 'Arthur Samuel at IBM created one of the first self-learning programs — a checkers-playing program (1952-1959) that improved through self-play. He coined the term "machine learning" and demonstrated techniques like rote learning (memorizing board positions) and generalization (evaluating novel positions). His program eventually beat a Connecticut state champion in 1962.' },

  // --- Era 2: Early AI & Symbolic Systems (1960s) ---
  { id: 'f9', category: 'Symbolic AI (1960s)', q: 'What was ELIZA and what did it demonstrate?', a: 'ELIZA (1964-1966), created by Joseph Weizenbaum at MIT, was one of the first chatbots. Its DOCTOR script simulated a Rogerian psychotherapist by pattern-matching user input and transforming it into questions. Weizenbaum was disturbed that users formed emotional attachments to it — this revealed the "ELIZA effect," humans\' tendency to attribute understanding to machines that merely manipulate symbols.' },
  { id: 'f10', category: 'Symbolic AI (1960s)', q: 'What was the General Problem Solver (GPS)?', a: 'GPS (1957-1961) by Allen Newell and Herbert Simon was an early AI program that attempted to solve problems through means-ends analysis — identifying the difference between the current state and the goal state, then finding operators to reduce that difference. It was one of the first programs to separate its problem-solving strategy from knowledge about specific problems.' },
  { id: 'f11', category: 'Symbolic AI (1960s)', q: 'What was Shakey the Robot?', a: 'Shakey (1966-1972) at SRI International was the first general-purpose mobile robot that could reason about its actions. It combined computer vision, natural language understanding, and planning. It used the STRIPS planner (Stanford Research Institute Problem Solver), which represented actions by their preconditions and effects — a formalism still used in AI planning today.' },
  { id: 'f12', category: 'Symbolic AI (1960s)', q: 'What did Minsky & Papert\'s "Perceptrons" book (1969) prove, and what was its impact?', a: 'Minsky and Papert mathematically proved that single-layer perceptrons cannot learn functions that are not linearly separable — most famously XOR. They also showed limitations in representing connectivity and symmetry. The book effectively ended major funding for neural network research for over a decade, directing the field toward symbolic AI approaches instead.' },
  { id: 'f13', category: 'Symbolic AI (1960s)', q: 'What was LISP and why was it important for AI?', a: 'LISP (LISt Processing), created by John McCarthy in 1958, became the dominant programming language of AI research. It introduced symbolic computation, recursive functions, dynamic typing, garbage collection, and the idea that code and data share the same structure (homoiconicity). LISP machines — dedicated hardware for running LISP — were later built in the 1970s-80s.' },

  // --- Era 3: AI Winter & Expert Systems (1970s-1980s) ---
  { id: 'f14', category: 'AI Winter (1970s)', q: 'What caused the first AI Winter (1974-1980)?', a: 'The first AI Winter was triggered by: (1) the Lighthill Report (1973) in the UK, which criticized AI\'s failure to achieve its "grandiose objectives"; (2) DARPA cutting AI funding after speech understanding projects underperformed; (3) the Minsky-Papert Perceptrons critique killing neural net research; (4) combinatorial explosion — early methods couldn\'t scale. Funding dried up across the US, UK, and Europe.' },
  { id: 'f15', category: 'Expert Systems (1980s)', q: 'What were expert systems and which were the most notable?', a: 'Expert systems encoded human expert knowledge as IF-THEN rules to solve domain-specific problems. Notable examples: MYCIN (1976, Stanford) diagnosed bacterial infections with ~69% accuracy, outperforming many doctors; DENDRAL (1965-) determined molecular structure from mass spectrometry; R1/XCON (1980, DEC) configured VAX computer orders, saving DEC ~$40M/year. They drove the 1980s AI boom.' },
  { id: 'f16', category: 'Expert Systems (1980s)', q: 'What was Japan\'s Fifth Generation Computer Project?', a: 'Launched in 1982 with $850M in funding, Japan\'s Fifth Generation project aimed to build massively parallel computers running Prolog that would achieve human-level AI within a decade. It spurred competitive responses from the US (MCC, DARPA\'s Strategic Computing Initiative) and UK (Alvey Programme). It largely failed to meet its ambitious goals, contributing to the second AI Winter.' },
  { id: 'f17', category: 'Neural Networks (1980s)', q: 'Describe the backpropagation breakthrough of 1986.', a: 'While backpropagation was discovered multiple times (Werbos 1974, Parker 1985), the landmark 1986 Nature paper by Rumelhart, Hinton, and Williams, "Learning representations by back-propagating errors," demonstrated it practically on multi-layer networks. It uses the chain rule to compute gradients of the loss with respect to each weight, propagating error signals backward through the network, enabling training of deep networks for the first time.' },
  { id: 'f18', category: 'AI Winter (1980s-90s)', q: 'What caused the second AI Winter (late 1980s-1990s)?', a: 'The collapse of the LISP machine market (~1987) as cheaper general-purpose workstations emerged; failure of expert systems to scale (brittleness, knowledge acquisition bottleneck, maintenance costs); the Fifth Generation project\'s disappointing results; overpromising and underdelivering led investors and governments to cut AI funding again. DARPA\'s Strategic Computing Initiative wound down in 1993.' },
  { id: 'f19', category: 'Neural Networks (1980s)', q: 'What were Boltzmann Machines and Hopfield Networks?', a: 'Hopfield Networks (1982): recurrent networks that function as associative memory, with an energy function that converges to stored patterns. Boltzmann Machines (Hinton & Sejnowski, 1985): stochastic generative models using hidden units and simulated annealing-inspired learning. Restricted Boltzmann Machines (RBMs) later became building blocks for deep belief networks in the 2006 deep learning revival.' },

  // --- Era 4: Statistical ML & Quiet Progress (1990s-2000s) ---
  { id: 'f20', category: 'Statistical ML (1990s)', q: 'What are Support Vector Machines (SVMs)?', a: 'SVMs, developed by Vladimir Vapnik and colleagues (1992-1995), find the maximum-margin hyperplane separating classes. The "kernel trick" maps data into higher-dimensional spaces where linear separation is possible. SVMs had strong theoretical guarantees (VC dimension theory), worked well on small datasets, and dominated ML benchmarks through the 2000s before being surpassed by deep learning.' },
  { id: 'f21', category: 'Statistical ML (1990s)', q: 'What was the significance of LeNet-5 (1998)?', a: 'Yann LeCun\'s LeNet-5 was a convolutional neural network for handwritten digit recognition (MNIST). It introduced key architectural ideas: local receptive fields, shared weights (convolution), and subsampling (pooling). Deployed by USPS and banks for check reading, it processed millions of checks. It proved CNNs\' practical value but was limited by the era\'s hardware and data availability.' },
  { id: 'f22', category: 'Statistical ML (1990s)', q: 'What are Recurrent Neural Networks (RNNs) and LSTMs?', a: 'RNNs process sequential data by maintaining hidden state across time steps, but suffer from vanishing/exploding gradients over long sequences. Long Short-Term Memory (LSTM) networks, invented by Hochreiter & Schmidhuber (1997), solved this with gated cells: input gate, forget gate, and output gate control information flow, enabling learning over hundreds of time steps. LSTMs dominated sequence tasks until transformers arrived.' },
  { id: 'f23', category: 'Semiconductors (1990s-2000s)', q: 'How did Moore\'s Law drive AI progress through the 1990s-2000s?', a: 'Moore\'s Law (transistor count doubling ~every 2 years) delivered exponential growth: Intel\'s 486 (1989, 1.2M transistors) → Pentium 4 (2000, 42M) → Core 2 (2006, 291M). Clock speeds rose from 25 MHz to 3+ GHz. This meant algorithms that were theoretically sound but computationally infeasible in the 1980s became practical. Each doubling enabled training larger models on bigger datasets.' },
  { id: 'f24', category: 'Statistical ML (2000s)', q: 'What was the significance of Random Forests and ensemble methods?', a: 'Random Forests (Breiman, 2001) combined many decision trees trained on random subsets of data and features, reducing overfitting through bagging. Boosting methods (AdaBoost 1997, Gradient Boosting) sequentially trained weak learners. These ensemble methods were robust, interpretable, and dominated Kaggle competitions and industry applications through the 2010s.' },

  // --- Era 5: Deep Learning Revolution (2006-2015) ---
  { id: 'f25', category: 'Deep Learning (2006)', q: 'What was Hinton\'s 2006 Deep Belief Network breakthrough?', a: 'Geoffrey Hinton and Ruslan Salakhutdinov showed in their 2006 Science paper that deep networks could be effectively trained by: (1) greedy layer-wise pre-training using Restricted Boltzmann Machines (RBMs), then (2) fine-tuning with backpropagation. This solved the problem of training deep networks (which had been plagued by vanishing gradients) and reignited interest in neural networks after decades of dormancy.' },
  { id: 'f26', category: 'Deep Learning (2009)', q: 'What is ImageNet and why did it matter?', a: 'ImageNet, created by Fei-Fei Li and her team (announced 2009), was a dataset of 14+ million labeled images across 20,000+ categories. The ImageNet Large Scale Visual Recognition Challenge (ILSVRC), started in 2010, became THE benchmark for computer vision. It provided the large-scale labeled data that deep learning needed to demonstrate its superiority over hand-engineered features.' },
  { id: 'f27', category: 'Deep Learning (2012)', q: 'Describe AlexNet and its significance in detail.', a: 'AlexNet (2012, Krizhevsky, Sutskever, Hinton) won ILSVRC with 15.3% top-5 error vs. 26.2% for the runner-up. Architecture: 60M parameters, 5 conv layers + 3 FC layers, ReLU activations (not sigmoid), dropout regularization, local response normalization, data augmentation, trained on 2 GTX 580 GPUs (3GB each) for 5-6 days. It proved deep CNNs + GPUs could crush traditional CV, triggering the deep learning revolution.' },
  { id: 'f28', category: 'GPUs & Hardware', q: 'How did NVIDIA GPUs and CUDA enable the deep learning revolution?', a: 'NVIDIA\'s CUDA (2007) allowed general-purpose GPU programming. GPUs\' massively parallel architecture (thousands of cores) was ideal for matrix operations in neural networks — offering 10-50x speedups over CPUs. Key GPUs: GTX 580 (AlexNet), K40 (2013), Tesla P100 (2016, first with NVLink), V100 (2017, Tensor Cores), A100 (2020), H100 (2022). NVIDIA\'s market cap went from ~$10B to $1T+ driven by AI.' },
  { id: 'f29', category: 'Deep Learning (2014)', q: 'What are Generative Adversarial Networks (GANs)?', a: 'GANs, proposed by Ian Goodfellow et al. (2014), train two networks adversarially: a Generator creates fake samples, and a Discriminator tries to distinguish real from fake. Through this minimax game, the generator learns to produce realistic data. GANs revolutionized image generation (DCGAN, StyleGAN, BigGAN) and were called "the most interesting idea in ML in the last 10 years" by Yann LeCun.' },
  { id: 'f30', category: 'Deep Learning (2014-15)', q: 'What were the key developments in CNNs after AlexNet?', a: 'VGGNet (2014): showed deeper is better with 16-19 layers of small 3x3 filters. GoogLeNet/Inception (2014): introduced inception modules with parallel convolutions at multiple scales, 22 layers. ResNet (2015, Kaiming He et al.): solved degradation with skip/residual connections, enabling 152+ layer networks. ResNet won ILSVRC 2015 with 3.57% top-5 error — surpassing human performance (~5.1%).' },
  { id: 'f31', category: 'Deep Learning (2013-14)', q: 'What was Word2Vec and why did it matter?', a: 'Word2Vec (Mikolov et al., Google, 2013) learned dense vector representations of words from large text corpora using either Skip-gram or CBOW architectures. It revealed that word embeddings capture semantic relationships through vector arithmetic: king - man + woman ≈ queen. This was a breakthrough in NLP, replacing sparse one-hot encodings and enabling transfer learning for language tasks.' },

  // --- Era 6: Transformers, LLMs, & Modern AI (2016-2025) ---
  { id: 'f32', category: 'Transformers (2017)', q: 'Explain the Transformer architecture from "Attention Is All You Need."', a: 'The Transformer (Vaswani et al., Google, 2017) replaced recurrence with self-attention: Q, K, V matrices compute attention weights as softmax(QK^T/√d_k)V. Multi-head attention runs this in parallel across h heads. Architecture: encoder-decoder with residual connections, layer normalization, and positional encodings (sinusoidal). Key advantage: O(1) sequential operations vs O(n) for RNNs, enabling massive parallelism and scaling.' },
  { id: 'f33', category: 'LLMs (2018)', q: 'What was BERT and what paradigm shift did it represent?', a: 'BERT (Devlin et al., Google, 2018): Bidirectional Encoder Representations from Transformers. Pre-trained on masked language modeling (predict masked tokens) and next sentence prediction using bidirectional context. Then fine-tuned on downstream tasks. BERT established the "pre-train then fine-tune" paradigm, achieving SOTA on 11 NLP benchmarks simultaneously. BERT-Large: 340M parameters, trained on BookCorpus + Wikipedia.' },
  { id: 'f34', category: 'LLMs (2018-2023)', q: 'Trace the evolution of GPT models from GPT-1 to GPT-4.', a: 'GPT-1 (2018): 117M params, decoder-only transformer, demonstrated generative pre-training. GPT-2 (2019): 1.5B params, showed emergent zero-shot abilities, initially withheld over misuse concerns. GPT-3 (2020): 175B params, in-context/few-shot learning without fine-tuning, trained on 300B tokens. GPT-4 (2023): multimodal (text+image), massive (rumored MoE), scored 90th percentile on bar exam. Each jump showed scaling yields emergent capabilities.' },
  { id: 'f35', category: 'Scaling Laws', q: 'What are neural scaling laws?', a: 'Kaplan et al. (OpenAI, 2020) showed that model performance (loss) follows power laws in model size (N), dataset size (D), and compute (C): L(N) ∝ N^(-0.076). The Chinchilla paper (Hoffmann et al., DeepMind, 2022) refined this, showing the original GPT-3 was undertrained — optimal scaling requires growing data and parameters proportionally. This shifted the field toward using more data with appropriately sized models.' },
  { id: 'f36', category: 'Semiconductors (2010s-20s)', q: 'Describe the semiconductor scaling that enabled modern AI.', a: 'TSMC\'s process leadership drove AI chips: 28nm (2011) → 16nm FinFET (2015) → 7nm (2018) → 5nm (2020) → 3nm (2022). NVIDIA\'s AI GPU evolution: Kepler (2012, 28nm) → Pascal (2016, 16nm, HBM2) → Volta (2017, Tensor Cores) → Ampere (2020, 7nm) → Hopper H100 (2022, 4nm, 80B transistors). Google\'s TPUs (2016-): custom ASIC for tensor ops. Each node shrink roughly doubled transistor density and perf/watt.' },
  { id: 'f37', category: 'Generative AI (2020-23)', q: 'How do diffusion models work and what was their impact?', a: 'Diffusion models (Sohl-Dickstein 2015, Ho et al. DDPM 2020) work by: (1) Forward process: gradually adding Gaussian noise to data over T steps until it becomes pure noise; (2) Reverse process: a neural network learns to denoise step-by-step, generating data from noise. Latent diffusion (Rombach et al., 2022) operates in compressed latent space. These powered DALL-E 2, Stable Diffusion, and Midjourney, democratizing image generation.' },
  { id: 'f38', category: 'RLHF & Alignment', q: 'What is RLHF and why is it important?', a: 'Reinforcement Learning from Human Feedback (Christiano et al. 2017, refined by Ouyang et al./InstructGPT 2022): (1) Pre-train a language model; (2) Collect human comparisons of model outputs; (3) Train a reward model on these preferences; (4) Fine-tune the LM using PPO to maximize the reward model\'s score. RLHF made ChatGPT possible — aligning raw language models to be helpful, harmless, and honest. Key to the transition from research tools to consumer products.' },
  { id: 'f39', category: 'Modern AI (2023-25)', q: 'What are Mixture-of-Experts (MoE) models?', a: 'MoE routes each input token to a subset of "expert" sub-networks via a gating function, so only a fraction of parameters are active per forward pass. This decouples total parameter count from compute cost. Shazeer et al. (2017) introduced sparsely-gated MoE. Mixtral 8x7B (Mistral, 2023) used 8 experts per layer with top-2 routing. MoE enables much larger models at manageable inference costs.' },
  { id: 'f40', category: 'AI Safety & Ethics', q: 'What are the key concerns in AI safety and alignment?', a: 'Key concerns: (1) Alignment problem — ensuring AI systems pursue intended goals (Bostrom, Russell); (2) Reward hacking/specification gaming; (3) Deceptive alignment — AI appearing aligned during training but not deployment; (4) Concentration of power; (5) Bias and fairness in training data; (6) Existential risk from superintelligence; (7) Societal disruption from automation. Major orgs: MIRI, ARC, Anthropic, DeepMind alignment team, OpenAI safety team.' },

  // --- Semiconductor Deep Dives ---
  { id: 'f41', category: 'Semiconductors', q: 'What is Moore\'s Law and what has happened to it?', a: 'Gordon Moore (1965) observed transistor count on ICs doubled roughly every 2 years. This held remarkably for 50+ years: 4004 (1971, 2,300 transistors) → Apple M2 (2022, 20B transistors). However, Dennard Scaling (power density stays constant as transistors shrink) ended ~2006, ending clock speed growth. Now: transistors still shrink (3nm, 2nm planned) but gains are harder. AI accelerators (GPUs, TPUs) exploit parallelism instead of clock speed.' },
  { id: 'f42', category: 'Semiconductors', q: 'Explain the importance of TSMC for AI.', a: 'Taiwan Semiconductor Manufacturing Company, founded by Morris Chang (1987), pioneered the pure-play foundry model. By 2022, TSMC manufactured ~90% of the world\'s most advanced chips (<7nm). NVIDIA\'s H100, Apple\'s M-series, AMD\'s MI300, and Google\'s TPUs are all fabricated by TSMC. Its technology leadership (first to 7nm, 5nm, 3nm) directly enables AI progress. Geopolitical significance: Taiwan\'s strategic value is substantially derived from TSMC.' },
  { id: 'f43', category: 'Semiconductors', q: 'What are Tensor Cores and why do they matter for AI?', a: 'Introduced in NVIDIA\'s Volta architecture (V100, 2017), Tensor Cores perform mixed-precision matrix multiply-accumulate operations (e.g., FP16 multiply, FP32 accumulate) in a single clock cycle. A single Tensor Core computes a 4x4 matrix multiply per cycle. The V100 had 640 Tensor Cores delivering 125 TFLOPS (tensor). The H100 has 4th-gen Tensor Cores with FP8 support at ~4 PFLOPS. This hardware was purpose-built for deep learning\'s core operation.' },

  // --- Additional important topics ---
  { id: 'f44', category: 'Reinforcement Learning', q: 'Describe the significance of AlphaGo and its successors.', a: 'AlphaGo (DeepMind, 2016) defeated Go world champion Lee Sedol 4-1. It combined deep CNNs (policy and value networks) with Monte Carlo Tree Search, trained on human games + self-play via RL. AlphaGo Zero (2017) learned purely from self-play with no human data, surpassing AlphaGo in 3 days. AlphaZero (2018) generalized to chess and shogi. AlphaFold (2020) then solved protein folding — arguably the biggest scientific breakthrough from AI.' },
  { id: 'f45', category: 'Deep Learning (2015-17)', q: 'What was the significance of Batch Normalization and Residual Connections?', a: 'Batch Normalization (Ioffe & Szegedy, 2015) normalizes layer inputs within mini-batches, reducing internal covariate shift, allowing higher learning rates and faster training. Residual/skip connections (He et al., 2015) let gradients flow through identity shortcuts: y = F(x) + x. Together, these techniques solved the degradation problem in very deep networks and are now standard in virtually all deep architectures.' },
  { id: 'f46', category: 'NLP History', q: 'Trace the evolution of NLP from rule-based to neural approaches.', a: 'Rule-based (1960s-80s): ELIZA, SHRDLU, hand-coded grammars. Statistical (1990s): n-gram models, HMMs, IBM translation models, Jelinek\'s "Every time I fire a linguist..." era. Neural (2013+): Word2Vec, seq2seq with attention (Bahdanau 2014), ELMo (2018, contextualized embeddings), then Transformers (2017) enabled BERT, GPT, T5. The shift was from hand-engineering features to learning representations from data at scale.' },
  { id: 'f47', category: 'Modern AI (2022-25)', q: 'What was ChatGPT and why was it a watershed moment?', a: 'ChatGPT (OpenAI, Nov 30 2022) was GPT-3.5 fine-tuned with RLHF for conversational interaction. It reached 100M users in 2 months — the fastest-growing consumer app ever. It made LLM capabilities tangible to the general public, triggered an AI investment boom ($billions in funding), competitive responses from Google (Bard/Gemini), Anthropic (Claude), Meta (LLaMA), and reshaped public discourse about AI\'s potential and risks.' },
  { id: 'f48', category: 'Modern AI (2023-25)', q: 'What are the major open-source LLM developments?', a: 'Meta\'s LLaMA (Feb 2023, leaked) and LLaMA 2 (Jul 2023, officially open) democratized LLM access. Mistral 7B (Sep 2023) showed small models could be highly capable. Mixtral 8x7B introduced efficient MoE to open source. Community: fine-tuning (LoRA, QLoRA), quantization (GGML/GGUF), and inference frameworks (llama.cpp, vLLM) enabled running LLMs locally. This created a vibrant ecosystem rivaling closed models.' },
  { id: 'f49', category: 'Deep Learning (2014)', q: 'What was the Seq2Seq model and attention mechanism?', a: 'Sequence-to-Sequence (Sutskever et al., 2014) used encoder-decoder RNNs for variable-length input→output tasks like translation. The attention mechanism (Bahdanau et al., 2014) let the decoder "attend" to different encoder positions at each step, computing a weighted sum of encoder hidden states. This solved the information bottleneck of compressing all input into a fixed vector and was the key precursor to Transformers.' },
  { id: 'f50', category: 'Foundations (1950s)', q: 'What is the Church-Turing thesis and its relevance to AI?', a: 'The Church-Turing thesis (1936) states that any effectively computable function can be computed by a Turing machine. This implies that if intelligence is computable, then a Turing machine (and thus a digital computer) can in principle replicate it. This philosophical foundation underpins the entire AI enterprise — the belief that silicon-based computation can achieve any cognitive capability that biological neurons can.' },

  // --- Semiconductor Deep Dives (Chapters 11 & 12) ---
  { id: 'f51', category: 'Semiconductors', q: 'What is a semiconductor and why is silicon the dominant material?', a: 'A semiconductor has electrical conductivity between a conductor and an insulator, controlled by its band gap (~1.12 eV for silicon). Silicon dominates because: (1) it is the 2nd most abundant element in Earth\'s crust (cheap), (2) its native oxide SiO₂ is an excellent, stable insulator critical for MOSFET gates, (3) its band gap is ideal for room-temperature operation, and (4) doping with impurities (P, B) precisely controls conductivity. Germanium lost out because its oxide is unstable.' },
  { id: 'f52', category: 'Semiconductors', q: 'How does semiconductor doping work (N-type and P-type)?', a: 'Doping adds impurity atoms to pure silicon to control conductivity. N-type: add group-V atoms (phosphorus, arsenic) with 5 valence electrons — the extra electron becomes a free negative carrier. P-type: add group-III atoms (boron) with 3 valence electrons — the missing electron creates a mobile "hole" (positive carrier). Typical concentration: ~1 dopant per 10 million Si atoms. The P-N junction between them is the basis of all semiconductor devices.' },
  { id: 'f53', category: 'Semiconductors', q: 'Describe the invention of the transistor at Bell Labs (1947).', a: 'The transistor was invented at Bell Labs to replace unreliable vacuum tubes in the telephone network. On Dec 16, 1947, John Bardeen and Walter Brattain demonstrated the point-contact transistor on germanium — a small base current controlled a larger collector current (gain ~18). William Shockley then developed the more practical bipolar junction transistor (BJT) in 1948. All three shared the 1956 Nobel Prize in Physics. The word "transistor" combines "transconductance" and "resistor."' },
  { id: 'f54', category: 'Semiconductors', q: 'Who were the "Traitorous Eight" and why do they matter?', a: 'Eight scientists — Robert Noyce, Gordon Moore, Jean Hoerni, Julius Blank, Victor Grinich, Eugene Kleiner, Jay Last, Sheldon Roberts — left Shockley Semiconductor in 1957 to found Fairchild Semiconductor. Shockley was a terrible manager despite being brilliant. Fairchild became the "birthplace of Silicon Valley": alumni went on to found Intel (Noyce, Moore), AMD (Jerry Sanders), National Semiconductor, and 60+ other companies. Eugene Kleiner co-founded the legendary VC firm Kleiner Perkins.' },
  { id: 'f55', category: 'Semiconductors', q: 'How was the integrated circuit invented (1958-1959)?', a: 'The IC was independently invented by: (1) Jack Kilby at Texas Instruments (Sep 12, 1958) — built a crude oscillator circuit on a single germanium slab with hand-soldered gold wire connections; (2) Robert Noyce at Fairchild (Jan 1959) — used silicon, the planar process, and deposited aluminum interconnects, making it mass-producible. Noyce\'s version was practical; Kilby\'s was first. Kilby received the 2000 Nobel Prize (Noyce died in 1990). The IC solved the "tyranny of numbers" — reliability problems of hand-wired circuits.' },
  { id: 'f56', category: 'Semiconductors', q: 'What is the MOSFET and why is it the most important transistor type?', a: 'The MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor), invented by Mohamed Atalla and Dawon Kahng at Bell Labs (1959), uses a voltage on an insulated gate to control current between source and drain. Key advantage: electrostatic control means zero DC gate current, so MOSFETs consume virtually no power when not switching. This enables extreme density. CMOS (complementary MOS, Wanlass 1963) pairs NMOS+PMOS for near-zero static power. The MOSFET is the most manufactured device in history (~10²² produced).' },
  { id: 'f57', category: 'Semiconductors', q: 'Describe the Intel 4004 and the birth of the microprocessor.', a: 'The Intel 4004 (Nov 15, 1971) was the first commercial single-chip microprocessor. It arose from a calculator contract with Japan\'s Busicom: Ted Hoff proposed a general-purpose CPU instead of custom logic. Federico Faggin led the design, Stan Mazor defined the instruction set. Specs: 2,300 transistors, 10μm process, 740 kHz, 4-bit, 92K instructions/sec. The 8080 (1974) powered the Altair 8800; the 8086/8088 powered the IBM PC (1981), establishing the x86 architecture that still dominates today.' },
  { id: 'f58', category: 'Semiconductors', q: 'What is Jean Hoerni\'s planar process and why was it revolutionary?', a: 'Jean Hoerni\'s planar process (1959) fabricated transistors on a flat silicon surface by selectively doping through windows in a protective SiO₂ layer. Revolutionary because: (1) the oxide sealed and protected transistors (huge reliability improvement), (2) interconnections could be made on the flat top surface with deposited metal, (3) it enabled fabricating multiple transistors on one chip — making the integrated circuit possible. Without the planar process, modern semiconductor manufacturing could not exist.' },
  { id: 'f59', category: 'Semiconductors', q: 'What is the foundry model and how did TSMC change the semiconductor industry?', a: 'Morris Chang founded TSMC in 1987 as a "pure-play foundry" — manufacturing chips designed by other companies, never competing with its customers. This enabled the fabless model: companies like NVIDIA, AMD, Qualcomm, and Apple design chips without owning fabs. Before TSMC, most companies were IDMs (integrated device manufacturers) requiring billions in fab investment. By 2022, TSMC manufactured ~90% of the world\'s most advanced chips (<7nm). Its process leadership (first to 7nm, 5nm, 3nm) directly determines the pace of AI hardware progress.' },
  { id: 'f60', category: 'Semiconductors', q: 'What is EUV lithography and why was it so difficult to develop?', a: 'EUV (Extreme Ultraviolet) lithography uses 13.5nm wavelength light to print chip features below 7nm. Challenges: at 13.5nm, light is absorbed by all materials including air and glass, requiring vacuum operation with reflective mirrors (not lenses). The light source fires a CO₂ laser at tin droplets 50,000×/sec to create EUV-emitting plasma. Mirrors must be polished to sub-nm precision. ASML (Netherlands) spent 30+ years and billions developing it. Each machine costs ~$200M, weighs 180 tons. ASML\'s monopoly gives it extraordinary geopolitical leverage.' },
  { id: 'f61', category: 'Semiconductors', q: 'What are FinFETs and why were they needed?', a: 'FinFETs (Fin Field-Effect Transistors), proposed by Chenming Hu at UC Berkeley (late 1990s), wrap the gate around a vertical "fin" channel on 3 sides instead of sitting above a flat channel. Needed because below ~22nm, planar MOSFETs suffered severe leakage — the gate couldn\'t adequately control the thin channel. Intel first mass-produced FinFETs at 22nm (Ivy Bridge, 2011), followed by TSMC/Samsung at 16/14nm. FinFETs extended Moore\'s Law by a decade. The next step is Gate-All-Around (GAA) transistors at 2nm.' },
  { id: 'f62', category: 'Semiconductors', q: 'What is High Bandwidth Memory (HBM) and why is it critical for AI?', a: 'HBM stacks multiple DRAM dies vertically, connected by thousands of through-silicon vias (TSVs), providing a very wide data bus (1024 bits vs 32-64 for conventional DRAM). AI training is often memory-bandwidth limited — the GPU can compute faster than data can be delivered. HBM evolution: HBM1 (2013, ~512 GB/s) → HBM2 (2016, ~900 GB/s) → HBM3 (2022, ~3.2 TB/s) → HBM3e (2024, ~4.8 TB/s). SK Hynix leads HBM manufacturing. By 2024, HBM demand from NVIDIA caused severe shortages.' },
  { id: 'f63', category: 'Semiconductors', q: 'Explain the Dennard scaling breakdown and its consequences for AI.', a: 'Dennard scaling (Robert Dennard, 1974) predicted that as transistors shrink, power density stays constant — enabling higher clock speeds each generation. It broke down ~2004-2006 at ~65nm: quantum effects (gate leakage, subthreshold conduction) caused power to rise faster than predicted. Clock speeds hit a wall at ~3-4 GHz. The industry shifted to multi-core CPUs, but most software was single-threaded. This "end of free lunch" made GPUs — which were massively parallel from the start — unexpectedly central to AI\'s future.' },
  { id: 'f64', category: 'Semiconductors', q: 'Describe the semiconductor supply chain and its geopolitical significance.', a: 'The semiconductor supply chain is the most complex in any industry: ASML (Netherlands) makes lithography machines; Applied Materials, Lam Research (US) make deposition/etch tools; TSMC (Taiwan) and Samsung (S. Korea) fabricate chips; SK Hynix and Samsung supply memory; design happens globally. TSMC\'s concentration of advanced manufacturing in Taiwan (90% of <7nm chips) represents enormous geopolitical risk. Responses: US CHIPS Act ($52.7B), US export controls on China, EU Chips Act (€43B). No single country controls the entire chain.' },
  { id: 'f65', category: 'Semiconductors', q: 'What are chiplets and advanced packaging, and why do they matter?', a: 'Chiplets connect multiple smaller dies in a single package instead of building one monolithic chip. Benefits: better yields (smaller dies), mixing process nodes (compute on 5nm, I/O on older 6nm), modular scaling. AMD pioneered this with EPYC processors (2019). TSMC\'s CoWoS packages chips and HBM side-by-side on a silicon interposer (used in NVIDIA H100). TSMC\'s SoIC enables true 3D stacking. Advanced packaging is increasingly important as transistor scaling becomes harder and more expensive.' },
];

// ===== SM-2 Spaced Repetition Algorithm =====
class SpacedRepetition {
  constructor() {
    this.storageKey = 'ai-history-flashcards';
    this.cards = this.loadState();
  }

  loadState() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) return JSON.parse(saved);
    } catch(e) {}
    // Initialize all cards
    return FLASHCARD_DATA.reduce((acc, card) => {
      acc[card.id] = {
        easeFactor: 2.5,
        interval: 0,       // days
        repetitions: 0,
        nextReview: Date.now(),
        lastQuality: null
      };
      return acc;
    }, {});
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.cards));
    } catch(e) {}
  }

  // SM-2: quality 0-5 (we use 0=Again, 2=Hard, 3=Good, 5=Easy)
  review(cardId, quality) {
    const card = this.cards[cardId];
    if (!card) return;

    if (quality < 3) {
      // Failed: reset
      card.repetitions = 0;
      card.interval = 0;
    } else {
      if (card.repetitions === 0) {
        card.interval = 1;
      } else if (card.repetitions === 1) {
        card.interval = 6;
      } else {
        card.interval = Math.round(card.interval * card.easeFactor);
      }
      card.repetitions++;
    }

    // Update ease factor
    card.easeFactor = Math.max(1.3,
      card.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );

    card.nextReview = Date.now() + card.interval * 86400000;
    card.lastQuality = quality;
    this.saveState();
  }

  getDueCards(category = null) {
    const now = Date.now();
    return FLASHCARD_DATA.filter(fc => {
      const state = this.cards[fc.id];
      const isDue = state && state.nextReview <= now;
      const matchesCategory = !category || category === 'All' || fc.category.includes(category);
      return isDue && matchesCategory;
    });
  }

  getNewCards(category = null) {
    return FLASHCARD_DATA.filter(fc => {
      const state = this.cards[fc.id];
      const isNew = state && state.repetitions === 0 && state.interval === 0;
      const matchesCategory = !category || category === 'All' || fc.category.includes(category);
      return isNew && matchesCategory;
    });
  }

  getStats() {
    let newCount = 0, learning = 0, mature = 0;
    for (const id in this.cards) {
      const c = this.cards[id];
      if (c.repetitions === 0) newCount++;
      else if (c.interval < 21) learning++;
      else mature++;
    }
    return { new: newCount, learning, mature, total: FLASHCARD_DATA.length };
  }

  resetAll() {
    for (const id in this.cards) {
      this.cards[id] = {
        easeFactor: 2.5,
        interval: 0,
        repetitions: 0,
        nextReview: Date.now(),
        lastQuality: null
      };
    }
    this.saveState();
  }
}

// ===== Flashcard UI =====
class FlashcardUI {
  constructor() {
    this.sr = new SpacedRepetition();
    this.currentDeck = [];
    this.currentIndex = 0;
    this.isFlipped = false;
    this.selectedCategory = 'All';
    this.buildUI();
  }

  getCategories() {
    const cats = new Set();
    FLASHCARD_DATA.forEach(fc => {
      const base = fc.category.replace(/\s*\(.*?\)/, '');
      cats.add(base);
    });
    return ['All', ...Array.from(cats).sort()];
  }

  buildUI() {
    const overlay = document.getElementById('flashcard-overlay');
    if (!overlay) return;

    const stats = this.sr.getStats();
    const categories = this.getCategories();

    overlay.innerHTML = `
      <div class="flashcard-container">
        <div class="flashcard-header">
          <h3>Study Flashcards</h3>
          <div class="flashcard-stats">
            <span>New: ${stats.new}</span>
            <span>Learning: ${stats.learning}</span>
            <span>Mature: ${stats.mature}</span>
          </div>
          <button class="flashcard-close" onclick="flashcardUI.close()">&times;</button>
        </div>
        <div class="flashcard-deck-select">
          ${categories.map(c => `<button class="${c === this.selectedCategory ? 'active' : ''}" onclick="flashcardUI.selectCategory('${c}')">${c}</button>`).join('')}
        </div>
        <div id="flashcard-area"></div>
        <div class="flashcard-progress">
          <span id="fc-progress-text"></span>
          <div class="flashcard-progress-bar">
            <div class="flashcard-progress-fill" id="fc-progress-fill"></div>
          </div>
        </div>
      </div>
    `;

    this.loadDeck();
  }

  selectCategory(cat) {
    this.selectedCategory = cat;
    this.buildUI();
  }

  loadDeck() {
    // Get due cards first, then new cards
    const due = this.sr.getDueCards(this.selectedCategory);
    const newCards = this.sr.getNewCards(this.selectedCategory);

    // Mix: all due + up to 10 new
    this.currentDeck = [...due, ...newCards.slice(0, 10)];
    this.currentIndex = 0;
    this.isFlipped = false;

    if (this.currentDeck.length === 0) {
      document.getElementById('flashcard-area').innerHTML = `
        <div class="flashcard-empty">
          All caught up! No cards due for review.<br>
          <small>Come back later or select a different deck.</small><br><br>
          <button onclick="flashcardUI.resetDeck()" style="font-family:'EB Garamond';padding:0.5rem 1.2rem;border:2px solid #d4a843;border-radius:8px;background:transparent;color:#d4a843;cursor:pointer;">Reset All Progress</button>
        </div>
      `;
      return;
    }

    this.showCard();
  }

  showCard() {
    const area = document.getElementById('flashcard-area');
    const card = this.currentDeck[this.currentIndex];
    if (!card) { this.loadDeck(); return; }

    this.isFlipped = false;
    area.innerHTML = `
      <div class="flashcard" id="fc-card" onclick="flashcardUI.flip()">
        <div class="flashcard-front">
          <div class="flashcard-category">${card.category}</div>
          <div class="flashcard-question">${card.q}</div>
          <div class="flashcard-hint">Click to reveal answer</div>
        </div>
        <div class="flashcard-back">
          <div class="flashcard-category">${card.category}</div>
          <div class="flashcard-answer">${card.a}</div>
          <div class="flashcard-rating">
            <button class="again" onclick="event.stopPropagation(); flashcardUI.rate(0)">Again</button>
            <button class="hard" onclick="event.stopPropagation(); flashcardUI.rate(2)">Hard</button>
            <button class="good" onclick="event.stopPropagation(); flashcardUI.rate(3)">Good</button>
            <button class="easy" onclick="event.stopPropagation(); flashcardUI.rate(5)">Easy</button>
          </div>
        </div>
      </div>
    `;

    const pText = document.getElementById('fc-progress-text');
    const pFill = document.getElementById('fc-progress-fill');
    if (pText) pText.textContent = `Card ${this.currentIndex + 1} of ${this.currentDeck.length}`;
    if (pFill) pFill.style.width = `${((this.currentIndex + 1) / this.currentDeck.length) * 100}%`;
  }

  flip() {
    if (this.isFlipped) return;
    this.isFlipped = true;
    document.getElementById('fc-card')?.classList.add('flipped');
  }

  rate(quality) {
    const card = this.currentDeck[this.currentIndex];
    if (card) this.sr.review(card.id, quality);

    this.currentIndex++;
    if (this.currentIndex >= this.currentDeck.length) {
      this.loadDeck();
    } else {
      this.showCard();
    }
    // Update stats
    const stats = this.sr.getStats();
    const statsEl = document.querySelector('.flashcard-stats');
    if (statsEl) {
      statsEl.innerHTML = `
        <span>New: ${stats.new}</span>
        <span>Learning: ${stats.learning}</span>
        <span>Mature: ${stats.mature}</span>
      `;
    }
  }

  open() {
    this.buildUI();
    document.getElementById('flashcard-overlay')?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    document.getElementById('flashcard-overlay')?.classList.remove('active');
    document.body.style.overflow = '';
  }

  resetDeck() {
    this.sr.resetAll();
    this.buildUI();
  }
}

let flashcardUI;
document.addEventListener('DOMContentLoaded', () => {
  flashcardUI = new FlashcardUI();
});
