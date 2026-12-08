// Topic pack: s6t06 Multi-layer perceptron and feed-forward neural networks  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s6t06"] = {
  id: "s6t06",
  title: "Multi-layer perceptron and feed-forward neural networks",
  whyItMatters: "GATE DA's neural-network questions are small and concrete: count parameters, run a forward pass through two or three neurons, compute one backpropagation gradient, say what an activation's derivative is, or explain why XOR needs a hidden layer. Everything reduces to matrix multiplies, the chain rule and a few activation facts.",

  surveyQuestions: [
    "What can a single perceptron represent, and why can it not learn XOR?",
    "How many parameters does a fully connected network with given layer sizes have?",
    "What is the forward pass, and why does a network with only linear activations collapse to a linear model?",
    "What are the sigmoid, tanh, ReLU and softmax activations and their derivatives?",
    "How does backpropagation apply the chain rule, and what is the gradient at a sigmoid output with cross-entropy loss?",
    "What causes vanishing gradients, and what do learning rate, batch size, momentum, early stopping and dropout control?"
  ],

  mindmap: {
    label: "Feed-forward networks",
    children: [
      { label: "Perceptron", children: [
        { label: "y = step(wᵀx + b): linear separator" },
        { label: "update w ← w + η(y − ŷ)x on mistakes" },
        { label: "converges iff linearly separable" },
        { label: "AND/OR/NOT yes; XOR no" }
      ]},
      { label: "MLP structure", children: [
        { label: "input → hidden layer(s) → output" },
        { label: "params per layer = (n_in + 1)·n_out" },
        { label: "hidden layer gives non-linear boundaries; XOR needs ≥ 2 hidden units" },
        { label: "universal approximation (one wide hidden layer)" },
        { label: "all-linear activations ⇒ one linear map" }
      ]},
      { label: "Activations", children: [
        { label: "sigmoid σ, σ′ = σ(1−σ) ≤ 0.25" },
        { label: "tanh, derivative 1 − tanh²; zero-centred" },
        { label: "ReLU max(0, z), derivative 0/1; dead units" },
        { label: "softmax for K-class output; sigmoid for binary; linear for regression" }
      ]},
      { label: "Loss & output", children: [
        { label: "MSE for regression" },
        { label: "cross-entropy for classification" },
        { label: "sigmoid + CE or softmax + CE: ∂L/∂z = p − y" }
      ]},
      { label: "Backpropagation", children: [
        { label: "chain rule layer by layer, backwards" },
        { label: "δ_out = ∂L/∂z_out; δ_hidden = (Wᵀδ_next) ⊙ f′(z)" },
        { label: "∂L/∂W = δ·hᵀ; ∂L/∂b = δ" },
        { label: "cost ≈ 2× forward pass" }
      ]},
      { label: "Training", children: [
        { label: "GD / SGD / mini-batch; epochs" },
        { label: "learning rate too high: diverge; too low: slow" },
        { label: "momentum, Adam" },
        { label: "vanishing/exploding gradients; ReLU, init, batch norm" },
        { label: "overfitting: early stopping, L2, dropout, more data" },
        { label: "random init breaks symmetry" }
      ]}
    ]
  },

  notes: [
    { cue: "Perceptron and the XOR problem", items: [
      { t: "def", x: "A perceptron computes ŷ = 1 if wᵀx + b > 0 else 0 (or ±1): a linear threshold unit whose decision boundary is a hyperplane. The perceptron learning rule w ← w + η(y − ŷ)x, b ← b + η(y − ŷ) updates only on mistakes and converges in finitely many steps if the data are linearly separable (perceptron convergence theorem); otherwise it cycles forever. AND, OR, NOT, NAND are linearly separable; XOR is not — no single line separates {(0,1), (1,0)} from {(0,0), (1,1)}." },
      { t: "example", x: "AND with w = (1, 1), b = −1.5: inputs (1,1) → 0.5 > 0 ✓; (1,0) → −0.5 ✓; (0,0) → −1.5 ✓. OR: w = (1, 1), b = −0.5. XOR with one hidden layer of two units: h₁ = OR(x), h₂ = NAND(x) (w = (−1, −1), b = 1.5), output AND(h₁, h₂) — three neurons, two layers of weights." },
      { t: "trap", x: "'Linearly separable' is about the inputs in their given coordinates; XOR becomes separable after the feature x₁x₂ is added (which is what a hidden layer learns). A perceptron with a sigmoid instead of a step is logistic regression. One perceptron update: with η = 1, x = (2, 1), y = 1, ŷ = 0, w changes by +(2, 1)." }
    ]},
    { cue: "MLP structure and forward pass", items: [
      { t: "formula", x: "A fully connected layer maps h_in ∈ ℝⁿ to h_out = f(W h_in + b) with W ∈ ℝ^{m×n}, b ∈ ℝ^m: (n + 1)·m parameters (n·m weights + m biases). Total parameters = Σ over layers. Depth counts weight layers; a '2-layer MLP' has one hidden layer. The forward pass computes layer by layer from input to output; the output activation matches the task: linear (regression), sigmoid (binary), softmax (K classes)." },
      { t: "example", x: "Network 3 → 4 → 2 (3 inputs, 4 hidden units, 2 outputs): (3 + 1)·4 + (4 + 1)·2 = 16 + 10 = 26 parameters. Network 784 → 100 → 10: 78,500 + 1,010 = 79,510. Forward pass with x = (1, 2), hidden weights rows (0.5, −1) and (1, 0.5), biases (0, 0.5), ReLU: z = (0.5 − 2 + 0, 1 + 1 + 0.5) = (−1.5, 2.5) → h = (0, 2.5). Output weights (1, −1), bias 0.5: 0 − 2.5 + 0.5 = −2; with sigmoid output p = σ(−2) = 0.119." },
      { t: "trap", x: "If every activation is linear (identity), the whole network is W_L…W₂W₁x + b — a single linear model regardless of depth; non-linear hidden activations are what add capacity. A network with no hidden layer and a sigmoid output IS logistic regression. Universal approximation says one hidden layer of enough units can approximate any continuous function on a compact set — it says nothing about learnability or the number of units needed." }
    ]},
    { cue: "Activation functions", items: [
      { t: "formula", x: "Sigmoid σ(z) = 1/(1 + e⁻ᶻ) ∈ (0, 1), σ′(z) = σ(z)(1 − σ(z)) ≤ 0.25 (max at z = 0), not zero-centred, saturates for |z| > 4. tanh(z) = 2σ(2z) − 1 ∈ (−1, 1), tanh′ = 1 − tanh² ≤ 1, zero-centred, still saturates. ReLU(z) = max(0, z), derivative 1 for z > 0 and 0 for z < 0 (undefined at 0, taken as 0 or 1): cheap, no saturation for positive z, but units can 'die' (always negative input ⇒ zero gradient); leaky ReLU max(αz, z) fixes it. Softmax(z)ₖ = e^{zₖ}/Σⱼe^{zⱼ}: outputs a distribution; invariant to adding a constant to all zⱼ." },
      { t: "example", x: "σ(2) = 0.881, σ′(2) = 0.881 × 0.119 = 0.105. tanh(1) = 0.762, tanh′(1) = 1 − 0.580 = 0.420. ReLU′(−0.3) = 0, ReLU′(0.3) = 1. Softmax of (1, 2, 3) = (0.090, 0.245, 0.665); softmax of (11, 12, 13) is identical." },
      { t: "trap", x: "Because σ′ ≤ 0.25, a product of L sigmoid derivatives in backprop is at most 0.25^L (0.25⁵ ≈ 0.001): the vanishing-gradient problem in deep sigmoid networks; ReLU's derivative of 1 avoids the shrinkage. Exploding gradients come from large weights; gradient clipping bounds them. The output layer's activation is dictated by the loss: never ReLU for probabilities, never sigmoid for unbounded regression targets." }
    ]},
    { cue: "Loss functions and backpropagation", items: [
      { t: "formula", x: "Regression: MSE ½(ŷ − y)² with linear output ⇒ ∂L/∂z = ŷ − y. Binary classification: sigmoid output + binary cross-entropy −[y log p + (1 − y) log(1 − p)] ⇒ ∂L/∂z = p − y (the σ′ factor cancels). K-class: softmax + cross-entropy −log p_y ⇒ ∂L/∂zₖ = pₖ − yₖ. With MSE on a sigmoid output instead, ∂L/∂z = (p − y)·p(1 − p), which is tiny when the unit is saturated and wrong — the reason cross-entropy is paired with sigmoid/softmax." },
      { t: "formula", x: "Backpropagation = chain rule organised backwards. For layer l with pre-activation z_l = W_l h_{l−1} + b_l and h_l = f(z_l): the error signal δ_l = ∂L/∂z_l satisfies δ_L = ∂L/∂z_L at the output and δ_l = (W_{l+1}ᵀ δ_{l+1}) ⊙ f′(z_l) going back; then ∂L/∂W_l = δ_l h_{l−1}ᵀ and ∂L/∂b_l = δ_l. One backward pass costs about twice a forward pass and gives every gradient at once." },
      { t: "example", x: "Two weights in a chain: x = 1 → w₁ = 1 → sigmoid hidden h → w₂ = 1 → linear output ŷ = w₂h, target y = 0, loss ½(ŷ − y)². h = σ(1) = 0.731, ŷ = 0.731. ∂L/∂w₂ = (ŷ − y)·h = 0.534. ∂L/∂w₁ = (ŷ − y)·w₂·σ′(1)·x = 0.731 × 1 × 0.197 × 1 = 0.144. Single sigmoid neuron, squared loss, x = 2, w = 0.5, b = 0, y = 1: z = 1, p = 0.731, ∂L/∂w = (p − y)·p(1 − p)·x = (−0.269)(0.197)(2) = −0.106; with η = 0.1 the weight becomes 0.5106." },
      { t: "trap", x: "Gradient descent moves AGAINST the gradient: w ← w − η·∂L/∂w. Backprop computes gradients; the optimiser (SGD, momentum, Adam) decides the step. Initialising all weights to the same value makes every hidden unit compute the same thing forever (symmetry) — initialise randomly; biases may be zero." }
    ]},
    { cue: "Training and regularisation", items: [
      { t: "def", x: "Batch GD uses all n examples per step; SGD uses one; mini-batch (32–256) uses a few — noisier but far cheaper per step and better on GPUs. An epoch is one pass over the training set: n/batch_size steps. Learning rate η: too large ⇒ divergence or oscillation, too small ⇒ slow; schedules decay it. Momentum accumulates past gradients (v ← βv + ∇, w ← w − ηv) to damp oscillation; Adam adapts per-parameter rates. Loss surfaces are non-convex: GD finds a local minimum/saddle, not necessarily the global one." },
      { t: "formula", x: "Overfitting controls: early stopping (stop when validation loss starts rising), L2 weight decay (adds λ‖W‖²), dropout (each unit kept with probability p during training; at test time use all units with activations scaled by p, or inverted dropout during training), data augmentation, smaller networks. Batch normalisation standardises each layer's pre-activations over the mini-batch, easing optimisation and allowing larger η. Vanishing gradients: use ReLU, careful initialisation (He/Xavier), skip connections." },
      { t: "example", x: "Training set 10,000 examples, batch size 50 ⇒ 200 gradient steps per epoch; 30 epochs ⇒ 6,000 steps. Dropout with keep probability 0.8 on a layer of 100 units ⇒ on average 20 units are zeroed per training step. Early stopping: validation loss 0.52, 0.41, 0.36, 0.35, 0.37, 0.40 over epochs 1–6 ⇒ stop and keep epoch 4." }
    ]}
  ],

  summary: "Perceptron: linear threshold, mistake-driven update w ← w + η(y − ŷ)x, converges iff separable; XOR needs a hidden layer (2 units). Params per layer (n_in + 1)·n_out. Forward: h = f(Wh + b); all-linear ⇒ linear model; output activation by task (linear/sigmoid/softmax). σ′ = σ(1 − σ) ≤ 0.25, tanh′ = 1 − tanh², ReLU′ ∈ {0, 1} (dead units), softmax shift-invariant. Sigmoid/softmax + cross-entropy ⇒ ∂L/∂z = p − y; MSE on sigmoid ⇒ (p − y)p(1 − p). Backprop: δ_l = (Wᵀδ_{l+1}) ⊙ f′(z_l), ∂L/∂W = δhᵀ; w ← w − η∇. Vanishing gradients from σ′ ≤ 0.25 products; ReLU/init/batch-norm help. Mini-batch SGD, epoch = n/batch steps, η too big diverges, momentum/Adam; regularise by early stopping, L2, dropout; random init breaks symmetry.",

  examples: [
    { q: "A network has 6 inputs, two hidden layers of 10 units and 4 softmax outputs. How many trainable parameters?",
      a: "(6 + 1)·10 + (10 + 1)·10 + (10 + 1)·4 = 70 + 110 + 44 = 224." },
    { q: "One hidden ReLU unit with weights (2, −1), bias −1, feeding a sigmoid output unit with weight 3 and bias −2. Compute the output for x = (1, 1) and for x = (0, 2).",
      a: "x = (1, 1): z = 2 − 1 − 1 = 0 → h = 0 → output σ(0·3 − 2) = σ(−2) = 0.119. x = (0, 2): z = −2 − 1 = −3 → h = 0 → same output 0.119: the ReLU is inactive for both, so the output cannot distinguish them." },
    { q: "A sigmoid output unit with cross-entropy loss produces p = 0.3 for a target y = 1; its input weights are w = (0.5, −0.2) on x = (2, 1). Give ∂L/∂z and the gradient with respect to w.",
      a: "∂L/∂z = p − y = −0.7. ∂L/∂w = (p − y)·x = (−1.4, −0.7); a GD step with η = 0.1 moves w to (0.64, −0.13), raising z and hence p." }
  ],

  videos: [
    { title: "3Blue1Brown — Neural networks (chapters 1–4: what is a NN, gradient descent, backpropagation, backprop calculus)", url: "https://www.3blue1brown.com/topics/neural-networks", note: "The best visual account of forward pass and backprop." },
    { title: "NPTEL — Introduction to Machine Learning (Ravindran): neural networks weeks (perceptron, MLP, backpropagation)", url: "https://onlinecourses.nptel.ac.in/noc23_cs18/preview", note: "Hand-computed backprop examples in the GATE style." },
    { title: "Stanford CS229 — Deep learning lecture notes (MLPs, backpropagation, vectorisation)", url: "https://cs229.stanford.edu/", note: "The δ recursion written out cleanly." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'multi-layer perceptron, feed-forward neural network'." }
  ],

  flashcards: [
    { f: "Perceptron update rule", b: "on a mistake: w ← w + η(y − ŷ)x, b ← b + η(y − ŷ)" },
    { f: "Perceptron convergence", b: "guaranteed in finitely many updates iff the data are linearly separable" },
    { f: "Why can't a perceptron learn XOR?", b: "XOR is not linearly separable; one hidden layer (2 units) solves it" },
    { f: "Parameters of a dense layer n_in → n_out", b: "(n_in + 1)·n_out" },
    { f: "Network with only linear activations", b: "collapses to a single linear map, whatever the depth" },
    { f: "Output activation by task", b: "regression: linear; binary: sigmoid; K-class: softmax" },
    { f: "σ′(z)", b: "σ(z)(1 − σ(z)); maximum 0.25 at z = 0" },
    { f: "tanh′(z)", b: "1 − tanh²(z); tanh is zero-centred, range (−1, 1)" },
    { f: "ReLU and its derivative", b: "max(0, z); derivative 1 (z > 0) or 0 (z < 0); 'dead' units get zero gradient" },
    { f: "Softmax shift invariance", b: "adding a constant to all logits leaves the output unchanged" },
    { f: "Gradient of cross-entropy at a sigmoid/softmax output", b: "∂L/∂z = p − y" },
    { f: "Gradient of MSE at a sigmoid output", b: "(p − y)·p(1 − p) — vanishes when saturated" },
    { f: "Backprop recursion", b: "δ_l = (W_{l+1}ᵀ δ_{l+1}) ⊙ f′(z_l); ∂L/∂W_l = δ_l h_{l−1}ᵀ" },
    { f: "Vanishing gradients: cause", b: "products of derivatives ≤ 0.25 (sigmoid) across many layers" },
    { f: "Why random initialisation?", b: "identical weights ⇒ identical units forever (symmetry never broken)" },
    { f: "Steps per epoch", b: "n / batch_size" },
    { f: "Dropout at training vs test", b: "randomly zero units (keep prob p) in training; use all units, scaled, at test" },
    { f: "Early stopping rule", b: "stop when validation loss stops decreasing; keep the best epoch" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s6t06-L1-1", level: 1, type: "nat", marks: 1, q: "A fully connected layer with 8 inputs and 5 outputs (with biases) has ______ parameters.", answer: 45, tol: 0.001,
      why: "Each of the 5 outputs has 8 weights and 1 bias: (8 + 1) × 5 = 45." },
    { id: "s6t06-L1-2", level: 1, type: "mcq", marks: 1, q: "Which Boolean function CANNOT be computed by a single perceptron?", options: ["XOR", "OR", "AND", "NAND"], answer: 0,
      why: "XOR is not linearly separable." },
    { id: "s6t06-L1-3", level: 1, type: "mcq", marks: 1, q: "The derivative of the sigmoid σ(z) is", options: ["1/(1 + e⁻ᶻ)²", "σ(z)(1 − σ(z))", "1 − σ(z)²", "σ(z)"], answer: 1,
      why: "Standard identity; its maximum is 0.25." },
    { id: "s6t06-L1-4", level: 1, type: "nat", marks: 1, q: "ReLU(−3.5) + ReLU(2) = ______.", answer: 2, tol: 0.001,
      why: "max(0, −3.5) = 0; max(0, 2) = 2." },
    { id: "s6t06-L1-5", level: 1, type: "mcq", marks: 1, q: "The appropriate output activation for a 5-class classifier is", options: ["ReLU", "linear", "softmax", "sigmoid on each output"], answer: 2,
      why: "Softmax yields a probability distribution over the classes." },
    { id: "s6t06-L1-6", level: 1, type: "nat", marks: 1, q: "A training set has 2,000 examples and mini-batches of 40 are used. The number of gradient steps per epoch is ______.", answer: 50, tol: 0.001,
      why: "2000 examples / 40 per batch = 50 parameter updates per epoch." },
    { id: "s6t06-L1-7", level: 1, type: "mcq", marks: 1, q: "A multi-layer network whose every activation function is the identity is equivalent to", options: ["a kernel SVM", "a deeper non-linear model", "a decision tree", "a single linear model"], answer: 3,
      why: "Products of matrices are a matrix." },

    // ---------- Level 2 (8) ----------
    { id: "s6t06-L2-1", level: 2, type: "nat", marks: 1, q: "Network 4 → 5 → 3 (fully connected, with biases). Total parameters = ______.", answer: 43, tol: 0.001,
      why: "(4 + 1)·5 + (5 + 1)·3 = 25 + 18." },
    { id: "s6t06-L2-2", level: 2, type: "nat", marks: 1, q: "σ′(0), the derivative of the sigmoid at 0, is ______.", answer: 0.25, tol: 0.001,
      why: "σ(0) = 0.5, so σ′(0) = σ(0)(1 − σ(0)) = 0.25 — the sigmoid's steepest slope." },
    { id: "s6t06-L2-3", level: 2, type: "mcq", marks: 1, q: "A sigmoid output unit with cross-entropy loss produces p = 0.8 for target y = 1. The gradient of the loss with respect to the unit's pre-activation z is", options: ["−0.032", "0.16", "0.8", "−0.2"], answer: 3,
      why: "∂L/∂z = p − y = −0.2." },
    { id: "s6t06-L2-4", level: 2, type: "mcq", marks: 1, q: "A perceptron with w = (−1, −1), b = 1.5 and step activation (output 1 if wᵀx + b > 0) computes", options: ["XOR", "OR", "NAND", "AND"], answer: 2,
      why: "Only (1, 1) gives −2 + 1.5 < 0 → output 0; every other input gives a positive sum → 1. That is NAND." },
    { id: "s6t06-L2-5", level: 2, type: "nat", marks: 1, q: "Softmax of logits (1, 2, 4): the probability of the third class is ______. (3 decimal places)", answer: 0.844, tol: 0.003,
      why: "e⁴/(e + e² + e⁴) = 54.6/(2.72 + 7.39 + 54.6) = 0.844." },
    { id: "s6t06-L2-6", level: 2, type: "mcq", marks: 1, q: "All weights of an MLP are initialised to the same constant. During training", options: ["units in the same layer stay identical to each other (symmetry is never broken)", "gradients explode", "the network overfits immediately", "training is faster"], answer: 0,
      why: "Identical units receive identical gradients." },
    { id: "s6t06-L2-7", level: 2, type: "mcq", marks: 1, q: "A perceptron (η = 1) with w = (0, 0), b = 0 misclassifies x = (2, −1) with target y = 1 (predicted 0). After one update, w equals", options: ["(1, 1)", "(2, −1)", "(0, 0)", "(−2, 1)"], answer: 1,
      why: "w ← w + (y − ŷ)x = (2, −1)." },
    { id: "s6t06-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about activations are TRUE?", options: ["tanh is zero-centred while sigmoid is not", "ReLU can produce 'dead' units with zero gradient", "The sigmoid derivative can exceed 0.25 for large inputs", "ReLU outputs are bounded in (0, 1)"], answer: [0, 1],
      why: "σ′ peaks at 0.25 (z = 0); ReLU is unbounded above." },

    // ---------- Level 3 (8) ----------
    { id: "s6t06-L3-1", level: 3, type: "nat", marks: 2, q: "Hidden layer: two ReLU units with weight rows (1, −2) and (0.5, 1), biases (1, −1). Input x = (2, 1). The hidden activations are h₁ and h₂; h₁ + h₂ = ______.", answer: 2, tol: 0.001,
      why: "z₁ = 2 − 2 + 1 = 1 → 1; z₂ = 1 + 1 − 1 = 1 → 1. Sum 2." },
    { id: "s6t06-L3-2", level: 3, type: "nat", marks: 2, q: "Network 20 → 16 → 16 → 1 (fully connected, biases). Total parameters = ______.", answer: 625, tol: 0.001,
      why: "21·16 + 17·16 + 17·1 = 336 + 272 + 17." },
    { id: "s6t06-L3-3", level: 3, type: "mcq", marks: 2, q: "A sigmoid output with MEAN-SQUARED-ERROR loss gives p = 0.99 for target y = 0. The gradient ∂L/∂z = (p − y)·p(1 − p) is about", options: ["0.99", "0.49", "−0.0098", "0.0098"], answer: 3,
      why: "0.99 × 0.99 × 0.01 ≈ 0.0098: a confidently wrong, saturated unit learns almost nothing — why cross-entropy is used instead." },
    { id: "s6t06-L3-4", level: 3, type: "nat", marks: 2, q: "A chain: x = 2 → w₁ = 0.5 → sigmoid hidden h → w₂ = 2 → linear output ŷ, target y = 1, loss ½(ŷ − y)². The gradient ∂L/∂w₂ is ______. (3 decimal places)", answer: 0.338, tol: 0.003,
      why: "h = σ(1) = 0.731, ŷ = 2h = 1.462; ∂L/∂w₂ = (ŷ − y)·h = 0.462 × 0.731 = 0.338." },
    { id: "s6t06-L3-5", level: 3, type: "mcq", marks: 1, q: "The minimum number of hidden units (one hidden layer, threshold/ReLU units) needed to compute XOR is", options: ["2", "3", "4", "1"], answer: 0,
      why: "Two hidden units (e.g. OR and NAND) feeding an AND output." },
    { id: "s6t06-L3-6", level: 3, type: "nat", marks: 2, q: "Four stacked sigmoid layers all operate at z = 0. The product of their derivatives, which scales a backpropagated gradient, is ______. (4 decimal places)", answer: 0.0039, tol: 0.0002,
      why: "0.25⁴ = 0.0039 — the vanishing-gradient effect after only four layers." },
    { id: "s6t06-L3-7", level: 3, type: "mcq", marks: 2, q: "Validation loss over epochs: 0.60, 0.45, 0.38, 0.36, 0.39, 0.44, 0.50. Early stopping keeps the model from epoch", options: ["7", "4", "3", "1"], answer: 1,
      why: "The minimum validation loss (0.36) is at epoch 4." },
    { id: "s6t06-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about backpropagation are TRUE?", options: ["It is an application of the chain rule", "It computes the gradient of the loss with respect to every weight in one backward pass", "It guarantees convergence to the global minimum", "The error signal of a hidden layer is (Wᵀδ_next) ⊙ f′(z)"], answer: [0, 1, 3],
      why: "MLP losses are non-convex; GD finds local minima or saddles." },

    // ---------- Level 4 (8) ----------
    { id: "s6t06-L4-1", level: 4, type: "nat", marks: 2, q: "Chain: x = 2 → w₁ = 0.5 → sigmoid hidden h → w₂ = 2 → linear output ŷ, target y = 1, loss ½(ŷ − y)². The gradient ∂L/∂w₁ is ______. (3 decimal places)", answer: 0.363, tol: 0.003,
      why: "(ŷ − y)·w₂·σ′(1)·x = 0.462 × 2 × 0.197 × 2 = 0.363." },
    { id: "s6t06-L4-2", level: 4, type: "nat", marks: 2, q: "Single sigmoid neuron, squared loss ½(p − y)², input x = 1, w = 1, b = 0, target y = 0, η = 0.5. After one gradient step, w = ______. (3 decimal places)", answer: 0.928, tol: 0.003,
      why: "z = 1, p = 0.731; ∂L/∂w = (p − y)p(1 − p)x = 0.731 × 0.197 × 1 = 0.144; w = 1 − 0.5 × 0.144 = 0.928." },
    { id: "s6t06-L4-3", level: 4, type: "mcq", marks: 2, q: "One hidden ReLU unit with weights (1, −2), bias −1, then a sigmoid output with weight 2 and bias −1. For inputs (1, 1) and (0, 3) the network outputs are", options: ["0.269 and 0.731", "both 0.5", "both σ(−1) ≈ 0.269", "0.5 and 0.269"], answer: 2,
      why: "Hidden pre-activations are 1 − 2 − 1 = −2 and −6 − 1 = −7, so the ReLU outputs 0 for both; the output sees only its bias −1." },
    { id: "s6t06-L4-4", level: 4, type: "mcq", marks: 2, q: "Softmax outputs for logits (2, 2, 2) are", options: ["(1, 1, 1)", "(1/3, 1/3, 1/3)", "(e², e², e²)", "(0.5, 0.25, 0.25)"], answer: 1,
      why: "Equal logits give equal probabilities (and the answer is the same for (0, 0, 0) — shift invariance)." },
    { id: "s6t06-L4-5", level: 4, type: "nat", marks: 2, q: "Dropout with keep probability 0.75 is applied to a hidden layer of 200 units. The expected number of units zeroed in one training step is ______.", answer: 50, tol: 0.001,
      why: "Keep probability 0.75 means each unit is dropped with probability 0.25: 0.25 × 200 = 50 units on average." },
    { id: "s6t06-L4-6", level: 4, type: "mcq", marks: 2, q: "Training loss oscillates wildly and then grows to NaN within a few steps. The most likely cause is", options: ["learning rate too large", "too much dropout", "batch size too large", "learning rate too small"], answer: 0,
      why: "Overshooting the minimum amplifies each step." },
    { id: "s6t06-L4-7", level: 4, type: "nat", marks: 2, q: "A softmax output gives p = (0.2, 0.5, 0.3) for a target one-hot y = (0, 0, 1). The gradient ∂L/∂z₂ (second logit) under cross-entropy is ______.", answer: 0.5, tol: 0.001,
      why: "pₖ − yₖ = 0.5 − 0 (and ∂L/∂z₃ = 0.3 − 1 = −0.7)." },
    { id: "s6t06-L4-8", level: 4, type: "msq", marks: 2, q: "Which techniques primarily combat OVERFITTING in an MLP?", options: ["early stopping", "L2 weight decay", "dropout", "increasing the learning rate"], answer: [0, 1, 2],
      why: "The learning rate governs optimisation speed/stability, not capacity." },

    // ---------- Level 5 boss (9) ----------
    { id: "s6t06-L5-1", level: 5, type: "nat", marks: 1, q: "tanh′(z) = 1 − tanh²(z). Given tanh(0.5) = 0.462, tanh′(0.5) = ______. (2 decimal places)", answer: 0.79, tol: 0.01,
      why: "1 − 0.462² = 1 − 0.213 = 0.787." },
    { id: "s6t06-L5-2", level: 5, type: "mcq", marks: 1, q: "A network with one hidden layer and no hidden non-linearity, with a sigmoid output, is equivalent to", options: ["a decision stump", "a kernel SVM", "an MLP that can solve XOR", "logistic regression"], answer: 3,
      why: "Linear hidden layer collapses into the output's linear map." },
    { id: "s6t06-L5-3", level: 5, type: "nat", marks: 2, q: "Network 784 → 128 → 64 → 10 (fully connected, biases). Total parameters = ______.", answer: 109386, tol: 0.001,
      why: "785·128 + 129·64 + 65·10 = 100,480 + 8,256 + 650." },
    { id: "s6t06-L5-4", level: 5, type: "mcq", marks: 2, q: "A deep sigmoid network trains far more slowly in its early layers than in its last layer. The explanation is", options: ["exploding gradients", "dropout is disabled", "vanishing gradients: each layer multiplies the error signal by σ′ ≤ 0.25", "the learning rate is too high"], answer: 2,
      why: "The backpropagated signal shrinks geometrically with depth." },
    { id: "s6t06-L5-5", level: 5, type: "nat", marks: 2, q: "Two hidden ReLU units with weight rows (1, 1) and (1, −1), biases (0, 0); output unit linear with weights (1, 2), bias −1. For x = (3, 1), the output is ______.", answer: 7, tol: 0.001,
      why: "h = (4, 2); output 4 + 4 − 1 = 7." },
    { id: "s6t06-L5-6", level: 5, type: "mcq", marks: 2, q: "A hidden ReLU unit's pre-activation is negative for every training example. During training this unit", options: ["receives zero gradient and never recovers (dead ReLU)", "learns faster than the others", "is automatically re-initialised", "behaves like a sigmoid"], answer: 0,
      why: "ReLU′ = 0 on the negative side, so its weights never change." },
    { id: "s6t06-L5-7", level: 5, type: "nat", marks: 2, q: "A sigmoid output unit with cross-entropy has p = 0.4 for target y = 1 and inputs x = (3, 1). The gradient ∂L/∂w with respect to the first weight is ______. (1 decimal place)", answer: -1.8, tol: 0.001,
      why: "(p − y)·x₁ = (−0.6)(3) = −1.8." },
    { id: "s6t06-L5-8", level: 5, type: "mcq", marks: 2, q: "Momentum SGD keeps v ← βv + ∇L and updates w ← w − ηv. Compared with plain SGD it mainly", options: ["increases the effective batch size", "removes the need for a learning rate", "guarantees the global optimum", "damps oscillations across steep directions and speeds progress along shallow ones"], answer: 3,
      why: "Accumulated gradients cancel in oscillating directions and add up in consistent ones." },
    { id: "s6t06-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["The universal approximation theorem says one hidden layer with enough units can approximate any continuous function on a compact domain", "A network whose hidden activations are all linear collapses to a single linear map", "A single epoch always reaches a local minimum", "ReLU is differentiable everywhere, including at 0"], answer: [0, 1],
      why: "An epoch is one pass over the data; ReLU has a kink at 0 where the derivative is undefined (a subgradient is used)." }
  ]
};
