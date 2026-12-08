// Topic pack: s5t05 Data transformation: normalization, discretization, sampling, compression  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s5t05"] = {
  id: "s5t05",
  title: "Data transformation: normalization, discretization, sampling, compression",
  whyItMatters: "This is the 'data preprocessing' slice of the DBMS/warehousing section: min–max and z-score scaling, equal-width and equal-frequency binning, stratified and reservoir sampling, lossless vs lossy compression. Questions are short numeric ones — scale this value, bin this list, how many samples per stratum — plus one or two conceptual MSQs.",

  surveyQuestions: [
    "What are the min–max, z-score and decimal-scaling formulas, and when is each preferred?",
    "How do equal-width and equal-frequency binning differ, and what are bin means/boundaries smoothing?",
    "What is entropy-based (supervised) discretisation, and why does it need class labels?",
    "How do simple random, stratified, systematic, cluster and reservoir sampling work?",
    "What distinguishes lossless from lossy compression, and how does run-length / dictionary / Huffman coding compress?",
    "Why must scaling parameters be learned on the training split only?"
  ],

  mindmap: {
    label: "Data transformation",
    children: [
      { label: "Normalisation (scaling)", children: [
        { label: "min–max: (x − min)/(max − min) → [0,1]; to [a,b]: a + (b−a)·that" },
        { label: "z-score: (x − μ)/σ; mean 0, sd 1" },
        { label: "decimal scaling: x / 10^j with max|x/10^j| < 1" },
        { label: "robust: (x − median)/IQR" },
        { label: "fit on train, apply to test" }
      ]},
      { label: "Discretisation", children: [
        { label: "equal-width: width = (max − min)/k" },
        { label: "equal-frequency: same count per bin (quantiles)" },
        { label: "smoothing: bin means / medians / boundaries" },
        { label: "entropy-based (supervised): split minimising class entropy" },
        { label: "concept hierarchy: value → range → label" }
      ]},
      { label: "Sampling", children: [
        { label: "SRS with / without replacement" },
        { label: "stratified: proportional n_h = n·N_h/N" },
        { label: "systematic: every k-th, k = N/n" },
        { label: "cluster: sample whole groups" },
        { label: "reservoir: keep item i with prob k/i" },
        { label: "bootstrap: n draws with replacement" }
      ]},
      { label: "Compression", children: [
        { label: "lossless: RLE, LZ/dictionary, Huffman, entropy bound" },
        { label: "lossy: quantisation, PCA, JPEG" },
        { label: "ratio = original/compressed" },
        { label: "dimensionality reduction = compression of features" }
      ]},
      { label: "Other transforms", children: [
        { label: "log / Box-Cox for skew" },
        { label: "one-hot encoding of categoricals" },
        { label: "aggregation (daily → monthly)" }
      ]}
    ]
  },

  notes: [
    { cue: "Normalisation", items: [
      { t: "formula", x: "Min–max: x′ = (x − min)/(max − min) maps to [0, 1]; to a target range [a, b]: x′ = a + (b − a)(x − min)/(max − min). Z-score: x′ = (x − μ)/σ (sample or population σ as stated). Decimal scaling: x′ = x/10ʲ with the smallest j such that max |x′| < 1. Robust scaling: (x − median)/IQR, insensitive to outliers." },
      { t: "example", x: "Incomes 20, 35, 50, 80, 115 (k): min–max of 50 = (50 − 20)/(115 − 20) = 30/95 ≈ 0.316; to [−1, 1]: −1 + 2·0.316 = −0.368. Mean 60, population σ = √((1600 + 625 + 100 + 400 + 3025)/5) = √1150 ≈ 33.9; z of 80 = 20/33.9 ≈ 0.59. Decimal scaling: max |x| = 115 needs j = 3: 50 → 0.05." },
      { t: "trap", x: "Min–max is bounded but sensitive to outliers (a single extreme value squashes everything else); z-score is unbounded and preserves outliers' distance. Fit the scaler on the training data only and reuse its min/max or μ/σ on test data — recomputing on test data leaks information. Scaling does not change correlation or the shape of the distribution; log transforms do." }
    ]},
    { cue: "Discretisation (binning)", items: [
      { t: "def", x: "Equal-width binning with k bins: width w = (max − min)/k, bin i covers [min + (i−1)w, min + iw). Equal-frequency (equal-depth) binning: sort, then put ⌈n/k⌉ values in each bin so counts match (bins are quantile ranges). Smoothing by bin means replaces every value in a bin by the bin's mean; by bin boundaries, by the nearer of the bin's min and max." },
      { t: "example", x: "Values 3, 7, 8, 12, 15, 21, 24, 30, 31 (sorted, n = 9), k = 3. Equal-width: w = (31 − 3)/3 = 9.33: bins [3, 12.33) → {3, 7, 8, 12} (4 values), [12.33, 21.67) → {15, 21} (2), [21.67, 31] → {24, 30, 31} (3). Equal-frequency: {3, 7, 8}, {12, 15, 21}, {24, 30, 31}; smoothing by bin means gives 6, 16, 28.33; by boundaries, 7 → 8, 15 → 12, 30 → 31." },
      { t: "formula", x: "Entropy-based discretisation (supervised): for a candidate split T, the weighted class entropy E(T) = (n₁/n)·H(S₁) + (n₂/n)·H(S₂); choose the T that minimises it (maximises information gain); recurse until a stopping rule (MDL). Requires class labels, unlike equal-width/frequency. A concept hierarchy maps values upward: 23 → '20–29' → 'young'." },
      { t: "trap", x: "Equal-width bins can be empty or hugely unbalanced with skewed data; equal-frequency bins can split identical values across bins and have very unequal widths. Binning loses information but can tame outliers and non-linearity. The number of bins is a free parameter; Sturges' rule k ≈ 1 + log₂ n is a common default (n = 100 → 8)." }
    ]},
    { cue: "Sampling", items: [
      { t: "def", x: "Simple random sampling (SRS) gives every subset of size n the same probability; without replacement no item repeats, with replacement an item may appear several times (bootstrap uses n draws with replacement: an item is left out with probability (1 − 1/n)ⁿ ≈ 0.368). Stratified sampling splits the population into strata and samples each; proportional allocation takes n_h = n·N_h/N from stratum h. Systematic sampling takes every k-th item after a random start, k = N/n. Cluster sampling draws whole clusters (e.g. schools) and uses every member." },
      { t: "example", x: "Population 12,000 = 7,200 urban + 4,800 rural, sample 300 proportionally: urban 300·0.6 = 180, rural 120. Systematic with N = 12,000, n = 300: k = 40, random start in 1..40, then every 40th record. Reservoir sampling of k = 10 from a stream: keep the first 10; for item i > 10, keep it with probability 10/i, replacing a uniformly chosen reservoir slot — every item ends up in the reservoir with probability 10/n." },
      { t: "trap", x: "Stratified sampling reduces variance when strata are internally homogeneous; cluster sampling is cheaper but increases variance when clusters are homogeneous (design effect). Systematic sampling fails when the list has a period equal to k. Oversampling the minority class (or SMOTE) is a sampling fix for class imbalance; the test set must keep the natural distribution." }
    ]},
    { cue: "Compression", items: [
      { t: "def", x: "Lossless compression reconstructs the data exactly: run-length encoding (RLE) stores (value, count) pairs; dictionary methods (LZ77/LZW, zip) replace repeated substrings by references; Huffman coding gives shorter codes to frequent symbols, with average code length ≥ the entropy H = −Σ p log₂ p (Shannon bound) and < H + 1. Lossy compression discards detail: quantisation, JPEG/MP3, PCA with k components, downsampling. Compression ratio = original size / compressed size." },
      { t: "example", x: "RLE of AAAABBBCCDAAAA (14 symbols): (A,4)(B,3)(C,2)(D,1)(A,4) — 5 pairs; at 1 byte per symbol and 2 bytes per pair, 14 → 10 bytes, ratio 1.4. Huffman for probabilities 0.5, 0.25, 0.125, 0.125 gives lengths 1, 2, 3, 3: average 1.75 bits = the entropy, so it is optimal; fixed-length coding would need 2 bits per symbol." },
      { t: "trap", x: "RLE expands data with no runs (ABAB → (A,1)(B,1)(A,1)(B,1)). Compressing already-compressed or random data gains nothing (entropy is maximal). PCA with all components kept is lossless; dropping components is lossy. Sampling is a form of data reduction (fewer rows); dimensionality reduction keeps the rows and shrinks the columns." }
    ]}
  ],

  summary: "Scaling: min–max (x − min)/(max − min), to [a,b] via a + (b−a)·that; z-score (x − μ)/σ; decimal scaling x/10ʲ; robust (x − median)/IQR; fit on train only. Binning: equal-width w = (max − min)/k; equal-frequency = quantiles; smoothing by bin means/boundaries; entropy-based needs labels; Sturges k ≈ 1 + log₂ n. Sampling: SRS with/without replacement (bootstrap leaves out ≈ 36.8%); stratified proportional n_h = n·N_h/N; systematic k = N/n; cluster = whole groups; reservoir keeps item i with prob k/i. Compression: lossless (RLE pairs, dictionary, Huffman ≥ entropy) vs lossy (quantisation, PCA); ratio = original/compressed; RLE can expand run-free data.",

  examples: [
    { q: "Values 10, 18, 25, 40, 57. Min–max scale 25 to [0, 10]; z-score scale 40 using the population standard deviation (2 d.p.).",
      a: "Min–max: 10·(25 − 10)/(57 − 10) = 150/47 = 3.19. Mean = 150/5 = 30; deviations −20, −12, −5, 10, 27 → squares 400, 144, 25, 100, 729, sum 1398, σ = √279.6 = 16.72; z = 10/16.72 = 0.60." },
    { q: "Sort and bin 4, 9, 11, 13, 20, 22, 26, 35 into 4 equal-frequency bins and smooth by bin means; then into 2 equal-width bins and give the counts.",
      a: "Equal-frequency (2 per bin): {4, 9} → 6.5; {11, 13} → 12; {20, 22} → 21; {26, 35} → 30.5. Equal-width, w = (35 − 4)/2 = 15.5: [4, 19.5) holds 4, 9, 11, 13 (4 values); [19.5, 35] holds 20, 22, 26, 35 (4 values)." },
    { q: "A dataset has 9,000 rows: 6,300 class A, 2,250 class B, 450 class C. A proportional stratified sample of 600 is drawn. How many of class C? If instead SRS is used, what is the expected number of class C rows?",
      a: "Proportional: 600 × 450/9000 = 30. SRS expectation is the same, 600 × 0.05 = 30 — stratification fixes the count exactly rather than leaving it to chance." }
  ],

  videos: [
    { title: "NPTEL — Data Mining (Pabitra Mitra, IIT Kharagpur): data preprocessing week (cleaning, transformation, reduction)", url: "https://onlinecourses.nptel.ac.in/noc21_cs06/preview", note: "Normalisation, binning and sampling exactly as in Han & Kamber chapter 3." },
    { title: "NPTEL — Data Science for Engineers (IIT Madras): data preprocessing and scaling", url: "https://onlinecourses.nptel.ac.in/noc21_cs69/preview", note: "Hands-on scaling and sampling with code." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'data transformation: normalization, discretization, sampling, compression'." }
  ],

  flashcards: [
    { f: "Min–max normalisation to [0, 1]", b: "(x − min)/(max − min)" },
    { f: "Min–max to an arbitrary range [a, b]", b: "a + (b − a)(x − min)/(max − min)" },
    { f: "Z-score normalisation", b: "(x − μ)/σ → mean 0, standard deviation 1" },
    { f: "Decimal scaling", b: "x / 10ʲ, smallest j with max|x′| < 1" },
    { f: "Equal-width bin width", b: "(max − min)/k" },
    { f: "Equal-frequency binning", b: "sort; n/k values per bin (quantile boundaries)" },
    { f: "Smoothing by bin boundaries", b: "replace each value by the nearer bin endpoint (min or max of the bin)" },
    { f: "Entropy-based discretisation needs", b: "class labels — it picks the split minimising weighted class entropy" },
    { f: "Proportional stratified allocation", b: "n_h = n · N_h / N" },
    { f: "Reservoir sampling rule", b: "keep item i (i > k) with probability k/i, replacing a random slot" },
    { f: "Bootstrap: fraction of items never drawn", b: "(1 − 1/n)ⁿ ≈ 1/e ≈ 36.8 %" },
    { f: "Lossless vs lossy compression", b: "exact reconstruction (RLE, LZ, Huffman) vs approximate (quantisation, PCA, JPEG)" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s5t05-L1-1", level: 1, type: "nat", marks: 1, q: "Attribute values range from 200 to 1000. The min–max normalised value of 600 on [0, 1] is ______.", answer: 0.5, tol: 0.001,
      why: "(600 − 200)/(1000 − 200) = 400/800." },
    { id: "s5t05-L1-2", level: 1, type: "mcq", marks: 1, q: "Z-score normalisation transforms a value x to", options: ["log x", "x/10ʲ", "(x − min)/(max − min)", "(x − μ)/σ"], answer: 3,
      why: "Subtract the mean, divide by the standard deviation." },
    { id: "s5t05-L1-3", level: 1, type: "nat", marks: 1, q: "Values from 4 to 44 are split into 5 equal-width bins. The width of each bin is ______.", answer: 8, tol: 0.001,
      why: "(44 − 4)/5 = 8." },
    { id: "s5t05-L1-4", level: 1, type: "mcq", marks: 1, q: "Which compression method is lossy?", options: ["Run-length encoding", "JPEG image compression", "LZW (zip)", "Huffman coding"], answer: 1,
      why: "JPEG discards high-frequency detail; the other three reconstruct the input exactly." },
    { id: "s5t05-L1-5", level: 1, type: "nat", marks: 1, q: "A population of 5000 has 1500 members in stratum S. A proportional stratified sample of 400 includes ______ members of S.", answer: 120, tol: 0.001,
      why: "400 × 1500/5000 = 120." },

    // ---------- Level 2 (6) ----------
    { id: "s5t05-L2-1", level: 2, type: "nat", marks: 1, q: "A feature has mean 64 and standard deviation 8. The z-score of the value 52 is ______.", answer: -1.5, tol: 0.001,
      why: "(52 − 64)/8 = −1.5." },
    { id: "s5t05-L2-2", level: 2, type: "nat", marks: 1, q: "Attribute values range from 10 to 90. Min–max normalisation to the range [−1, 1] maps 30 to ______.", answer: -0.5, tol: 0.001,
      why: "−1 + 2·(30 − 10)/(90 − 10) = −1 + 0.5." },
    { id: "s5t05-L2-3", level: 2, type: "mcq", marks: 1, q: "The values 2, 3, 5, 9, 14, 20 are placed into 3 equal-frequency bins and smoothed by bin means. The value 9 becomes", options: ["17", "9", "7", "5"], answer: 2,
      why: "Bins {2, 3}, {5, 9}, {14, 20}; the middle bin's mean is 7." },
    { id: "s5t05-L2-4", level: 2, type: "mcq", marks: 1, q: "Systematic sampling of 50 items from a list of 2000 uses a sampling interval of", options: ["40", "100", "20", "50"], answer: 0,
      why: "k = N/n = 2000/50." },
    { id: "s5t05-L2-5", level: 2, type: "nat", marks: 1, q: "Decimal scaling is applied to an attribute whose largest absolute value is 7250. The value 145 becomes ______.", answer: 0.0145, tol: 0.0001,
      why: "j = 4 is the smallest with 7250/10ʲ < 1; 145/10⁴ = 0.0145." },
    { id: "s5t05-L2-6", level: 2, type: "msq", marks: 2, q: "Which statements about scaling are TRUE?", options: ["Min–max scaling is sensitive to outliers", "Z-score scaling guarantees values in [0, 1]", "The scaler's parameters should be computed on the training data only", "Scaling changes the Pearson correlation between two features"], answer: [0, 2],
      why: "Z-scores are unbounded; linear scaling leaves correlation unchanged." },

    // ---------- Level 3 (6) ----------
    { id: "s5t05-L3-1", level: 3, type: "nat", marks: 2, q: "Values 6, 10, 13, 17, 24. The z-score of 24 using the POPULATION standard deviation is ______. (2 decimal places)", answer: 1.62, tol: 0.02,
      why: "Mean 14; squared deviations 64, 16, 1, 9, 100 → 190/5 = 38, σ = 6.164; (24 − 14)/6.164 = 1.62." },
    { id: "s5t05-L3-2", level: 3, type: "mcq", marks: 2, q: "Values 1, 2, 4, 8, 16, 32, 64, 128 are binned into 2 EQUAL-WIDTH bins. The number of values in the first bin is", options: ["5", "6", "4", "7"], answer: 3,
      why: "Width (128 − 1)/2 = 63.5; the first bin [1, 64.5) holds everything up to 64 — seven values; only 128 is in the second." },
    { id: "s5t05-L3-3", level: 3, type: "nat", marks: 2, q: "Values 5, 8, 10, 14, 20, 22, 29, 31, 40 are binned into 3 equal-frequency bins and smoothed by bin BOUNDARIES. The smoothed value of 20 is ______.", answer: 22, tol: 0.001,
      why: "Bins {5, 8, 10}, {14, 20, 22}, {29, 31, 40}. In the middle bin the boundaries are 14 and 22; 20 is nearer to 22." },
    { id: "s5t05-L3-4", level: 3, type: "mcq", marks: 1, q: "Reservoir sampling of size k processes a stream. The i-th item (i > k) is retained with probability", options: ["1/k", "k/n where n is the final stream length", "k/i", "1/i"], answer: 2,
      why: "Keeping the i-th item with probability k/i, and evicting a uniformly random slot, is what makes the reservoir a uniform sample without knowing the stream length in advance." },
    { id: "s5t05-L3-5", level: 3, type: "nat", marks: 2, q: "Run-length encoding is applied to the 20-symbol string AAAAAAABBBBCCCCCCDDD, storing each run as a (symbol, count) pair of 2 bytes, with 1 byte per original symbol. The compression ratio (original/compressed) is ______.", answer: 2.5, tol: 0.01,
      why: "Runs: A7, B4, C6, D3 → 4 pairs = 8 bytes; 20/8 = 2.5." },
    { id: "s5t05-L3-6", level: 3, type: "msq", marks: 2, q: "Which statements about sampling are TRUE?", options: ["Stratified sampling guarantees representation of every stratum", "Cluster sampling draws whole groups and uses all their members", "Simple random sampling without replacement can select the same record twice", "In a bootstrap sample of size n, about 37% of the original records are absent"], answer: [0, 1, 3],
      why: "Without replacement, no record repeats." },

    // ---------- Level 4 (6) ----------
    { id: "s5t05-L4-1", level: 4, type: "nat", marks: 2, q: "A population has 3 strata of sizes 2400, 1800 and 800. A proportional stratified sample of 250 is drawn. The number sampled from the smallest stratum is ______.", answer: 40, tol: 0.001,
      why: "250 × 800/5000 = 40." },
    { id: "s5t05-L4-2", level: 4, type: "mcq", marks: 2, q: "Feature values 3, 5, 6, 9, 12 are min–max normalised to [0, 1]. A new test value 15 arrives and the training scaler is applied. Its scaled value is", options: ["1.0", "1.33", "0.83", "0.75"], answer: 1,
      why: "(15 − 3)/(12 − 3) = 12/9 = 1.33 — values outside the training range fall outside [0, 1], which is expected." },
    { id: "s5t05-L4-3", level: 4, type: "nat", marks: 2, q: "Symbols occur with probabilities 0.4, 0.3, 0.2, 0.1. A Huffman code assigns code lengths 1, 2, 3, 3. The average code length in bits per symbol is ______. (1 decimal place)", answer: 1.9, tol: 0.01,
      why: "0.4·1 + 0.3·2 + 0.2·3 + 0.1·3 = 0.4 + 0.6 + 0.6 + 0.3 = 1.9 (entropy ≈ 1.846)." },
    { id: "s5t05-L4-4", level: 4, type: "mcq", marks: 2, q: "Equal-frequency binning with k bins is applied to a heavily right-skewed attribute. Compared with equal-width binning, equal-frequency bins", options: ["have unequal widths but equal counts", "require class labels", "leave most high bins empty", "have equal widths and equal counts"], answer: 0,
      why: "Quantile boundaries adapt to density; equal-width is what leaves upper bins nearly empty on skewed data." },
    { id: "s5t05-L4-5", level: 4, type: "nat", marks: 2, q: "Values 2, 5, 9, 14, 18, 23, 27, 35 are placed into 3 EQUAL-WIDTH bins. The number of values in the middle bin is ______.", answer: 3, tol: 0.001,
      why: "Width (35 − 2)/3 = 11: bins [2, 13), [13, 24), [24, 35]. The middle bin holds 14, 18, 23." },
    { id: "s5t05-L4-6", level: 4, type: "msq", marks: 2, q: "Which statements about compression are TRUE?", options: ["Run-length encoding can make data larger", "Huffman coding never beats the entropy bound on average code length", "Keeping all principal components in PCA is lossless", "Compressing an already-zipped file halves its size again"], answer: [0, 1, 2],
      why: "Compressed data is near-random (maximal entropy), so a second pass gains nothing." },

    // ---------- Level 5 boss (7) ----------
    { id: "s5t05-L5-1", level: 5, type: "nat", marks: 1, q: "Attribute values range from 15 to 65. The min–max normalised value (on [0, 1]) of 25 is ______.", answer: 0.2, tol: 0.001,
      why: "(25 − 15)/(65 − 15) = 10/50." },
    { id: "s5t05-L5-2", level: 5, type: "mcq", marks: 1, q: "Which transformation requires class labels?", options: ["Decimal scaling", "Equal-width binning", "Z-score normalisation", "Entropy-based discretisation"], answer: 3,
      why: "It chooses split points that reduce class entropy." },
    { id: "s5t05-L5-3", level: 5, type: "nat", marks: 2, q: "A feature has mean 250 and standard deviation 40. After z-score normalisation, a value with z = 2.25 corresponds to the original value ______.", answer: 340, tol: 0.001,
      why: "x = μ + zσ = 250 + 90." },
    { id: "s5t05-L5-4", level: 5, type: "mcq", marks: 2, q: "Values 7, 9, 15, 18, 26, 33, 41, 50 are placed into 4 equal-frequency bins and smoothed by bin means. The sum of the four bin means is", options: ["24.9", "99.5", "62", "49.5"], answer: 1,
      why: "Bins {7, 9}, {15, 18}, {26, 33}, {41, 50}: means 8, 16.5, 29.5, 45.5; sum 99.5." },
    { id: "s5t05-L5-5", level: 5, type: "nat", marks: 2, q: "A stream of 2000 items is processed by reservoir sampling with k = 50. The probability that the 1200th item is in the final reservoir is ______. (3 decimal places)", answer: 0.025, tol: 0.001,
      why: "Every item ends up in the reservoir with probability k/n = 50/2000." },
    { id: "s5t05-L5-6", level: 5, type: "mcq", marks: 2, q: "A 1 MB file compresses to 250 KB with method X (lossless) and to 100 KB with method Y (lossy). Which statement is TRUE?", options: ["X has ratio 0.25", "Both can be decompressed to the original file", "X has ratio 4 and the original can be recovered exactly; Y has ratio 10 but not", "Y is always preferable because its ratio is higher"], answer: 2,
      why: "Ratio = original/compressed; only lossless methods guarantee exact recovery." },
    { id: "s5t05-L5-7", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Systematic sampling can be biased when the list has a periodic pattern", "Proportional stratified sampling and SRS have the same expected count per stratum", "Equal-width binning can produce empty bins", "Z-score normalisation bounds every value within [−3, 3]"], answer: [0, 1, 2],
      why: "Z-scores can be arbitrarily large for outliers." }
  ]
};
