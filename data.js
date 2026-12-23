/* =============================================================
   data.js — All editable content for the portfolio.
   Edit values here; the pages render from this file.
   Placeholders look like [ADD ...] — search & replace them.
   ============================================================= */
window.RUDRA = {

  profile: {
    name: "Rudranarayan Debata",
    display: "RUDRANARAYAN DEBATA",
    brand: "RUDRA",
    role: "AI Developer | Data Analyst",
    headline: ["I build ", "intelligent", " software."],
    sub: "AI developer and data analyst focused on practical machine learning, computer vision, and turning data into useful decisions. I build, evaluate, and improve systems with a strong foundation in computer science.",
    status: "Currently building & learning",
    location: "Jajpur, Odisha, India",
    email: "rudranarayandebata52@gmail.com",
    phone: "+91 70086 97839",
    github: "https://github.com/rudra5090",
    githubUser: "rudra5090",
    linkedin: "https://www.linkedin.com/in/rudranarayan-debata-56aa742b2/",
    leetcode: "https://leetcode.com/u/rudra5090/", // existing LeetCode profile URL
    portrait: "assets/rudra-portrait.jpg",        // hero (editorial B&W)
    headshot: "assets/rudra-headshot.jpg",        // about section
    resume: "assets/Rudranarayan_Debata_CV.pdf"   // current CV PDF
  },

  // ---- Who is Rudra: four ideas ----
  ideas: [
    { n: "01", t: "Student",       d: "Computer Science student building a strong foundation in programming, algorithms, software development, and modern technologies." },
    { n: "02", t: "Builder",       d: "I enjoy turning ideas into practical applications and experimenting with technologies through real projects." },
    { n: "03", t: "Problem Solver",d: "I practice Data Structures & Algorithms regularly and focus on understanding problems before optimizing solutions." },
    { n: "04", t: "Explorer",      d: "Currently exploring Machine Learning, Computer Vision, Cloud technologies, AI, and modern software development." }
  ],

  // ---- Developer DNA (interactive) ----
  dna: [
    { key: "Problem Solving", role: "the core discipline", uses: ["Data Structures & Algorithms", "Complexity analysis", "Breaking problems down", "Optimizing after correctness"] },
    { key: "Python",          role: "primary language",    uses: ["Machine Learning", "Computer Vision", "Algorithms", "Automation & scripting"] },
    { key: "Java",            role: "OOP & fundamentals",  uses: ["Object-oriented design", "Core CS coursework", "Problem solving"] },
    { key: "Machine Learning",role: "field of focus",      uses: ["Regression & classification", "Model comparison", "Evaluation & metrics", "Scikit-learn workflows"] },
    { key: "Computer Vision", role: "applied ML",          uses: ["Object detection (YOLO11)", "OpenCV pipelines", "Image preprocessing", "Result visualization"] },
    { key: "Cloud",           role: "where things run",    uses: ["AWS Cloud Practitioner Essentials (completed)", "Google Cloud (learning)", "Deployment concepts"] },
    { key: "GitHub",          role: "how I ship & track",  uses: ["Version control with Git", "Public repositories", "Project history"] },
    { key: "Software Dev",    role: "putting it together", uses: ["Building real applications", "Clean, readable code", "Iterating from idea to result"] }
  ],

  // ---- Featured projects ----
  projects: [
    {
      n: "01", id: "yolo", cover: "yolo",
      featured: true,
      name: "AI-Based Worker Safety Monitoring",
      cats: ["vision"],
      desc: "A JSL internship project using YOLO11 and computer vision to identify safety-helmet usage for worker-safety monitoring.",
      problem: "Manual monitoring of PPE compliance is slow and error-prone on busy sites.",
      tech: ["Python", "YOLO11", "OpenCV", "PyTorch", "Ultralytics"],
      year: "2025",
      metrics: [
        { v: "89.7%", l: "Precision" },
        { v: "87.4%", l: "Recall" },
        { v: "92.2%", l: "mAP@50" },
        { v: "72.2%", l: "mAP@50-95" }
      ],
      github: "https://github.com/rudra5090/AI-Based-Worker-Safety-Monitoring-Using-YOLO11",
      demo: "",
      caseStudy: "case-yolo.html"
    },
    {
      n: "02", id: "car", cover: "car",
      featured: true,
      name: "Car Price Prediction",
      cats: ["regression", "ml"],
      desc: "A machine-learning project predicting used-car prices from historical vehicle data, comparing several ML approaches.",
      problem: "Used-car pricing is inconsistent; a data-driven estimate helps buyers and sellers.",
      tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      year: "2025",
      metrics: [],                               // no invented numbers — add real ones later
      models: ["Linear Regression", "KNN", "Decision Tree", "Random Forest"],
      github: "https://github.com/rudra5090/Used-Car-Price-Prediction",
      demo: "",
      caseStudy: "case-car-price.html"
    },
    {
      n: "03", id: "maint", cover: "maint",
      featured: true,
      name: "Predictive Maintenance System",
      cats: ["predictive", "ml"],
      desc: "A machine-learning system that predicts equipment failures before they happen — learning from operational data so maintenance can be planned proactively instead of reacting to a breakdown.",
      problem: "Unplanned equipment failures are costly and disruptive; predicting them ahead of time turns emergency repairs into scheduled maintenance.",
      tech: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
      year: "2025",
      metrics: [], github: "https://github.com/rudra5090/predictive-maintenance-system", demo: "", caseStudy: ""
    },
    {
      n: "04", id: "segment", cover: "segment",
      name: "Wholesale Customer Segmentation",
      cats: ["clustering", "ml"],
      desc: "An unsupervised machine-learning project that groups wholesale customers into distinct segments from their annual spending across product categories, using clustering.",
      problem: "Treating every customer the same misses how differently they buy; segmentation surfaces natural buyer groups for sharper, data-driven decisions.",
      tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
      year: "2025",
      metrics: [], github: "https://github.com/rudra5090/Wholesale-customer-segmention", demo: "", caseStudy: ""
    },
    {
      n: "05", id: "student-db", cover: "database",
      featured: true,
      name: "Student Database Management System",
      cats: ["database"],
      desc: "A relational database application for managing student records and supporting data retrieval and reporting.",
      problem: "Organizing student records requires reliable data operations and useful joined reports.",
      tech: ["SQL", "MySQL", "CRUD Operations", "Relational Joins"],
      metrics: [], github: "", demo: "", caseStudy: ""
    }
  ],

  filters: [
    { key: "all", label: "All" },
    { key: "vision", label: "Computer Vision" },
    { key: "ml", label: "Machine Learning" },
    { key: "database", label: "Data & Databases" }
  ],

  // ---- How I solve problems ----
  think: ["Understand", "Break down", "Brute force", "Analyze complexity", "Optimize", "Implement", "Test", "Improve"],

  // ---- Things that didn't work (edit to your real experiences) ----
  fails: [
    {
      problem: "Detection quality was uneven across classes early in the YOLO project.",
      investigation: "Reviewed per-class precision/recall and inspected the dataset for imbalance and mislabeled frames.",
      fix: "Rebalanced sampling and added augmentation, then retrained and compared runs.",
      result: "More consistent detections and a stronger overall mAP."
    },
    {
      problem: "Training environment kept breaking on dependency and version mismatches.",
      investigation: "Traced conflicts between PyTorch, Ultralytics, and CUDA/driver versions.",
      fix: "Pinned versions and used an isolated environment so runs were reproducible.",
      result: "Stable, repeatable training setup."
    },
    {
      problem: "A brute-force DSA solution exceeded the time limit.",
      investigation: "Analyzed the time complexity and found the bottleneck in a nested loop.",
      fix: "Chose a better data structure / algorithm to cut the complexity.",
      result: "Solution accepted within the limits."
    }
  ],

  // ---- Rudra Lab experiments ----
  lab: [
    { n: "#01", t: "YOLO11 Helmet Detection", status: "done", statusLabel: "Completed",
      tech: "Python · YOLO11 · OpenCV · PyTorch",
      d: "End-to-end object-detection experiment: dataset prep, training, and evaluation for helmet detection.",
      result: "mAP@50: 92.2%" },
    { n: "#02", t: "Car Price Prediction", status: "wip", statusLabel: "Improving",
      tech: "Python · Scikit-learn · Pandas",
      d: "Regression experiment comparing multiple models and feature-engineering choices.",
      result: "Comparing Linear Regression, KNN, Decision Tree, Random Forest" },
    { n: "#03", t: "Predictive Maintenance System", status: "done", statusLabel: "Completed",
      tech: "Python · Pandas · Scikit-learn",
      d: "Predicting equipment failures from operational data so maintenance can happen before a breakdown, not after.",
      result: "Flags likely failures before downtime" },
    { n: "#04", t: "Wholesale Customer Segmentation", status: "done", statusLabel: "Completed",
      tech: "Python · Scikit-learn · Pandas",
      d: "Clustering wholesale customers into distinct groups from their annual spending across categories.",
      result: "Reveals distinct customer spending segments" }
  ],

  // ---- Currently building ----
  building: [
    { t: "Personal engineering portfolio", meta: ["Web", "Updated 2026"], d: "This site — a living portfolio I can keep extending.", progress: 85 },
    { t: "Improving the YOLO11 safety model", meta: ["Computer Vision", "Ongoing"], d: "Refining the dataset and training to push detection quality further.", progress: 60 }
  ],

  // ---- Currently learning ----
  learning: [
    { name: "Advanced Machine Learning", status: "learning" },
    { name: "Computer Vision", status: "learning" },
    { name: "Cloud Architecture", status: "exploring" },
    { name: "Backend Development", status: "exploring" },
    { name: "System Design", status: "exploring" },
    { name: "Generative AI", status: "exploring" },
    { name: "Data Structures & Algorithms", status: "learning" }
  ],

  // ---- Tech stack ----
  // An item can be a plain string, or { n: "Name", in: [project ids] }.
  // The ids in `in` must match projects[].id — the skills section uses them to
  // show which real project proves each skill. Only list a project if you
  // actually used that tool in it.
  stack: [
    { cat: "Languages", items: [
      { n: "Python", in: ["yolo", "car", "maint", "segment"] },
      "Java", "C", "SQL", "JavaScript", "HTML", "CSS"
    ] },
    { cat: "AI / ML", items: [
      { n: "Machine Learning", in: ["yolo", "car", "maint", "segment"] },
      { n: "YOLO11", in: ["yolo"] },
      { n: "OpenCV", in: ["yolo"] },
      { n: "PyTorch", in: ["yolo"] },
      { n: "Scikit-learn", in: ["car", "maint", "segment"] },
      { n: "Pandas", in: ["car", "maint", "segment"] },
      { n: "NumPy", in: ["car"] },
      { n: "Matplotlib", in: ["car", "segment"] },
      "Supervised Learning", "Regression", "Data Preprocessing", "Feature Engineering", "Model Evaluation", "YOLOv8", "MediaPipe", "CatBoost", "Streamlit"
    ] },
    { cat: "Development", items: [
      { n: "Git", in: ["maint", "segment"] },
      { n: "GitHub", in: ["maint", "segment"] },
      "VS Code", "Jupyter", "Jupyter Notebook", "Linux"
    ] },
    { cat: "Databases", items: ["MySQL", "DBMS", "CRUD Operations", "Relational Joins"] },
    { cat: "Cloud", items: ["AWS", "Google Cloud Platform (GCP)"] },
    { cat: "Core CS", items: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"] }
  ],

  // ---- Skills, proven by real projects ----
  // Each entry ties one project to the skills it genuinely demonstrates.
  // `skills` is drawn only from that project's declared tech + evidence that
  // exists (real metrics, real model list, real repo) — nothing inferred.
  skillProof: [
    {
      id: "yolo",
      name: "AI-Based Worker Safety Monitoring",
      tagline: "YOLO11 object detection for safety-helmet compliance.",
      skills: ["Python", "YOLO11", "OpenCV", "PyTorch", "Ultralytics", "Model evaluation (mAP)"],
      evidence: "mAP@50 92.2% · Precision 89.7% · Recall 87.4%",
      href: "case-yolo.html",
      hrefLabel: "Read the case study"
    },
    {
      id: "car",
      name: "Car Price Prediction",
      tagline: "Regression on used-car data, four model families compared.",
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Model comparison"],
      evidence: "Linear Regression · KNN · Decision Tree · Random Forest",
      href: "case-car-price.html",
      hrefLabel: "Read the case study"
    },
    {
      id: "maint",
      name: "Predictive Maintenance System",
      tagline: "Predicting equipment failure from operational data.",
      skills: ["Python", "Pandas", "Scikit-learn", "Machine Learning", "Git & GitHub"],
      evidence: "Source on GitHub",
      href: "https://github.com/rudra5090/predictive-maintenance-system",
      hrefLabel: "View the repository"
    },
    {
      id: "student-db", cover: "database",
      name: "Student Database Management System",
      tagline: "Relational student records with CRUD operations and JOIN-based reporting.",
      skills: ["SQL", "MySQL", "CRUD Operations", "Relational Joins"],
      evidence: "Student record management and data retrieval",
      href: "",
      hrefLabel: ""
    }
  ],

  // ---- LeetCode ----
  leetcode: {
    total: "38", easy: "18", medium: "16", hard: "4", acceptance: "78.2%",
    topics: ["Arrays", "Strings", "Searching", "Sorting", "Stack", "Linked List", "Trees", "Graphs", "Dynamic Programming"],
    recent: [
      "Merge Two Sorted Lists",
      "Container With Most Water",
      "Removing Minimum and Maximum From Array",
      "Make Lexicographically Smallest Array by Swapping Elements"
    ]
  },

  // ---- Journey ----
  journey: [
    { yr: "2022", t: "Diploma in Computer Science", d: "Began a diploma at DRIEMS University — the first real grounding in programming and how computers actually work." },
    { yr: "2025", t: "B.Tech & the developer community", d: "Started B.Tech in Computer Science at C. V. Raman Global University and joined Google Developer Groups." },
    { yr: "2025", t: "Internship at InternsElite", d: "Completed an internship at InternsElite while continuing to build practical software and machine-learning experience." },
    { yr: "May–June", t: "Machine Learning Intern at Jindal Stainless Limited", d: "Developed an AI-based worker safety monitoring project using Python, YOLO11, OpenCV, and machine-learning techniques to identify safety-helmet usage." },
    { yr: "Now", t: "Cloud & problem solving", d: "Completed AWS Cloud Practitioner Essentials in September 2026, and practicing DSA while going deeper into machine learning, computer vision, and cloud." },
    { yr: "Next", t: "Build. Solve. Learn. Improve.", d: "Grow into an engineer who ships thoughtful, intelligent software.", future: true }
  ],

  // ---- Experience (real only) ----
  experience: [
    { yr: "May – June 2026", t: "Machine Learning Intern", org: "Jindal Stainless Limited (JSL)",
      d: "Developed a YOLO11-based worker safety monitoring system to identify safety-helmet usage, and worked with Python machine-learning workflows including data preparation, feature exploration, model development, and evaluation for industrial applications.",
      tags: ["Python", "Machine Learning", "YOLO11", "Computer Vision", "OpenCV"],
      caseStudy: "case-yolo.html" },
    { yr: "Aug – Nov 2025", t: "AI & Machine Learning Intern", org: "InternsElite | Bangalore, India",
      d: "Built machine-learning models in Python and performed data cleaning and preprocessing on real-world datasets.",
      tags: ["Python", "Machine Learning", "Data Cleaning", "Data Preprocessing"] },
    { yr: "Aug 2025 – Present", t: "Community Member & Cloud Cohort Participant", org: "GDG Cloud Bhubaneswar | Bhubaneswar, Odisha",
      d: "Participating in a guided 9-week Google Cloud cohort covering GCP fundamentals and deployment strategies, alongside technical workshops and community meetups on cloud technologies.",
      tags: ["Google Cloud Platform", "Cloud Fundamentals", "Deployment", "Community"] }
  ],

  // ---- Education ----
  education: [
    { yr: "Jul 2025 – Jul 2028", t: "B.Tech, Computer Science & Engineering", org: "C.V. Raman Global University, Bhubaneswar, Odisha",
      d: "Pursuing a Bachelor of Technology in Computer Science and Engineering. CGPA: 9.01.",
      tags: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
    { yr: "Jun 2022 – May 2025", t: "Diploma, Computer Science & Engineering", org: "DRIEMS Polytechnic, Cuttack, Odisha",
      d: "Completed a Diploma in Computer Science and Engineering. CGPA: 8.33.",
      tags: ["Programming", "Databases", "Fundamentals"] },
    { yr: "—", t: "Schooling", org: "Odanga Government High School",
      d: "Where the curiosity about computers and how software works first started.",
      tags: ["Computer Science"] }
  ],

  // ---- Certifications (real — from profile) ----
  certs: [
    { badge: "AWS",       t: "AWS Cloud Practitioner Essentials", issuer: "AWS Training & Certification", yr: "Sep 2026", link: "" },
    { badge: "Java",      t: "Java Programming Fundamentals — Java Programming", issuer: "Infosys Springboard", yr: "", link: "" },
    { badge: "AI",         t: "Python Programming & Artificial Intelligence", issuer: "", yr: "", link: "" },
    { badge: "AI",         t: "Digital Productivity with AI", issuer: "", yr: "", link: "" },
    { badge: "AI",        t: "Claude Academy: Claude 101",       issuer: "Anthropic — Claude Academy", yr: "", link: "" },
    { badge: "Community", t: "Google Developer Group Member",    issuer: "Google Developer Groups",    yr: "", link: "" },
    {
      badge: "Training",
      t: "100 Hours Employment Orientation Program",
      issuer: "LabourNet Livelihood Foundation — supported by Infosys Foundation",
      yr: "Mar – Apr 2025",
      link: ""
    },
    {
      badge: "Workshop",
      t: "Python Uncharted: From Fundamental to Frontier Technologies",
      issuer: "DRIEMS Polytechnic",
      yr: "Apr 2025",
      link: ""
    }
  ],

  // ---- Achievements (verified only) ----
  achievements: [
    { badge: "Cloud", t: "Completed AWS Cloud Practitioner Essentials — AWS Training & Certification", yr: "Sep 2026" },
    { badge: "Experience", t: "Machine Learning Intern at Jindal Stainless Limited (JSL)", yr: "May–June" },
    { badge: "Experience", t: "Completed a 4-month internship at InternsElite", yr: "2025" },
    { badge: "Community", t: "Member of Google Developer Groups & GDG on Campus", yr: "2025 – Present" },
    { badge: "Projects", t: "Built and evaluated a YOLO11 computer-vision system (mAP@50 92.2%)", yr: "May–June" }
  ]
};
