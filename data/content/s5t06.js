// Topic pack: s5t06 Data warehousing: multidimensional schemas, concept hierarchies, measures  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s5t06"] = {
  id: "s5t06",
  title: "Data warehousing: multidimensional schemas, concept hierarchies, measures",
  whyItMatters: "The warehousing part of the syllabus is vocabulary plus a little counting: star vs snowflake vs fact constellation, fact and dimension tables, concept hierarchies, the OLAP operations (roll-up, drill-down, slice, dice, pivot), distributive/algebraic/holistic measures, and how many cuboids a data cube has. One 1-mark question most years — cheap marks if the definitions are exact.",

  surveyQuestions: [
    "How does a data warehouse differ from an operational (OLTP) database?",
    "What are fact tables, dimension tables and measures, and what distinguishes star, snowflake and fact-constellation schemas?",
    "What is a concept hierarchy, and how do roll-up and drill-down move along it?",
    "What do slice, dice and pivot do to a cube?",
    "What makes a measure distributive, algebraic or holistic, and why does it matter for cube computation?",
    "How many cuboids does a cube with n dimensions (each with L_i hierarchy levels) have?"
  ],

  mindmap: {
    label: "Data warehousing",
    children: [
      { label: "Warehouse vs OLTP", children: [
        { label: "subject-oriented, integrated, time-variant, non-volatile" },
        { label: "OLAP: read-heavy, aggregates, historical" },
        { label: "OLTP: short updates, normalised, current" },
        { label: "ETL: extract, transform, load" }
      ]},
      { label: "Schemas", children: [
        { label: "fact table: FKs to dimensions + measures" },
        { label: "dimension table: descriptive attributes" },
        { label: "star: one fact, denormalised dimensions" },
        { label: "snowflake: normalised dimensions (sub-tables)" },
        { label: "fact constellation (galaxy): several facts share dimensions" }
      ]},
      { label: "Concept hierarchies", children: [
        { label: "day < month < quarter < year" },
        { label: "city < state < country" },
        { label: "lattice when partial order (day < week, day < month)" },
        { label: "roll-up = climb up; drill-down = step down" }
      ]},
      { label: "OLAP operations", children: [
        { label: "roll-up: aggregate (dimension reduction or climb)" },
        { label: "drill-down: finer level / add dimension" },
        { label: "slice: fix one dimension value" },
        { label: "dice: select ranges on ≥ 2 dimensions" },
        { label: "pivot: rotate axes" },
        { label: "drill-across: across fact tables" }
      ]},
      { label: "Measures", children: [
        { label: "distributive: SUM, COUNT, MIN, MAX" },
        { label: "algebraic: AVG = SUM/COUNT, STDDEV (bounded sub-aggregates)" },
        { label: "holistic: MEDIAN, MODE, RANK" }
      ]},
      { label: "Data cube", children: [
        { label: "n dimensions, no hierarchies: 2ⁿ cuboids" },
        { label: "with hierarchies: Π (L_i + 1)" },
        { label: "apex cuboid (all) vs base cuboid" },
        { label: "ROLAP / MOLAP / HOLAP" }
      ]}
    ]
  },

  notes: [
    { cue: "Warehouse basics", items: [
      { t: "def", x: "A data warehouse (Inmon) is a subject-oriented, integrated, time-variant, non-volatile collection of data for decision support. It is loaded by ETL (extract, transform, load) from operational sources and queried by OLAP tools. OLTP systems handle many short update transactions on current, normalised data; OLAP handles few long read queries over historical, denormalised, aggregated data. A data mart is a departmental subset of the warehouse." },
      { t: "trap", x: "'Non-volatile' means data is loaded and refreshed in batches, not updated transaction by transaction. 'Time-variant' means every record carries a time dimension and history is kept. A warehouse is denormalised on purpose (fewer joins for aggregates), which is the opposite of what the normalisation topic teaches for OLTP." }
    ]},
    { cue: "Multidimensional schemas", items: [
      { t: "def", x: "A FACT table holds the measures (numeric facts: sales amount, units) plus foreign keys to the dimension tables; its primary key is the set of those foreign keys. A DIMENSION table holds descriptive attributes of one perspective (time, product, store, customer). STAR schema: one fact table in the centre, each dimension a single denormalised table. SNOWFLAKE: dimension tables are normalised into sub-dimension tables (product → category → department). FACT CONSTELLATION (galaxy): several fact tables share dimension tables." },
      { t: "example", x: "Sales warehouse: fact Sales(time_key, item_key, branch_key, location_key, units_sold, rupees_sold) with four dimensions; this is a star. If Location is split into Location(location_key, street, city_key) and City(city_key, city, state, country), it becomes a snowflake. Adding a second fact table Shipping(time_key, item_key, shipper_key, from_location, to_location, cost) that reuses Time, Item and Location gives a fact constellation." },
      { t: "trap", x: "Snowflake saves space and removes redundancy in dimensions but costs extra joins; star is faster for queries and is the usual choice. The fact table is by far the largest table; dimension tables are small. A measure lives in the fact table, never in a dimension table. The grain of the fact table (one row per sale? per day per store?) determines what can be analysed." }
    ]},
    { cue: "Concept hierarchies and OLAP operations", items: [
      { t: "def", x: "A concept hierarchy orders the values of a dimension from specific to general: day < month < quarter < year; street < city < state < country. When the order is only partial (day < week and day < month, but week and month are incomparable) it forms a lattice. Hierarchies can be schema-defined (city, state columns), set-grouping (price ranges: cheap, moderate, expensive) or operation-derived." },
      { t: "formula", x: "ROLL-UP: climb one level in a hierarchy (city → country) or remove a dimension entirely, aggregating the measure. DRILL-DOWN: the reverse, to finer detail or adding a dimension. SLICE: select a single value on one dimension (time = Q1), producing a sub-cube of one fewer dimension. DICE: select a sub-cube by ranges on two or more dimensions (time ∈ {Q1, Q2} and location ∈ {Delhi, Pune}). PIVOT (rotate): swap the axes of the presentation without changing the data. DRILL-ACROSS: query several fact tables; DRILL-THROUGH: down to the source records." },
      { t: "example", x: "A cube Sales[time, item, location]. Rolling up location from city to country and summing units is roll-up; asking for Q2 only is a slice (cube becomes [item, location] for Q2); asking for Q1–Q2 and items in {TV, Laptop} is a dice; showing items as rows and quarters as columns instead of the reverse is a pivot; going from year to quarter is drill-down." }
    ]},
    { cue: "Measures and cube size", items: [
      { t: "def", x: "A measure is DISTRIBUTIVE if the aggregate over a set can be computed from aggregates of its partition using the same function: SUM, COUNT, MIN, MAX (SUM of SUMs). ALGEBRAIC if it can be computed from a bounded number of distributive sub-aggregates: AVG = SUM/COUNT, standard deviation (needs Σx, Σx², n), min_N, max_N. HOLISTIC if no constant-size summary suffices: MEDIAN, MODE, RANK, DISTINCT-COUNT. Distributive and algebraic measures can be rolled up from a lower cuboid; holistic measures must be recomputed from the base data." },
      { t: "formula", x: "Number of cuboids: for n dimensions without hierarchies, every subset of dimensions is a cuboid: 2ⁿ (including the apex 'all' cuboid and the base cuboid). With dimension i having L_i hierarchy levels (not counting 'all'), the count is Π (L_i + 1). Example: 3 dimensions with 4, 2 and 3 levels: 5 × 3 × 4 = 60 cuboids. A cube with 10 dimensions and no hierarchies has 1024 cuboids." },
      { t: "example", x: "Time has 4 levels (day, month, quarter, year), Item 3 (item, category, department), Location 2 (city, country): (4+1)(3+1)(2+1) = 60 cuboids. Full materialisation stores all 60; partial materialisation picks the most useful (iceberg cubes keep only cells above a support threshold). ROLAP stores the cube in relational tables, MOLAP in multidimensional arrays, HOLAP mixes them." },
      { t: "trap", x: "COUNT is distributive but COUNT(DISTINCT) is holistic. AVG cannot be rolled up by averaging averages — carry SUM and COUNT. MAX is distributive even though it is not additive. The apex cuboid has exactly one cell (the grand total); the base cuboid has the most cells." }
    ]}
  ],

  summary: "Warehouse: subject-oriented, integrated, time-variant, non-volatile; OLAP (reads, history, denormalised) vs OLTP (short updates, normalised). Fact table = FKs + measures, keyed by the FKs; dimension tables descriptive. Star: one fact, denormalised dimensions; snowflake: normalised dimensions; fact constellation: shared dimensions across facts. Concept hierarchy: specific → general (lattice if partial). Roll-up climbs/aggregates; drill-down refines; slice fixes one dimension; dice selects ranges on ≥ 2; pivot rotates. Measures: distributive (SUM, COUNT, MIN, MAX), algebraic (AVG, STDDEV from bounded sub-aggregates), holistic (MEDIAN, MODE, COUNT DISTINCT). Cuboids: 2ⁿ, or Π (L_i + 1) with hierarchies.",

  examples: [
    { q: "A cube has dimensions Time (day, month, year), Product (product, brand), Store (store, city, region), Customer (no hierarchy, one level). How many cuboids?",
      a: "Levels 3, 2, 3, 1 → (3+1)(2+1)(3+1)(1+1) = 4 × 3 × 4 × 2 = 96." },
    { q: "Classify: total revenue, average basket size, number of distinct customers, maximum single sale, 90th-percentile delivery time.",
      a: "Total revenue SUM → distributive; average basket size AVG → algebraic; distinct customers COUNT DISTINCT → holistic; maximum sale MAX → distributive; 90th percentile → holistic." },
    { q: "Starting from the cube Sales[quarter, city, category], name the operation: (i) totals per country; (ii) only category = 'Books'; (iii) quarters Q3–Q4 for cities Mumbai and Chennai; (iv) months instead of quarters.",
      a: "(i) roll-up (city → country); (ii) slice; (iii) dice; (iv) drill-down." }
  ],

  videos: [
    { title: "NPTEL — Data Mining (Pabitra Mitra, IIT Kharagpur): data warehousing and OLAP week", url: "https://onlinecourses.nptel.ac.in/noc21_cs06/preview", note: "Schemas, cube operations and measure types from Han & Kamber chapter 4." },
    { title: "Stanford (edX) — Databases: OLAP and Recursion (Jennifer Widom)", url: "https://www.edx.org/course/olap-and-recursion", note: "Star schemas, the data cube and OLAP operations in SQL (CUBE, ROLLUP)." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'data warehouse modelling: schema for multidimensional data models, concept hierarchies, measures'." }
  ],

  flashcards: [
    { f: "Four properties of a data warehouse (Inmon)", b: "subject-oriented, integrated, time-variant, non-volatile" },
    { f: "Fact table contains", b: "foreign keys to dimensions + numeric measures; PK = the set of FKs" },
    { f: "Star vs snowflake schema", b: "denormalised single-table dimensions vs normalised dimension sub-tables" },
    { f: "Fact constellation (galaxy)", b: "multiple fact tables sharing dimension tables" },
    { f: "Concept hierarchy", b: "ordering of a dimension's values from specific to general (day < month < year)" },
    { f: "Roll-up / drill-down", b: "climb up (aggregate) / step down (refine) a hierarchy, or drop/add a dimension" },
    { f: "Slice vs dice", b: "fix one value on one dimension vs select ranges on two or more dimensions" },
    { f: "Pivot", b: "rotate the presentation axes; data unchanged" },
    { f: "Distributive measures", b: "SUM, COUNT, MIN, MAX — aggregate of parts with the same function" },
    { f: "Algebraic measures", b: "AVG, STDDEV — computed from a bounded number of distributive sub-aggregates" },
    { f: "Holistic measures", b: "MEDIAN, MODE, RANK, COUNT DISTINCT — need the whole data" },
    { f: "Number of cuboids", b: "2ⁿ without hierarchies; Π (L_i + 1) with L_i levels per dimension" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s5t06-L1-1", level: 1, type: "mcq", marks: 1, q: "In a star schema, the fact table's primary key is typically", options: ["the measure columns", "the time dimension alone", "a single surrogate attribute chosen by the DBA", "the set of foreign keys to the dimension tables"], answer: 3,
      why: "A fact row is identified by the combination of dimension keys at the table's grain." },
    { id: "s5t06-L1-2", level: 1, type: "nat", marks: 1, q: "A data cube has 5 dimensions with no concept hierarchies. The number of cuboids is ______.", answer: 32, tol: 0.001,
      why: "2⁵ = 32, including the apex and base cuboids." },
    { id: "s5t06-L1-3", level: 1, type: "mcq", marks: 1, q: "Which OLAP operation selects a single value of one dimension, reducing the cube by one dimension?", options: ["Slice", "Pivot", "Roll-up", "Dice"], answer: 0,
      why: "Slice fixes one dimension; dice selects ranges on several." },
    { id: "s5t06-L1-4", level: 1, type: "mcq", marks: 1, q: "Which measure is holistic?", options: ["AVG", "MEDIAN", "MAX", "SUM"], answer: 1,
      why: "No bounded summary of sub-groups determines the median." },
    { id: "s5t06-L1-5", level: 1, type: "mcq", marks: 1, q: "A snowflake schema differs from a star schema in that its", options: ["fact table is normalised", "fact table has no foreign keys", "dimension tables are normalised into sub-tables", "measures are stored in dimension tables"], answer: 2,
      why: "Dimensions are split into hierarchy levels as separate tables." },

    // ---------- Level 2 (6) ----------
    { id: "s5t06-L2-1", level: 2, type: "nat", marks: 1, q: "A cube has 3 dimensions with 2, 3 and 1 hierarchy levels respectively (not counting 'all'). The number of cuboids is ______.", answer: 24, tol: 0.001,
      why: "(2+1)(3+1)(1+1) = 3 × 4 × 2 = 24." },
    { id: "s5t06-L2-2", level: 2, type: "mcq", marks: 1, q: "Moving from sales by city to sales by country is", options: ["slice", "roll-up", "drill-down", "pivot"], answer: 1,
      why: "Climbing the location hierarchy aggregates the measure." },
    { id: "s5t06-L2-3", level: 2, type: "mcq", marks: 1, q: "AVG is classified as an algebraic measure because", options: ["it is additive over partitions", "it is the same as MEDIAN", "it requires scanning all base data", "it can be computed from SUM and COUNT, two distributive sub-aggregates"], answer: 3,
      why: "Carrying (SUM, COUNT) per cell allows AVG at any higher cuboid." },
    { id: "s5t06-L2-4", level: 2, type: "mcq", marks: 1, q: "Selecting (quarter ∈ {Q1, Q2}) AND (region ∈ {North, South}) from a sales cube is", options: ["dice", "drill-across", "slice", "roll-up"], answer: 0,
      why: "Ranges on two dimensions define a sub-cube: dice." },
    { id: "s5t06-L2-5", level: 2, type: "nat", marks: 1, q: "A fact constellation has 2 fact tables sharing 3 dimension tables, plus 1 dimension used by only the first fact and 2 used by only the second. The total number of tables is ______.", answer: 8, tol: 0.001,
      why: "2 facts + 3 shared + 1 + 2 = 8." },
    { id: "s5t06-L2-6", level: 2, type: "msq", marks: 2, q: "Which are characteristics of a data warehouse rather than an OLTP database?", options: ["Non-volatile, batch-loaded data", "Many short update transactions per second", "Highly normalised schemas to avoid update anomalies", "Denormalised schemas optimised for aggregation"], answer: [0, 3],
      why: "Short update transactions and heavy normalisation are OLTP characteristics." },

    // ---------- Level 3 (6) ----------
    { id: "s5t06-L3-1", level: 3, type: "nat", marks: 2, q: "Dimensions: Time with levels day, week, month, quarter, year arranged as day < week and day < month < quarter < year (a lattice — count the levels, 5); Product with 3 levels; Supplier with 2 levels. Using Π (L_i + 1), the number of cuboids is ______.", answer: 72, tol: 0.001,
      why: "(5+1)(3+1)(2+1) = 6 × 4 × 3 = 72." },
    { id: "s5t06-L3-2", level: 3, type: "mcq", marks: 2, q: "Which set contains ONLY distributive measures?", options: ["COUNT, MEDIAN, MIN", "MAX, MODE, SUM", "SUM, COUNT, MIN, MAX", "SUM, AVG, MAX"], answer: 2,
      why: "AVG is algebraic; MEDIAN and MODE are holistic." },
    { id: "s5t06-L3-3", level: 3, type: "mcq", marks: 1, q: "A sales cube is displayed with products as rows and months as columns. Redisplaying it with months as rows and products as columns is", options: ["roll-up", "pivot", "dice", "drill-down"], answer: 1,
      why: "Only the orientation changes." },
    { id: "s5t06-L3-4", level: 3, type: "nat", marks: 2, q: "A base cuboid has 3 dimensions with 100, 50 and 20 distinct values at the finest level. The MAXIMUM number of cells in the base cuboid is ______.", answer: 100000, tol: 0.001,
      why: "100 × 50 × 20 = 100,000 (the apex cuboid has one cell)." },
    { id: "s5t06-L3-5", level: 3, type: "mcq", marks: 2, q: "A warehouse stores one value per city for a measure. Rolling up city → country is correct from the stored per-city values alone for", options: ["MAX", "MEDIAN", "COUNT DISTINCT", "AVG"], answer: 0,
      why: "MAX is distributive (max of maxima); MEDIAN and COUNT DISTINCT are holistic, and AVG needs SUM and COUNT, not the average alone." },
    { id: "s5t06-L3-6", level: 3, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["COUNT DISTINCT is a holistic measure", "Standard deviation is algebraic (computable from n, Σx, Σx²)", "MAX is not distributive because it is not additive", "The apex cuboid contains a single cell"], answer: [0, 1, 3],
      why: "Distributive means 'computable from the same function applied to partitions', which MAX satisfies; additivity is not required." },

    // ---------- Level 4 (6) ----------
    { id: "s5t06-L4-1", level: 4, type: "nat", marks: 2, q: "A cube has n dimensions, none with hierarchies, and exactly 256 cuboids. n = ______.", answer: 8, tol: 0.001,
      why: "Each of the n dimensions is either included or rolled up to all: 2ⁿ = 256 ⇒ n = 8." },
    { id: "s5t06-L4-2", level: 4, type: "mcq", marks: 2, q: "A star schema has fact table Sales and dimensions Date, Store, Product, each with 3 hierarchy levels stored as columns of the single dimension table. Converting to a snowflake schema would", options: ["add a second fact table", "remove the hierarchy levels", "merge the dimensions into the fact table", "split each dimension into up to 3 linked tables, reducing redundancy but adding joins"], answer: 3,
      why: "Snowflaking normalises the hierarchy levels into separate tables." },
    { id: "s5t06-L4-3", level: 4, type: "mcq", marks: 2, q: "Starting from Sales[year, country, department], an analyst asks for Sales[quarter, country, department]. This is", options: ["drill-down on time", "slice on time", "dice", "roll-up on time"], answer: 0,
      why: "Year → quarter moves to finer granularity." },
    { id: "s5t06-L4-4", level: 4, type: "nat", marks: 2, q: "Dimensions and levels: A has 2 levels, B has 5 levels, C has 1 level, D has 3 levels. The number of cuboids that include ALL four dimensions at some non-'all' level is ______.", answer: 30, tol: 0.001,
      why: "Exclude the 'all' choice for each dimension: 2 × 5 × 1 × 3 = 30." },
    { id: "s5t06-L4-5", level: 4, type: "mcq", marks: 2, q: "Which operation is NOT a standard OLAP cube operation?", options: ["Dice", "Pivot", "Normalise", "Roll-up"], answer: 2,
      why: "Normalisation is a schema-design step, not a cube navigation." },
    { id: "s5t06-L4-6", level: 4, type: "msq", marks: 2, q: "Which statements about schemas are TRUE?", options: ["In a star schema the fact table is usually the largest table", "A measure belongs in a dimension table", "A fact constellation has exactly one fact table", "Dimension tables hold the numeric measures"], answer: [0],
      why: "Measures live in the fact table; a fact constellation has several fact tables; dimension tables are descriptive." },

    // ---------- Level 5 boss (7) ----------
    { id: "s5t06-L5-1", level: 5, type: "nat", marks: 1, q: "A cube has 4 dimensions with 3, 2, 2 and 2 hierarchy levels. The number of cuboids is ______.", answer: 108, tol: 0.001,
      why: "(3+1)(2+1)(2+1)(2+1) = 4 × 3 × 3 × 3 = 108." },
    { id: "s5t06-L5-2", level: 5, type: "mcq", marks: 1, q: "Which property of a data warehouse means that every record is tagged with a point in time, so that past periods can be analysed?", options: ["subject-oriented", "time-variant", "integrated", "non-volatile"], answer: 1,
      why: "Non-volatile is about not being updated transactionally; time-variant is about carrying time and history." },
    { id: "s5t06-L5-3", level: 5, type: "mcq", marks: 2, q: "Which measure is ALGEBRAIC (computable from a bounded number of distributive sub-aggregates)?", options: ["MEDIAN", "variance", "COUNT DISTINCT", "RANK"], answer: 1,
      why: "Variance follows from n, Σx and Σx²; the other three are holistic." },
    { id: "s5t06-L5-4", level: 5, type: "nat", marks: 2, q: "A base cuboid Sales[item, city, month] has 200 items, 30 cities and 24 months. Rolling up city → country (5 countries) and month → year (2 years), the number of cells in the resulting cuboid is at most ______.", answer: 2000, tol: 0.001,
      why: "200 × 5 × 2 = 2000." },
    { id: "s5t06-L5-5", level: 5, type: "mcq", marks: 2, q: "From the cube Sales[quarter, city, category], the query 'total sales of category Electronics in Q3, broken down by city' corresponds to", options: ["two slices (category = Electronics, quarter = Q3)", "a roll-up on city", "a pivot", "a drill-down on category"], answer: 0,
      why: "Fixing one value on each of two dimensions is slicing twice (equivalently a dice with single values)." },
    { id: "s5t06-L5-6", level: 5, type: "nat", marks: 2, q: "Product hierarchy: product < brand < category, with 500 products, 40 brands, 8 categories. Time hierarchy: month < year, 36 months, 3 years. The number of cells in the cuboid [brand, year] is at most ______.", answer: 120, tol: 0.001,
      why: "One cell per (brand, year) pair: 40 brands × 3 years = 120." },
    { id: "s5t06-L5-7", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Roll-up can be performed by removing a dimension entirely", "A dice operation can reduce the number of dimensions of the cube", "A concept hierarchy may form a lattice when its order is only partial", "Drill-down decreases the number of cells in the cube"], answer: [0, 2],
      why: "Dice keeps all dimensions (slice is the one that removes one); drill-down refines, so the cell count grows." }
  ]
};
