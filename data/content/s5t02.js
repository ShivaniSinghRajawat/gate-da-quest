// Topic pack: s5t02 SQL and integrity constraints  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s5t02"] = {
  id: "s5t02",
  title: "SQL and integrity constraints",
  whyItMatters: "GATE DA prints a 4–8 row table and a query and asks for the number of rows returned, or which query is equivalent. The traps are always the same: SQL keeps duplicates unless DISTINCT, NULL is neither equal nor unequal to anything, GROUP BY + HAVING filters groups, NOT IN with a NULL returns nothing, and ON DELETE CASCADE/SET NULL decide what survives a delete.",

  surveyQuestions: [
    "In what order are FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY evaluated, and which can use aggregates?",
    "How do NULLs behave in comparisons, in COUNT(*) vs COUNT(col), in NOT IN, and in GROUP BY?",
    "What is the difference between IN, EXISTS, ANY/SOME and ALL, and between a correlated and an uncorrelated subquery?",
    "What are the join types and how many rows does each return on a small instance?",
    "How do PRIMARY KEY, UNIQUE, FOREIGN KEY, CHECK and NOT NULL differ, and what do ON DELETE CASCADE / SET NULL / NO ACTION do?",
    "When does a query need DISTINCT, and why does GROUP BY not need it?"
  ],

  mindmap: {
    label: "SQL",
    children: [
      { label: "Query structure", children: [
        { label: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY" },
        { label: "SQL tables are bags: duplicates kept unless DISTINCT" },
        { label: "WHERE filters rows (no aggregates); HAVING filters groups" },
        { label: "ORDER BY ASC default; LIMIT" }
      ]},
      { label: "NULL", children: [
        { label: "NULL = NULL is UNKNOWN; use IS NULL" },
        { label: "WHERE keeps only TRUE rows" },
        { label: "COUNT(*) counts rows; COUNT(col) skips NULL" },
        { label: "SUM/AVG/MAX ignore NULL; AVG of all-NULL is NULL" },
        { label: "NOT IN (… NULL …) returns no rows" },
        { label: "GROUP BY puts all NULLs in one group" }
      ]},
      { label: "Subqueries", children: [
        { label: "IN / NOT IN; EXISTS / NOT EXISTS" },
        { label: "= ANY ≡ IN; > ALL ≡ greater than max" },
        { label: "correlated: inner refers to outer row" },
        { label: "scalar subquery must return one value" }
      ]},
      { label: "Joins", children: [
        { label: "INNER: matches only" },
        { label: "LEFT/RIGHT/FULL OUTER: keep unmatched with NULL" },
        { label: "NATURAL JOIN: common column names once" },
        { label: "CROSS JOIN = product; self join via aliases" }
      ]},
      { label: "Constraints", children: [
        { label: "PRIMARY KEY = UNIQUE + NOT NULL" },
        { label: "UNIQUE allows NULLs (usually multiple)" },
        { label: "FOREIGN KEY: value must exist or be NULL" },
        { label: "ON DELETE CASCADE / SET NULL / NO ACTION (RESTRICT)" },
        { label: "CHECK; assertions; triggers" }
      ]},
      { label: "Set ops", children: [
        { label: "UNION removes duplicates; UNION ALL keeps" },
        { label: "INTERSECT, EXCEPT (set semantics)" }
      ]}
    ]
  },

  notes: [
    { cue: "Evaluation order and duplicates", items: [
      { t: "def", x: "Logical evaluation order: FROM (joins, products) → WHERE (row filter, no aggregates allowed) → GROUP BY (one row per group) → HAVING (group filter, aggregates allowed) → SELECT (expressions, DISTINCT) → ORDER BY. A column in SELECT with GROUP BY must be grouped or aggregated. Without GROUP BY, an aggregate collapses the whole result to one row." },
      { t: "trap", x: "SQL relations are multisets: SELECT dept FROM Emp returns one row per employee, duplicates included; SELECT DISTINCT dept returns each department once. GROUP BY dept also returns each department once (and allows COUNT etc.). UNION removes duplicates; UNION ALL keeps them. A subquery with IN does not multiply rows; a join does." },
      { t: "example", x: "Sales(item, qty): (pen, 5), (pen, 3), (ink, 4), (ink, NULL), (pad, 2). SELECT item FROM Sales → 5 rows; SELECT DISTINCT item → 3; SELECT item, SUM(qty) FROM Sales GROUP BY item HAVING SUM(qty) > 3 → pen (8) and ink (4): 2 rows; SELECT COUNT(*), COUNT(qty) → 5, 4; SELECT AVG(qty) → 14/4 = 3.5 (NULL skipped)." }
    ]},
    { cue: "NULL semantics", items: [
      { t: "formula", x: "Any comparison with NULL (=, <>, <, >) yields UNKNOWN; WHERE keeps a row only when the condition is TRUE, so WHERE x = NULL and WHERE x <> NULL both return nothing — use IS NULL / IS NOT NULL. Three-valued logic: TRUE AND UNKNOWN = UNKNOWN, FALSE AND UNKNOWN = FALSE, TRUE OR UNKNOWN = TRUE, NOT UNKNOWN = UNKNOWN." },
      { t: "trap", x: "x NOT IN (1, 2, NULL) is x ≠ 1 AND x ≠ 2 AND x ≠ NULL = UNKNOWN for every x, so the query returns NO rows. NOT EXISTS does not have this problem. COUNT(*) counts every row; COUNT(col) and COUNT(DISTINCT col) skip NULLs; SUM, AVG, MIN, MAX ignore NULLs; the aggregate of an empty set is NULL except COUNT, which is 0. In GROUP BY, all NULLs form one group; in ORDER BY, NULLs sort together (first or last depends on the system)." },
      { t: "example", x: "Marks(sid, m): (1, 70), (2, NULL), (3, 50), (4, NULL), (5, 90). SELECT COUNT(*) → 5; COUNT(m) → 3; AVG(m) → 70; rows WHERE m > 60 → 2 (sids 1, 5); rows WHERE NOT (m > 60) → 1 (sid 3 only: UNKNOWN rows are dropped); rows WHERE m IS NULL → 2." }
    ]},
    { cue: "Subqueries and joins", items: [
      { t: "def", x: "x IN (subquery) ≡ x = ANY (subquery); x > ALL (subquery) means x exceeds every value (true if the subquery is empty); x > ANY means x exceeds at least one (false if empty). EXISTS (subquery) is true if the subquery returns any row; it is the usual way to write a correlated test. A correlated subquery references a column of the outer query and is re-evaluated per outer row." },
      { t: "example", x: "Emp(eid, dept, sal): (1, A, 50), (2, A, 70), (3, B, 60), (4, B, 60), (5, C, 40). 'Employees earning more than every employee of dept C': WHERE sal > ALL (SELECT sal FROM Emp WHERE dept = 'C') → 4 rows (sal > 40). 'Employees earning the maximum of their own department' (correlated): WHERE sal = (SELECT MAX(sal) FROM Emp e2 WHERE e2.dept = e1.dept) → eids 2, 3, 4, 5 (4 rows; eid 5 is the only — hence top — earner of C). 'Departments with more than one employee': GROUP BY dept HAVING COUNT(*) > 1 → A, B." },
      { t: "formula", x: "Joins: INNER JOIN returns matching pairs only; LEFT JOIN additionally keeps every left row with NULLs on the right; RIGHT JOIN the mirror; FULL OUTER JOIN both. NATURAL JOIN joins on all same-named columns and shows them once; JOIN … USING (col) likewise; JOIN … ON cond shows both copies. A self join needs aliases: FROM Emp e1 JOIN Emp e2 ON e1.mgr = e2.eid. Row counts: |A LEFT JOIN B| = |A ⋈ B| + (unmatched rows of A)." },
      { t: "trap", x: "SELECT * FROM A, B WHERE A.x = B.x is the inner join (same count); forgetting the WHERE gives |A|·|B| rows. COUNT with a LEFT JOIN: COUNT(*) counts the NULL-padded rows, COUNT(B.col) does not. A WHERE condition on the right table of a LEFT JOIN turns it into an inner join (NULLs fail the test); put that condition in ON to keep the outer semantics." }
    ]},
    { cue: "Integrity constraints", items: [
      { t: "def", x: "PRIMARY KEY = UNIQUE + NOT NULL, one per table. UNIQUE allows NULLs (and in most systems several NULLs, since NULL ≠ NULL). FOREIGN KEY (c) REFERENCES T(k): every non-NULL c value must exist in T.k, and k must be a primary key or UNIQUE in T. CHECK (cond) rejects rows where the condition is FALSE (UNKNOWN passes!). NOT NULL forbids NULL." },
      { t: "formula", x: "Referential actions on deleting a referenced row: ON DELETE CASCADE deletes the referencing rows too (recursively); ON DELETE SET NULL sets the foreign key to NULL (requires it to be nullable); NO ACTION / RESTRICT (the default) rejects the delete if referencing rows exist. ON UPDATE works the same way for key changes. Inserting a referencing row with a non-existent key value is always rejected." },
      { t: "example", x: "Dept(d) has rows 10, 20, 30; Emp(e, d) rows (1, 10), (2, 10), (3, 20), (4, NULL) with Emp.d REFERENCES Dept(d) ON DELETE CASCADE. DELETE FROM Dept WHERE d = 10 removes employees 1 and 2: Emp keeps 2 rows. With ON DELETE SET NULL instead, Emp keeps 4 rows and three of them now have NULL d. With NO ACTION the delete fails. DELETE FROM Dept WHERE d = 30 succeeds under every option (no employee references 30)." },
      { t: "trap", x: "A CHECK (sal > 0) constraint does not reject sal = NULL, because the condition evaluates to UNKNOWN, not FALSE. A table can reference itself (Emp.mgr REFERENCES Emp.eid); a cascade can then chain through several levels. An assertion is a database-wide CHECK; a trigger is an event-condition-action rule (BEFORE/AFTER INSERT/UPDATE/DELETE, FOR EACH ROW or statement)." }
    ]}
  ],

  summary: "Evaluation: FROM → WHERE (rows, no aggregates) → GROUP BY → HAVING (groups) → SELECT (DISTINCT) → ORDER BY. SQL keeps duplicates unless DISTINCT/GROUP BY/UNION. NULL: comparisons give UNKNOWN and WHERE drops them (use IS NULL); NOT IN with a NULL returns nothing (use NOT EXISTS); COUNT(*) counts all rows, COUNT(col)/SUM/AVG skip NULLs; NULLs form one GROUP BY group. IN ≡ = ANY; > ALL = above the maximum (true on empty); EXISTS for correlated tests. LEFT JOIN rows = inner matches + unmatched left rows; a WHERE on the right table kills the outer effect. PRIMARY KEY = UNIQUE + NOT NULL; UNIQUE allows NULL; FOREIGN KEY values must exist or be NULL; CHECK rejects only FALSE; ON DELETE CASCADE deletes children, SET NULL nulls the FK, NO ACTION rejects.",

  examples: [
    { q: "Emp(eid, dept, sal): (1, HR, 40), (2, HR, 60), (3, IT, 60), (4, IT, 80), (5, IT, NULL), (6, FIN, 50). How many rows does each return?\n(a) SELECT dept FROM Emp WHERE sal >= 50\n(b) SELECT DISTINCT dept FROM Emp WHERE sal >= 50\n(c) SELECT dept FROM Emp GROUP BY dept HAVING COUNT(*) >= 2\n(d) SELECT dept FROM Emp GROUP BY dept HAVING AVG(sal) > 55",
      a: "(a) rows with sal ≥ 50: eids 2, 3, 4, 6 → 4 rows (NULL dropped). (b) distinct depts among them: HR, IT, FIN → 3. (c) HR (2), IT (3) → 2 rows. (d) AVG ignores NULL: HR 50, IT 70, FIN 50 → IT only → 1 row." },
    { q: "Same Emp. SELECT eid FROM Emp WHERE sal NOT IN (SELECT sal FROM Emp WHERE dept = 'IT'). How many rows?",
      a: "The subquery returns {60, 80, NULL}. sal NOT IN a list containing NULL is never TRUE, so 0 rows. Rewritten with NOT EXISTS (… WHERE e2.dept = 'IT' AND e2.sal = e1.sal) it would return eids 1, 6 (sal 40, 50) plus eid 5 (NULL never equals anything) → 3 rows." },
    { q: "Course(cid) has 5 rows; Enrol(sid, cid) has 8 rows referencing 3 distinct courses. How many rows does SELECT c.cid, COUNT(e.sid) FROM Course c LEFT JOIN Enrol e ON c.cid = e.cid GROUP BY c.cid return, and what is the count for a course with no enrolments?",
      a: "One row per course: 5 rows. For an unmatched course the joined row has e.sid = NULL, and COUNT(e.sid) skips NULL → 0 (COUNT(*) would give 1)." }
  ],

  videos: [
    { title: "NPTEL — Database Management System (Partha Pratim Das, IIT Kharagpur): weeks 3–4, SQL", url: "https://onlinecourses.nptel.ac.in/noc22_cs91/preview", note: "Includes the NULL and nested-query traps GATE loves." },
    { title: "Stanford (edX) — Databases: Relational Databases and SQL (Jennifer Widom)", url: "https://www.edx.org/course/databases-5-sql", note: "Subqueries, aggregation, NULLs and joins with runnable examples; the follow-on Advanced Topics course covers constraints and triggers." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'SQL, integrity constraints'." }
  ],

  flashcards: [
    { f: "SQL clause evaluation order", b: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY" },
    { f: "WHERE vs HAVING", b: "WHERE filters rows before grouping (no aggregates); HAVING filters groups (aggregates allowed)" },
    { f: "Does SELECT col return duplicates?", b: "yes, unless DISTINCT, GROUP BY or UNION" },
    { f: "x = NULL in WHERE", b: "UNKNOWN → row dropped; use IS NULL" },
    { f: "x NOT IN (1, 2, NULL)", b: "never TRUE → zero rows; use NOT EXISTS" },
    { f: "COUNT(*) vs COUNT(col)", b: "all rows vs non-NULL values of col" },
    { f: "AVG with NULLs", b: "NULLs skipped from both sum and count" },
    { f: "x > ALL (empty subquery)", b: "TRUE (vacuous); x > ANY (empty) is FALSE" },
    { f: "LEFT JOIN row count", b: "inner matches + unmatched left rows (NULL-padded)" },
    { f: "PRIMARY KEY vs UNIQUE", b: "PK = UNIQUE + NOT NULL, one per table; UNIQUE allows NULLs" },
    { f: "ON DELETE CASCADE / SET NULL / NO ACTION", b: "delete children / null their FK / reject the delete" },
    { f: "CHECK (sal > 0) with sal NULL", b: "passes — only FALSE is rejected, UNKNOWN is allowed" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s5t02-L1-1", level: 1, type: "mcq", marks: 1, q: "Which clause filters groups produced by GROUP BY?", options: ["DISTINCT", "HAVING", "WHERE", "ORDER BY"], answer: 1,
      why: "WHERE runs before grouping and cannot see aggregates." },
    { id: "s5t02-L1-2", level: 1, type: "nat", marks: 1, q: "T(a, b): (1, 5), (2, NULL), (3, 7), (4, NULL), (5, 9), (6, 2). SELECT COUNT(b) FROM T returns ______.", answer: 4, tol: 0.001,
      why: "COUNT(column) ignores NULLs." },
    { id: "s5t02-L1-3", level: 1, type: "mcq", marks: 1, q: "A PRIMARY KEY constraint is equivalent to", options: ["UNIQUE and NOT NULL", "UNIQUE", "FOREIGN KEY", "NOT NULL"], answer: 0,
      why: "A primary key must identify rows and can never be NULL." },
    { id: "s5t02-L1-4", level: 1, type: "mcq", marks: 1, q: "SELECT city FROM Customer returns 10 rows, but only 4 cities are distinct. To list each city once you use", options: ["SELECT ALL city", "SELECT city WHERE UNIQUE", "SELECT DISTINCT city", "SELECT city ORDER BY city"], answer: 2,
      why: "SQL keeps duplicates by default." },
    { id: "s5t02-L1-5", level: 1, type: "nat", marks: 1, q: "T(a, b): (1, 5), (2, NULL), (3, 7), (4, NULL), (5, 9), (6, 2). SELECT COUNT(*) FROM T WHERE b > 4 returns ______.", answer: 3, tol: 0.001,
      why: "5, 7, 9 are > 4; the NULL rows evaluate to UNKNOWN and are dropped; 2 fails." },

    // ---------- Level 2 (6) ----------
    { id: "s5t02-L2-1", level: 2, type: "nat", marks: 1, q: "Emp(eid, dept): (1, A), (2, A), (3, B), (4, C), (5, C), (6, C), (7, D). SELECT dept FROM Emp GROUP BY dept HAVING COUNT(*) >= 2 returns ______ rows.", answer: 2, tol: 0.001,
      why: "A has 2 employees, C has 3; B and D have one each." },
    { id: "s5t02-L2-2", level: 2, type: "mcq", marks: 1, q: "SELECT * FROM T WHERE x <> NULL returns", options: ["all rows where x is not NULL", "rows where x is NULL", "all rows", "no rows"], answer: 3,
      why: "x <> NULL is UNKNOWN for every row; only TRUE rows survive WHERE." },
    { id: "s5t02-L2-3", level: 2, type: "nat", marks: 1, q: "Score(sid, s): (1, 80), (2, NULL), (3, 60), (4, 100). SELECT AVG(s) FROM Score returns ______.", answer: 80, tol: 0.001,
      why: "(80 + 60 + 100)/3 = 80; the NULL is skipped from both sum and count." },
    { id: "s5t02-L2-4", level: 2, type: "mcq", marks: 1, q: "Dept(d) has rows 1, 2, 3. Emp(e, d) rows (10, 1), (11, 1), (12, 2) with Emp.d REFERENCES Dept(d) ON DELETE CASCADE. After DELETE FROM Dept WHERE d = 1, the number of rows in Emp is", options: ["3", "1", "2", "0"], answer: 1,
      why: "Employees 10 and 11 referenced department 1 and are deleted with it." },
    { id: "s5t02-L2-5", level: 2, type: "mcq", marks: 1, q: "x IN (SELECT y FROM T) is equivalent to", options: ["x > ANY (SELECT y FROM T)", "EXISTS (SELECT y FROM T)", "x = ALL (SELECT y FROM T)", "x = ANY (SELECT y FROM T)"], answer: 3,
      why: "IN means equal to at least one value in the list." },
    { id: "s5t02-L2-6", level: 2, type: "msq", marks: 2, q: "Which statements about NULL in SQL are TRUE?", options: ["COUNT(*) counts rows whose other columns are NULL", "NULL = NULL evaluates to TRUE", "SUM ignores NULL values", "A UNIQUE column may contain NULL"], answer: [0, 2, 3],
      why: "NULL = NULL is UNKNOWN, not TRUE." },

    // ---------- Level 3 (6) ----------
    { id: "s5t02-L3-1", level: 3, type: "nat", marks: 2, q: "Emp(eid, dept, sal): (1, X, 30), (2, X, 50), (3, Y, 50), (4, Y, 70), (5, Z, 20), (6, Z, NULL). SELECT dept FROM Emp GROUP BY dept HAVING AVG(sal) >= 40 returns ______ rows.", answer: 2, tol: 0.001,
      why: "X: 40, Y: 60, Z: 20 (the NULL is skipped, so Z averages over one value). X and Y qualify." },
    { id: "s5t02-L3-2", level: 3, type: "nat", marks: 2, q: "Same Emp as above: (1, X, 30), (2, X, 50), (3, Y, 50), (4, Y, 70), (5, Z, 20), (6, Z, NULL). SELECT eid FROM Emp WHERE sal NOT IN (SELECT sal FROM Emp WHERE dept = 'Z') returns ______ rows.", answer: 0, tol: 0.001,
      why: "The subquery yields {20, NULL}; NOT IN against a list containing NULL is never TRUE." },
    { id: "s5t02-L3-3", level: 3, type: "mcq", marks: 2, q: "Course(cid): C1, C2, C3, C4. Enrol(sid, cid): (s1, C1), (s2, C1), (s3, C2). SELECT c.cid, COUNT(*) FROM Course c LEFT JOIN Enrol e ON c.cid = e.cid GROUP BY c.cid. The counts for C1, C3 are", options: ["3, 1", "2, 0", "2, 1", "1, 0"], answer: 2,
      why: "C3 has no enrolments but the LEFT JOIN keeps one NULL-padded row, and COUNT(*) counts it. COUNT(e.sid) would give 0." },
    { id: "s5t02-L3-4", level: 3, type: "nat", marks: 2, q: "A(x): 1, 2, 2, 3. B(x): 2, 3, 3, 4. SELECT x FROM A UNION SELECT x FROM B returns ______ rows.", answer: 4, tol: 0.001,
      why: "UNION removes duplicates: {1, 2, 3, 4}. UNION ALL would give 8." },
    { id: "s5t02-L3-5", level: 3, type: "mcq", marks: 1, q: "Which constraint is violated by inserting (eid = 7, dept = 'Q') into Emp when Emp.dept REFERENCES Dept(dept) and 'Q' is not in Dept?", options: ["referential integrity", "key constraint", "domain constraint", "entity integrity"], answer: 0,
      why: "A foreign-key value must exist in the referenced table." },
    { id: "s5t02-L3-6", level: 3, type: "msq", marks: 2, q: "Which queries return exactly one row per department that has at least one employee, for Emp(eid, dept, sal)?", options: ["SELECT dept FROM Emp GROUP BY dept", "SELECT DISTINCT dept FROM Emp", "SELECT dept FROM Emp", "SELECT dept FROM Emp WHERE sal > 0"], answer: [0, 1],
      why: "GROUP BY and DISTINCT both collapse duplicates; the others return one row per employee." },

    // ---------- Level 4 (6) ----------
    { id: "s5t02-L4-1", level: 4, type: "nat", marks: 2, q: "Emp(eid, dept, sal): (1, P, 40), (2, P, 90), (3, Q, 60), (4, Q, 60), (5, R, 75), (6, R, 20). SELECT COUNT(*) FROM Emp e1 WHERE sal = (SELECT MAX(sal) FROM Emp e2 WHERE e2.dept = e1.dept) returns ______.", answer: 4, tol: 0.001,
      why: "Top earners per department: P → eid 2; Q → eids 3 and 4 (tie); R → eid 5. Four rows." },
    { id: "s5t02-L4-2", level: 4, type: "nat", marks: 2, q: "Same Emp: (1, P, 40), (2, P, 90), (3, Q, 60), (4, Q, 60), (5, R, 75), (6, R, 20). SELECT eid FROM Emp WHERE sal > ALL (SELECT sal FROM Emp WHERE dept = 'Q') returns ______ rows.", answer: 2, tol: 0.001,
      why: "Must exceed 60: eids 2 (90) and 5 (75)." },
    { id: "s5t02-L4-3", level: 4, type: "mcq", marks: 2, q: "Dept(d) has 1, 2, 3. Emp(e, d, mgr) has (10, 1, NULL), (11, 1, 10), (12, 2, 11), (13, 3, 12), with Emp.mgr REFERENCES Emp(e) ON DELETE CASCADE and Emp.d REFERENCES Dept(d) ON DELETE CASCADE. After DELETE FROM Dept WHERE d = 1, the number of rows in Emp is", options: ["0", "2", "1", "3"], answer: 0,
      why: "Deleting dept 1 removes 10 and 11; cascading through mgr removes 12 (mgr 11) and then 13 (mgr 12)." },
    { id: "s5t02-L4-4", level: 4, type: "nat", marks: 2, q: "Orders(oid, cust): (1, a), (2, a), (3, b), (4, c). Cust(cust, city): (a, Pune), (b, Pune), (c, NULL), (d, Delhi). SELECT COUNT(*) FROM Cust c LEFT JOIN Orders o ON c.cust = o.cust WHERE c.city = 'Pune' returns ______.", answer: 3, tol: 0.001,
      why: "Customers a (2 orders) and b (1 order) are in Pune: 3 joined rows. c is dropped (NULL city), d is dropped (Delhi)." },
    { id: "s5t02-L4-5", level: 4, type: "mcq", marks: 2, q: "T(k, v) with CHECK (v > 0). Which INSERT is REJECTED?", options: ["INSERT INTO T VALUES (2, 5)", "INSERT INTO T VALUES (3, 0)", "INSERT INTO T VALUES (4, 0.5)", "INSERT INTO T VALUES (1, NULL)"], answer: 1,
      why: "0 > 0 is FALSE and is rejected; NULL > 0 is UNKNOWN, which CHECK lets through." },
    { id: "s5t02-L4-6", level: 4, type: "msq", marks: 2, q: "Emp(eid, dept, sal) and Dept(dept, loc). Which queries list departments (from Dept) that have NO employees?", options: ["SELECT dept FROM Dept WHERE dept NOT IN (SELECT dept FROM Emp WHERE dept IS NOT NULL)", "SELECT d.dept FROM Dept d WHERE NOT EXISTS (SELECT * FROM Emp e WHERE e.dept = d.dept)", "SELECT d.dept FROM Dept d LEFT JOIN Emp e ON d.dept = e.dept WHERE e.eid IS NULL", "SELECT dept FROM Dept EXCEPT SELECT dept FROM Emp WHERE sal > 0"], answer: [0, 1, 2],
      why: "The EXCEPT version wrongly keeps departments whose employees all have NULL or non-positive salaries." },

    // ---------- Level 5 boss (7) ----------
    { id: "s5t02-L5-1", level: 5, type: "nat", marks: 1, q: "T(x): 4, 4, 7, NULL, 9. SELECT COUNT(DISTINCT x) FROM T returns ______.", answer: 3, tol: 0.001,
      why: "Distinct non-NULL values: 4, 7, 9." },
    { id: "s5t02-L5-2", level: 5, type: "mcq", marks: 1, q: "In standard SQL, a FOREIGN KEY may reference", options: ["any column of the referenced table", "a primary-key or UNIQUE column of the referenced table", "only a column of the same name", "only a NOT NULL column that is not a key"], answer: 1,
      why: "The referenced column(s) must be guaranteed unique, so a primary key or a UNIQUE constraint is required." },
    { id: "s5t02-L5-3", level: 5, type: "nat", marks: 2, q: "Emp(eid, dept, sal): (1, M, 35), (2, M, 55), (3, N, 55), (4, N, 65), (5, O, 45), (6, O, NULL), (7, O, 25). SELECT dept FROM Emp GROUP BY dept HAVING COUNT(sal) = COUNT(*) AND AVG(sal) > 44 returns ______ rows.", answer: 2, tol: 0.001,
      why: "COUNT(sal) = COUNT(*) excludes O (one NULL). M averages 45, N averages 60 — both > 44." },
    { id: "s5t02-L5-4", level: 5, type: "mcq", marks: 2, q: "Same Emp: (1, M, 35), (2, M, 55), (3, N, 55), (4, N, 65), (5, O, 45), (6, O, NULL), (7, O, 25). SELECT eid FROM Emp WHERE sal > ANY (SELECT sal FROM Emp WHERE dept = 'O') returns", options: ["6 rows", "4 rows", "3 rows", "5 rows"], answer: 3,
      why: "Must exceed at least one of {45, NULL, 25}, i.e. exceed 25: eids 1, 2, 3, 4, 5 (eid 7 is not > 25; eid 6's NULL fails)." },
    { id: "s5t02-L5-5", level: 5, type: "nat", marks: 2, q: "Proj(pid): 1, 2, 3, 4, 5. Works(eid, pid): (a, 1), (a, 2), (b, 1), (c, 3), (d, 3). SELECT p.pid, COUNT(w.eid) AS n FROM Proj p LEFT JOIN Works w ON p.pid = w.pid GROUP BY p.pid. The SUM of all n values is ______.", answer: 5, tol: 0.001,
      why: "Project 1: 2, project 2: 1, project 3: 2, projects 4 and 5: 0 each (COUNT(w.eid) skips the NULL of the unmatched row). 2 + 1 + 2 = 5." },
    { id: "s5t02-L5-6", level: 5, type: "mcq", marks: 2, q: "Dept(d): 1, 2. Emp(e, d) rows (10, 1), (11, 1), (12, 2), (13, NULL) with Emp.d REFERENCES Dept(d) ON DELETE SET NULL. After DELETE FROM Dept WHERE d = 1, SELECT COUNT(*) FROM Emp WHERE d IS NULL returns", options: ["3", "2", "1", "4"], answer: 0,
      why: "Employees 10 and 11 get d = NULL, joining employee 13." },
    { id: "s5t02-L5-7", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["A WHERE condition on a column of the right table turns a LEFT JOIN into an inner join (unless it tests IS NULL)", "x > ALL (SELECT …) is TRUE when the subquery returns no rows", "ORDER BY is evaluated before GROUP BY", "A correlated subquery is evaluated once per row of the outer query"], answer: [0, 1, 3],
      why: "ORDER BY is the last clause evaluated; the other three are standard SQL semantics." }
  ]
};
