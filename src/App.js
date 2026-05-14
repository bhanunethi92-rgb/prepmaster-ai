import React, { useState, useEffect, useRef } from "react";

// ─── Color Palette & Theme ──────────────────────────────────────────────────
const THEME = {
  dark: {
    bg: "#0a0e1a",
    surface: "#111827",
    card: "#1a2235",
    border: "#1e2d45",
    text: "#e2e8f0",
    muted: "#64748b",
    accent: "#3b82f6",
    accent2: "#06b6d4",
    success: "#10b981",
    warning: "#f59e0b",
    danger: "#ef4444",
    purple: "#8b5cf6",
  },
  light: {
    bg: "#f0f4ff",
    surface: "#ffffff",
    card: "#ffffff",
    border: "#e2e8f0",
    text: "#1e293b",
    muted: "#64748b",
    accent: "#2563eb",
    accent2: "#0891b2",
    success: "#059669",
    warning: "#d97706",
    danger: "#dc2626",
    purple: "#7c3aed",
  },
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const COMPANIES = ["TCS","Infosys","Wipro","Accenture","Cognizant","Capgemini","Tech Mahindra","Amazon","Google","Microsoft","Deloitte","HCL","IBM","Oracle","Salesforce"];
const ROLES = ["Software Engineer","Data Analyst","Business Analyst","QA Engineer","Full Stack Developer","Cloud Engineer","AI/ML Engineer","Support Engineer","DevOps Engineer"];
const TOPICS = [
  { id: 1, name: "Quantitative Aptitude", icon: "📊", color: "#3b82f6", count: 450, progress: 68 },
  { id: 2, name: "Logical Reasoning", icon: "🧠", color: "#8b5cf6", count: 320, progress: 45 },
  { id: 3, name: "Verbal Ability", icon: "📝", color: "#10b981", count: 280, progress: 72 },
  { id: 4, name: "Data Structures", icon: "🌳", color: "#f59e0b", count: 390, progress: 30 },
  { id: 5, name: "Python Programming", icon: "🐍", color: "#06b6d4", count: 200, progress: 55 },
  { id: 6, name: "SQL Practice", icon: "🗄️", color: "#ef4444", count: 175, progress: 40 },
  { id: 7, name: "Data Interpretation", icon: "📈", color: "#ec4899", count: 150, progress: 62 },
  { id: 8, name: "Excel & Power BI", icon: "📋", color: "#84cc16", count: 120, progress: 25 },
  { id: 9, name: "Puzzles & Brainteasers", icon: "🎯", color: "#f97316", count: 200, progress: 80 },
  { id: 10, name: "Technical MCQs", icon: "💻", color: "#6366f1", count: 500, progress: 48 },
];

const MOCK_TESTS = [
  { id: 1, name: "TCS NQT Full Mock", company: "TCS", duration: 90, questions: 100, attempts: 1240, difficulty: "Medium", rating: 4.8 },
  { id: 2, name: "Infosys Aptitude", company: "Infosys", duration: 60, questions: 65, attempts: 980, difficulty: "Medium", rating: 4.6 },
  { id: 3, name: "Amazon SDE Coding", company: "Amazon", duration: 120, questions: 3, attempts: 560, difficulty: "Hard", rating: 4.9 },
  { id: 4, name: "Wipro WILP", company: "Wipro", duration: 75, questions: 80, attempts: 870, difficulty: "Easy", rating: 4.5 },
  { id: 5, name: "Google STEP Intern", company: "Google", duration: 180, questions: 4, attempts: 340, difficulty: "Hard", rating: 4.9 },
  { id: 6, name: "Accenture Assessment", company: "Accenture", duration: 60, questions: 90, attempts: 1100, difficulty: "Medium", rating: 4.7 },
];

const LEADERBOARD = [
  { rank: 1, name: "Rahul Sharma", score: 9840, streak: 42, badge: "🏆", avatar: "RS" },
  { rank: 2, name: "Priya Patel", score: 9620, streak: 38, badge: "🥈", avatar: "PP" },
  { rank: 3, name: "Arjun Kumar", score: 9510, streak: 35, badge: "🥉", avatar: "AK" },
  { rank: 4, name: "Sneha Reddy", score: 9340, streak: 30, badge: "⭐", avatar: "SR" },
  { rank: 5, name: "Kiran Nair", score: 9100, streak: 28, badge: "⭐", avatar: "KN" },
  { rank: 6, name: "You", score: 7840, streak: 12, badge: "🔥", avatar: "ME", isUser: true },
];

const INTERVIEW_EXP = [
  { company: "TCS", role: "System Engineer", name: "Aditya M.", date: "Jan 2025", result: "Selected", rounds: 3, summary: "3 rounds: online test, technical HR, and final HR. Focus on aptitude and basic Java/C++ questions.", tags: ["Aptitude","Java","HR"] },
  { company: "Infosys", role: "Systems Engineer", name: "Divya R.", date: "Feb 2025", result: "Selected", rounds: 2, summary: "2 rounds: online assessment (quant + verbal + reasoning + coding) then HR discussion.", tags: ["Quant","Verbal","Python"] },
  { company: "Amazon", role: "SDE-1", name: "Varun K.", date: "Mar 2025", result: "Selected", rounds: 5, summary: "LP questions every round. DSA focus with 2 OA rounds. Bar raiser was on system design basics.", tags: ["DSA","LP","System Design"] },
];

const ROADMAPS = {
  "Software Engineer": ["Data Structures & Algorithms", "OOP Concepts", "System Design Basics", "SQL & Databases", "OS & Networks", "Coding Practice (LeetCode 150)", "Company OA Patterns", "Behavioral Interview Prep"],
  "Data Analyst": ["Statistics & Probability", "SQL Advanced", "Python (Pandas/NumPy)", "Excel & Power BI", "Data Visualization", "Business Case Studies", "Data Interpretation", "Communication Skills"],
  "Business Analyst": ["Quantitative Aptitude", "Data Interpretation", "Case Study Analysis", "Excel Advanced", "SQL Basics", "Process Modeling", "Verbal Ability", "Presentation Skills"],
};

// ─── Utility Components ──────────────────────────────────────────────────────
const Badge = ({ children, color = "#3b82f6" }) => (
  <span style={{ background: color + "22", color, border: `1px solid ${color}44`, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>
    {children}
  </span>
);

const ProgressBar = ({ value, color = "#3b82f6", height = 6, animated = false }) => (
  <div style={{ background: "#ffffff15", borderRadius: 99, height, overflow: "hidden" }}>
    <div style={{ width: `${value}%`, background: `linear-gradient(90deg, ${color}, ${color}bb)`, height: "100%", borderRadius: 99, transition: "width 1s ease", animation: animated ? "pulse 2s infinite" : "none" }} />
  </div>
);

const StatCard = ({ label, value, icon, color, delta, dark }) => {
  const t = dark ? THEME.dark : THEME.light;
  return (
    <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: "20px 24px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -10, right: -10, fontSize: 60, opacity: 0.06 }}>{icon}</div>
      <div style={{ fontSize: 13, color: t.muted, marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: t.text, lineHeight: 1 }}>{value}</div>
      {delta && <div style={{ fontSize: 12, color: t.success, marginTop: 6, fontWeight: 600 }}>↑ {delta} this week</div>}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(true);
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [streak, setStreak] = useState(12);
  const [testActive, setTestActive] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiQuestion, setAiQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [notes, setNotes] = useState([{ id: 1, title: "TCS NQT Tips", content: "Focus on time-speed-distance and profit-loss...", topic: "Aptitude" }]);
  const [newNote, setNewNote] = useState({ title: "", content: "", topic: "" });
  const [bookmarks, setBookmarks] = useState([1, 3]);
  const [resumeText, setResumeText] = useState("");
  const [atsScore, setAtsScore] = useState(null);
  const [selectedRole, setSelectedRole] = useState("Software Engineer");
  const [loginForm, setLoginForm] = useState({ email: "", password: "", name: "" });
  const [isSignup, setIsSignup] = useState(false);
  const [testTimer, setTestTimer] = useState(0);
  const [testAnswers, setTestAnswers] = useState({});
  const [showTestResult, setShowTestResult] = useState(false);
  const [notification, setNotification] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const timerRef = useRef(null);
  const t = dark ? THEME.dark : THEME.light;

  const SAMPLE_QUESTIONS = [
    { q: "A train travels 360 km at 90 km/h. How long does it take?", opts: ["3 hrs","4 hrs","5 hrs","2 hrs"], ans: 1, exp: "Time = Distance/Speed = 360/90 = 4 hours" },
    { q: "Which data structure uses LIFO?", opts: ["Queue","Stack","Tree","Graph"], ans: 1, exp: "Stack uses Last In First Out (LIFO) principle" },
    { q: "What is the output of: print(type([] == []))", opts: ["<class 'list'>","<class 'bool'>","True","<class 'str'>"], ans: 1, exp: "Comparison operators return boolean type in Python" },
    { q: "SELECT COUNT(*) returns:", opts: ["Sum of values","Number of rows","Average","Maximum"], ans: 1, exp: "COUNT(*) returns the number of rows in a result set" },
    { q: "If 15% of X = 12% of Y, then X:Y =", opts: ["4:5","5:4","3:4","4:3"], ans: 0, exp: "15X = 12Y → X/Y = 12/15 = 4/5, so X:Y = 4:5" },
  ];

  const FULL_TEST_QUESTIONS = [
    { id: 1, q: "A and B can complete work in 12 and 18 days. Together?", opts: ["7.2 days","6 days","8 days","9 days"], ans: 0, topic: "Aptitude" },
    { id: 2, q: "Arrange: GOOD, BETTER, BEST in code pattern if GOOD=7468:", opts: ["347785","347785","248896","348896"], ans: 0, topic: "Reasoning" },
    { id: 3, q: "Choose correct: She ___ to the market yesterday.", opts: ["go","goes","went","going"], ans: 2, topic: "Verbal" },
    { id: 4, q: "Time complexity of binary search:", opts: ["O(n)","O(log n)","O(n²)","O(1)"], ans: 1, topic: "Technical" },
    { id: 5, q: "What does SQL JOIN do?", opts: ["Deletes rows","Combines rows from tables","Creates new table","Updates values"], ans: 1, topic: "SQL" },
  ];

  const showNotif = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Timer for mock test
  useEffect(() => {
    if (testActive && !showTestResult) {
      timerRef.current = setInterval(() => setTestTimer(p => p + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [testActive, showTestResult]);

  const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const generateAIQuestion = async () => {
    setAiLoading(true);
    setAiQuestion(null);
    setSelectedAnswer(null);
    setShowResult(false);
    try {
      const topics = ["time and work","profit and loss","logical sequences","data interpretation","SQL queries","Python list comprehension","system design basics"];
      const topic = topics[Math.floor(Math.random() * topics.length)];
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `Generate a single multiple choice question about "${topic}" for IT company placement exams. 
Return ONLY valid JSON (no markdown, no explanation) in this exact format:
{"question":"...","options":["A) ...","B) ...","C) ...","D) ..."],"correct":0,"explanation":"...","difficulty":"Medium","topic":"${topic}"}
correct is 0-indexed. Make it challenging but fair.`
          }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(i => i.text || "").join("").trim();
      const cleaned = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      setAiQuestion(parsed);
    } catch (e) {
      const fallback = SAMPLE_QUESTIONS[Math.floor(Math.random() * SAMPLE_QUESTIONS.length)];
      setAiQuestion({ question: fallback.q, options: fallback.opts.map((o,i)=>`${["A","B","C","D"][i]}) ${o}`), correct: fallback.ans, explanation: fallback.exp, difficulty: "Medium", topic: "General Aptitude" });
    }
    setAiLoading(false);
  };

  const analyzeResume = async () => {
    if (!resumeText.trim()) return showNotif("Please paste your resume text first!", "error");
    setAiLoading(true);
    setAtsScore(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `Analyze this resume for ATS compatibility for IT fresher jobs. 
Resume: "${resumeText.slice(0, 800)}"
Return ONLY valid JSON (no markdown):
{"score":75,"grade":"B+","strengths":["point1","point2","point3"],"improvements":["imp1","imp2","imp3"],"keywords_found":["kw1","kw2"],"keywords_missing":["mkw1","mkw2"],"summary":"2 sentence summary"}`
          }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(i => i.text || "").join("").trim();
      setAtsScore(JSON.parse(text.replace(/```json|```/g, "").trim()));
    } catch (e) {
      setAtsScore({ score: 72, grade: "B", strengths: ["Good technical skills section","Clear education background","Projects mentioned"], improvements: ["Add quantified achievements","Include more keywords","Add LinkedIn/GitHub profile"], keywords_found: ["Python","SQL","JavaScript"], keywords_missing: ["REST API","Git","Agile","JIRA"], summary: "Decent resume with good technical coverage. Add more measurable impact statements and missing keywords for better ATS performance." });
    }
    setAiLoading(false);
  };

  // ── AUTH SCREEN ──
  if (page === "auth") {
    return (
      <div style={{ minHeight: "100vh", background: dark ? "#0a0e1a" : "#f0f4ff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Sora', 'Nunito', sans-serif", padding: 20 }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&display=swap'); * { box-sizing: border-box; }`}</style>
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 24, padding: "48px 40px", width: "100%", maxWidth: 440, boxShadow: "0 25px 80px #0005" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 42, marginBottom: 8 }}>🎯</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: t.text, letterSpacing: -0.5 }}>PrepMaster AI</div>
            <div style={{ color: t.muted, marginTop: 4 }}>{isSignup ? "Create your account" : "Welcome back!"}</div>
          </div>
          {isSignup && (
            <input placeholder="Full Name" value={loginForm.name} onChange={e => setLoginForm(p => ({ ...p, name: e.target.value }))}
              style={{ width: "100%", padding: "14px 16px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, color: t.text, fontSize: 15, marginBottom: 12, outline: "none" }} />
          )}
          <input placeholder="Email address" value={loginForm.email} onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))}
            style={{ width: "100%", padding: "14px 16px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, color: t.text, fontSize: 15, marginBottom: 12, outline: "none" }} />
          <input type="password" placeholder="Password" value={loginForm.password} onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
            style={{ width: "100%", padding: "14px 16px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, color: t.text, fontSize: 15, marginBottom: 24, outline: "none" }} />
          <button onClick={() => { setUser({ name: loginForm.name || "Rahul Kumar", email: loginForm.email || "rahul@gmail.com", avatar: "RK", role: "Software Engineer", level: "Intermediate" }); setPage("app"); showNotif("Welcome to PrepMaster AI! 🎉"); }}
            style={{ width: "100%", padding: "15px", background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", color: "#fff", border: "none", borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
            {isSignup ? "Create Account" : "Sign In"} →
          </button>
          <div style={{ textAlign: "center", marginTop: 20, color: t.muted, fontSize: 14 }}>
            {isSignup ? "Already have an account? " : "Don't have an account? "}
            <span onClick={() => setIsSignup(!isSignup)} style={{ color: t.accent, cursor: "pointer", fontWeight: 700 }}>{isSignup ? "Sign In" : "Sign Up"}</span>
          </div>
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <button onClick={() => { setUser({ name: "Demo User", email: "demo@prepmaster.ai", avatar: "DU", role: "Software Engineer", level: "Beginner" }); setPage("app"); }} style={{ color: t.muted, background: "none", border: "none", cursor: "pointer", fontSize: 13 }}>
              Continue as Demo User →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── LANDING PAGE ──
  if (page === "landing") {
    const FEATURES = [
      { icon: "🤖", title: "AI Question Generator", desc: "Infinite fresh questions powered by Claude AI tailored to your weak areas" },
      { icon: "🏢", title: "Company-Specific Tests", desc: "Exact patterns for TCS, Infosys, Amazon, Google, Wipro and 50+ companies" },
      { icon: "📊", title: "Performance Analytics", desc: "Deep insights into strengths, weaknesses, and improvement trajectory" },
      { icon: "🎯", title: "Adaptive Learning", desc: "Difficulty adjusts in real-time based on your performance" },
      { icon: "📋", title: "ATS Resume Analyzer", desc: "AI-powered resume scoring with keyword gap analysis" },
      { icon: "🗺️", title: "Career Roadmap", desc: "Personalized step-by-step roadmap for your target role" },
      { icon: "⏱️", title: "Timed Mock Tests", desc: "Realistic exam simulation with instant detailed feedback" },
      { icon: "🔥", title: "Daily Streaks", desc: "Stay motivated with gamification, leaderboards and badges" },
    ];
    return (
      <div style={{ minHeight: "100vh", background: dark ? "#0a0e1a" : "#f0f4ff", color: t.text, fontFamily: "'Sora', sans-serif", overflowX: "hidden" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800;900&display=swap'); * { box-sizing: border-box; margin: 0; } @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} } @keyframes glow { 0%,100%{opacity:0.5} 50%{opacity:1} }`}</style>
        {/* NAV */}
        <nav style={{ padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${t.border}`, background: t.bg + "cc", backdropFilter: "blur(20px)", position: "sticky", top: 0, zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontSize: 28 }}>🎯</div>
            <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: -0.5 }}>PrepMaster <span style={{ color: t.accent }}>AI</span></div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button onClick={() => setDark(!dark)} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, padding: "8px 14px", color: t.text, cursor: "pointer" }}>{dark ? "☀️" : "🌙"}</button>
            <button onClick={() => { setIsSignup(false); setPage("auth"); }} style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 10, padding: "8px 20px", color: t.text, cursor: "pointer", fontWeight: 600 }}>Login</button>
            <button onClick={() => { setIsSignup(true); setPage("auth"); }} style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", border: "none", borderRadius: 10, padding: "9px 22px", color: "#fff", cursor: "pointer", fontWeight: 700 }}>Get Started Free</button>
          </div>
        </nav>
        {/* HERO */}
        <section style={{ textAlign: "center", padding: "90px 20px 60px", position: "relative" }}>
          <div style={{ position: "absolute", top: "20%", left: "10%", width: 300, height: 300, background: "#3b82f620", borderRadius: "50%", filter: "blur(80px)", animation: "glow 4s ease infinite" }} />
          <div style={{ position: "absolute", top: "30%", right: "10%", width: 250, height: 250, background: "#8b5cf620", borderRadius: "50%", filter: "blur(80px)", animation: "glow 4s ease infinite 2s" }} />
          <Badge color="#3b82f6">🤖 AI-Powered Preparation Platform</Badge>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, letterSpacing: -2, lineHeight: 1.1, margin: "20px auto 24px", maxWidth: 900 }}>
            Crack Every IT Assessment<br />
            <span style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>With AI Intelligence</span>
          </h1>
          <p style={{ fontSize: 18, color: t.muted, maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.7 }}>
            The most comprehensive platform to ace TCS, Infosys, Amazon, Google & 50+ company assessments. AI-generated questions, adaptive difficulty, real-time analytics.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => { setIsSignup(true); setPage("auth"); }} style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", border: "none", borderRadius: 14, padding: "16px 36px", color: "#fff", fontSize: 17, fontWeight: 800, cursor: "pointer", boxShadow: "0 8px 30px #3b82f640" }}>
              Start Preparing Free 🚀
            </button>
            <button onClick={() => { setUser({ name: "Demo User", email: "demo@prepmaster.ai", avatar: "DU", role: "Software Engineer", level: "Beginner" }); setPage("app"); }} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: "16px 36px", color: t.text, fontSize: 17, fontWeight: 700, cursor: "pointer" }}>
              Live Demo →
            </button>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 56, flexWrap: "wrap" }}>
            {[["50K+","Active Students"],["2500+","Practice Questions"],["15+","Company Patterns"],["94%","Selection Rate"]].map(([v, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 30, fontWeight: 900, color: t.accent }}>{v}</div>
                <div style={{ fontSize: 13, color: t.muted, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </section>
        {/* FEATURES */}
        <section style={{ padding: "60px 40px", maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: -1 }}>Everything You Need to <span style={{ color: t.accent }}>Succeed</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: "28px 24px", transition: "transform 0.2s", cursor: "default" }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                <div style={{ fontWeight: 800, fontSize: 17, color: t.text, marginBottom: 8 }}>{f.title}</div>
                <div style={{ color: t.muted, fontSize: 14, lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </section>
        {/* COMPANIES */}
        <section style={{ padding: "40px", background: t.surface, margin: "20px 0" }}>
          <div style={{ textAlign: "center", marginBottom: 28, fontWeight: 700, color: t.muted, fontSize: 13, textTransform: "uppercase", letterSpacing: 2 }}>Company-Specific Preparation</div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
            {COMPANIES.map(c => (
              <div key={c} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 10, padding: "8px 20px", fontSize: 14, fontWeight: 600, color: t.text }}>{c}</div>
            ))}
          </div>
        </section>
        {/* CTA */}
        <section style={{ padding: "80px 20px", textAlign: "center" }}>
          <div style={{ background: "linear-gradient(135deg, #1e3a5f, #2d1b69)", borderRadius: 24, padding: "60px 40px", maxWidth: 700, margin: "0 auto" }}>
            <div style={{ fontSize: 42, marginBottom: 16 }}>🚀</div>
            <h2 style={{ fontSize: 34, fontWeight: 900, color: "#fff", marginBottom: 12 }}>Ready to Crack Your Dream Job?</h2>
            <p style={{ color: "#94a3b8", marginBottom: 28, fontSize: 16 }}>Join 50,000+ students already preparing with PrepMaster AI</p>
            <button onClick={() => { setIsSignup(true); setPage("auth"); }} style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", border: "none", borderRadius: 14, padding: "16px 40px", color: "#fff", fontSize: 17, fontWeight: 800, cursor: "pointer" }}>
              Start Free Today →
            </button>
          </div>
        </section>
        <footer style={{ textAlign: "center", padding: "20px", color: t.muted, fontSize: 13, borderTop: `1px solid ${t.border}` }}>
          © 2025 PrepMaster AI · Built with Claude AI · All rights reserved
        </footer>
      </div>
    );
  }

  // ── MAIN APP (authenticated) ──
  const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "topics", label: "Topics", icon: "📚" },
    { id: "tests", label: "Mock Tests", icon: "📝" },
    { id: "ai-practice", label: "AI Practice", icon: "🤖" },
    { id: "companies", label: "Companies", icon: "🏢" },
    { id: "leaderboard", label: "Leaderboard", icon: "🏆" },
    { id: "interviews", label: "Interviews", icon: "💬" },
    { id: "roadmap", label: "Roadmap", icon: "🗺️" },
    { id: "resume", label: "ATS Resume", icon: "📋" },
    { id: "notes", label: "Notes", icon: "📓" },
    { id: "admin", label: "Admin Panel", icon: "⚙️" },
  ];

  const Sidebar = () => (
    <div style={{ width: 240, background: t.surface, borderRight: `1px solid ${t.border}`, display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0, overflowY: "auto", flexShrink: 0 }}>
      <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${t.border}`, paddingBottom: 20 }}>
        <div style={{ fontSize: 24 }}>🎯</div>
        <div style={{ fontWeight: 900, fontSize: 18, color: t.text }}>PrepMaster <span style={{ color: t.accent }}>AI</span></div>
      </div>
      {/* User info */}
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>{user?.avatar}</div>
          <div>
            <div style={{ fontWeight: 700, color: t.text, fontSize: 13 }}>{user?.name}</div>
            <div style={{ color: t.success, fontSize: 11, fontWeight: 600 }}>🔥 {streak} day streak</div>
          </div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: "12px 12px" }}>
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)}
            style={{ width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: 10, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: activeTab === item.id ? 700 : 500, color: activeTab === item.id ? "#fff" : t.muted, background: activeTab === item.id ? "linear-gradient(135deg, #3b82f6, #8b5cf6)" : "transparent", marginBottom: 2, transition: "all 0.15s" }}>
            <span>{item.icon}</span> {item.label}
          </button>
        ))}
      </nav>
      <div style={{ padding: 16, borderTop: `1px solid ${t.border}` }}>
        <button onClick={() => setDark(!dark)} style={{ width: "100%", padding: "10px", background: t.card, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
          {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        <button onClick={() => { setUser(null); setPage("landing"); }} style={{ width: "100%", padding: "10px", background: "none", border: "none", color: t.muted, cursor: "pointer", fontSize: 13, marginTop: 6 }}>Sign Out</button>
      </div>
    </div>
  );

  // DASHBOARD
  const DashboardTab = () => (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: t.text }}>Good morning, {user?.name?.split(" ")[0]}! 👋</h1>
          <div style={{ color: t.muted, marginTop: 4 }}>Ready to crack your next assessment?</div>
        </div>
        <div style={{ background: "linear-gradient(135deg,#f59e0b22,#ef444422)", border: "1px solid #f59e0b44", borderRadius: 14, padding: "12px 20px", textAlign: "center" }}>
          <div style={{ fontSize: 28 }}>🔥</div>
          <div style={{ fontWeight: 800, color: "#f59e0b", fontSize: 22 }}>{streak}</div>
          <div style={{ fontSize: 12, color: t.muted }}>Day Streak</div>
        </div>
      </div>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        <StatCard label="Questions Solved" value="1,284" icon="✅" color="#10b981" delta="+48" dark={dark} />
        <StatCard label="Tests Attempted" value="23" icon="📝" color="#3b82f6" delta="+3" dark={dark} />
        <StatCard label="Avg Accuracy" value="74%" icon="🎯" color="#8b5cf6" delta="+2%" dark={dark} />
        <StatCard label="Rank" value="#6" icon="🏆" color="#f59e0b" dark={dark} />
      </div>
      {/* Weekly progress chart (CSS-based) */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 28 }}>
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
          <div style={{ fontWeight: 700, color: t.text, marginBottom: 20 }}>📈 Weekly Progress</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 100 }}>
            {[45, 68, 52, 88, 76, 92, 74].map((v, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", background: `linear-gradient(180deg, #3b82f6, #8b5cf6)`, height: `${v}%`, borderRadius: "4px 4px 0 0", minHeight: 4 }} />
                <div style={{ fontSize: 10, color: t.muted }}>{"SMTWTFS"[i]}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
          <div style={{ fontWeight: 700, color: t.text, marginBottom: 16 }}>⚠️ Weak Areas</div>
          {[["Data Structures", 30, "#ef4444"], ["SQL", 40, "#f59e0b"], ["Reasoning", 45, "#8b5cf6"]].map(([name, val, color]) => (
            <div key={name} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                <span style={{ color: t.text, fontWeight: 600 }}>{name}</span>
                <span style={{ color }}>{val}%</span>
              </div>
              <ProgressBar value={val} color={color} />
            </div>
          ))}
          <button onClick={() => setActiveTab("ai-practice")} style={{ marginTop: 12, width: "100%", padding: "9px", background: t.accent + "22", border: `1px solid ${t.accent}44`, borderRadius: 10, color: t.accent, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>
            Practice Weak Topics →
          </button>
        </div>
      </div>
      {/* Quick actions */}
      <div style={{ fontWeight: 700, color: t.text, marginBottom: 14, fontSize: 16 }}>⚡ Quick Actions</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
        {[
          { label: "Daily AI Practice", icon: "🤖", tab: "ai-practice", color: "#3b82f6" },
          { label: "Take Mock Test", icon: "📝", tab: "tests", color: "#8b5cf6" },
          { label: "Company Prep", icon: "🏢", tab: "companies", color: "#10b981" },
          { label: "Analyze Resume", icon: "📋", tab: "resume", color: "#f59e0b" },
        ].map(a => (
          <button key={a.tab} onClick={() => setActiveTab(a.tab)}
            style={{ background: a.color + "15", border: `1px solid ${a.color}33`, borderRadius: 14, padding: "18px", textAlign: "left", cursor: "pointer", display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 28 }}>{a.icon}</span>
            <span style={{ fontWeight: 700, color: t.text, fontSize: 15 }}>{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  // TOPICS
  const TopicsTab = () => (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 6 }}>📚 Topic-Wise Preparation</h2>
      <p style={{ color: t.muted, marginBottom: 24 }}>Master each topic from beginner to advanced</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {TOPICS.map(topic => (
          <div key={topic.id} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: "22px 24px", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${topic.color}22`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ fontSize: 36 }}>{topic.icon}</div>
                <div>
                  <div style={{ fontWeight: 800, color: t.text, fontSize: 15 }}>{topic.name}</div>
                  <div style={{ color: t.muted, fontSize: 12, marginTop: 2 }}>{topic.count} questions</div>
                </div>
              </div>
              <Badge color={topic.color}>{topic.progress}%</Badge>
            </div>
            <ProgressBar value={topic.progress} color={topic.color} height={8} />
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              {["Beginner", "Intermediate", "Advanced"].map((lvl, li) => (
                <button key={lvl} onClick={() => { setActiveTab("ai-practice"); showNotif(`Starting ${topic.name} - ${lvl} practice!`); }}
                  style={{ flex: 1, padding: "7px 4px", background: li === 0 ? topic.color + "22" : t.surface, border: `1px solid ${li === 0 ? topic.color + "44" : t.border}`, borderRadius: 8, color: li === 0 ? topic.color : t.muted, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // MOCK TESTS
  const TestsTab = () => {
    if (testActive && !showTestResult) {
      const q = FULL_TEST_QUESTIONS[Math.min(Object.keys(testAnswers).length, FULL_TEST_QUESTIONS.length - 1)];
      const qIdx = Object.keys(testAnswers).length;
      const total = FULL_TEST_QUESTIONS.length;
      return (
        <div style={{ padding: 24, maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: 18, color: t.text }}>{testActive.name}</div>
              <div style={{ color: t.muted, fontSize: 13 }}>Q{qIdx + 1} of {total}</div>
            </div>
            <div style={{ background: testTimer > testActive.duration * 50 ? "#ef444422" : "#10b98122", border: `1px solid ${testTimer > testActive.duration * 50 ? "#ef4444" : "#10b981"}44`, borderRadius: 10, padding: "8px 16px", fontWeight: 800, color: testTimer > testActive.duration * 50 ? "#ef4444" : "#10b981" }}>
              ⏱ {fmtTime(testActive.duration * 60 - testTimer)}
            </div>
          </div>
          <ProgressBar value={(qIdx / total) * 100} color="#3b82f6" height={6} />
          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: 32, marginTop: 20 }}>
            <Badge color={q.topic === "Aptitude" ? "#3b82f6" : q.topic === "Technical" ? "#8b5cf6" : "#10b981"}>{q.topic}</Badge>
            <div style={{ fontSize: 18, fontWeight: 700, color: t.text, margin: "16px 0 24px", lineHeight: 1.6 }}>{q.q}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {q.opts.map((opt, i) => (
                <button key={i} onClick={() => { setTestAnswers(p => ({ ...p, [q.id]: i })); if (qIdx + 1 >= total) { clearInterval(timerRef.current); setShowTestResult(true); } }}
                  style={{ padding: "14px 20px", background: testAnswers[q.id] === i ? t.accent + "22" : t.surface, border: `2px solid ${testAnswers[q.id] === i ? t.accent : t.border}`, borderRadius: 12, color: t.text, cursor: "pointer", textAlign: "left", fontSize: 15, fontWeight: testAnswers[q.id] === i ? 700 : 400, transition: "all 0.15s" }}>
                  {opt}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 24 }}>
              <button onClick={() => { if (!testAnswers[q.id] && testAnswers[q.id] !== 0) showNotif("Please select an answer first!", "error"); else if (qIdx + 1 >= total) { clearInterval(timerRef.current); setShowTestResult(true); } else setTestAnswers(p => ({ ...p, [q.id]: testAnswers[q.id] ?? -1 })); }}
                style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 12, padding: "12px 28px", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
                {qIdx + 1 >= total ? "Submit Test" : "Next →"}
              </button>
            </div>
          </div>
        </div>
      );
    }
    if (showTestResult) {
      const correct = FULL_TEST_QUESTIONS.filter(q => testAnswers[q.id] === q.ans).length;
      const pct = Math.round((correct / FULL_TEST_QUESTIONS.length) * 100);
      return (
        <div style={{ padding: 24, maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 24, padding: 40 }}>
            <div style={{ fontSize: 60, marginBottom: 12 }}>{pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "📚"}</div>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: t.text }}>{pct >= 80 ? "Excellent!" : pct >= 60 ? "Good Job!" : "Keep Practicing!"}</h2>
            <div style={{ fontSize: 56, fontWeight: 900, color: pct >= 70 ? t.success : t.warning, margin: "16px 0" }}>{pct}%</div>
            <div style={{ color: t.muted, marginBottom: 24 }}>{correct}/{FULL_TEST_QUESTIONS.length} correct · {fmtTime(testTimer)} taken</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 28 }}>
              {[["✅ Correct", correct, "#10b981"], ["❌ Wrong", FULL_TEST_QUESTIONS.length - correct, "#ef4444"], ["⏱ Time", fmtTime(testTimer), "#3b82f6"]].map(([l, v, c]) => (
                <div key={l} style={{ background: c + "15", border: `1px solid ${c}33`, borderRadius: 12, padding: 14 }}>
                  <div style={{ color: c, fontWeight: 800, fontSize: 22 }}>{v}</div>
                  <div style={{ color: t.muted, fontSize: 12 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => { setShowTestResult(false); setTestActive(null); setTestAnswers({}); setTestTimer(0); }} style={{ flex: 1, padding: 12, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, color: t.text, cursor: "pointer", fontWeight: 700 }}>Back to Tests</button>
              <button onClick={() => { setShowTestResult(false); setTestAnswers({}); setTestTimer(0); }} style={{ flex: 1, padding: 12, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 12, color: "#fff", cursor: "pointer", fontWeight: 700 }}>Retry Test</button>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div style={{ padding: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 6 }}>📝 Mock Tests</h2>
        <p style={{ color: t.muted, marginBottom: 24 }}>Company-specific timed assessments with detailed analysis</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
          {MOCK_TESTS.map(test => (
            <div key={test.id} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <Badge color={test.difficulty === "Hard" ? "#ef4444" : test.difficulty === "Medium" ? "#f59e0b" : "#10b981"}>{test.difficulty}</Badge>
                <span style={{ color: "#f59e0b", fontSize: 13, fontWeight: 700 }}>⭐ {test.rating}</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, color: t.text, marginBottom: 4 }}>{test.name}</div>
              <div style={{ color: t.muted, fontSize: 13, marginBottom: 16 }}>{test.attempts.toLocaleString()} attempts</div>
              <div style={{ display: "flex", gap: 16, marginBottom: 20, fontSize: 13 }}>
                <span style={{ color: t.muted }}>⏱ {test.duration} min</span>
                <span style={{ color: t.muted }}>❓ {test.questions} questions</span>
              </div>
              <button onClick={() => { setTestActive(test); setTestTimer(0); setTestAnswers({}); setShowTestResult(false); showNotif(`${test.name} started! Good luck! 🎯`); }}
                style={{ width: "100%", padding: "11px", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 11, color: "#fff", fontWeight: 700, cursor: "pointer" }}>
                Start Test →
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // AI PRACTICE
  const AIPracticeTab = () => (
    <div style={{ padding: 24, maxWidth: 760, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ fontSize: 36 }}>🤖</div>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text }}>AI-Powered Practice</h2>
          <p style={{ color: t.muted }}>Infinite fresh questions generated by Claude AI</p>
        </div>
      </div>
      <div style={{ background: "linear-gradient(135deg,#1e3a5f,#2d1b69)", borderRadius: 16, padding: "20px 24px", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ color: "#cbd5e1" }}>Questions adapt to your performance level in real-time</div>
        <button onClick={generateAIQuestion} disabled={aiLoading}
          style={{ background: aiLoading ? "#334155" : "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 12, padding: "11px 24px", color: "#fff", fontWeight: 700, cursor: aiLoading ? "not-allowed" : "pointer", fontSize: 15 }}>
          {aiLoading ? "🤔 Generating..." : "✨ Generate AI Question"}
        </button>
      </div>
      {aiLoading && (
        <div style={{ textAlign: "center", padding: 48 }}>
          <div style={{ fontSize: 48, animation: "spin 1s linear infinite", display: "inline-block" }}>⚙️</div>
          <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
          <div style={{ color: t.muted, marginTop: 12, fontSize: 15 }}>Claude AI is crafting a fresh question for you...</div>
        </div>
      )}
      {aiQuestion && !aiLoading && (
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: "28px 28px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
            <Badge color="#3b82f6">🤖 AI Generated</Badge>
            <Badge color="#8b5cf6">{aiQuestion.difficulty}</Badge>
            <Badge color="#10b981">{aiQuestion.topic}</Badge>
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: t.text, marginBottom: 24, lineHeight: 1.6 }}>{aiQuestion.question}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
            {aiQuestion.options.map((opt, i) => {
              let bg = t.surface, border = t.border, color = t.text;
              if (showResult) {
                if (i === aiQuestion.correct) { bg = "#10b98122"; border = "#10b981"; color = "#10b981"; }
                else if (i === selectedAnswer && i !== aiQuestion.correct) { bg = "#ef444422"; border = "#ef4444"; color = "#ef4444"; }
              } else if (i === selectedAnswer) { bg = t.accent + "22"; border = t.accent; color = t.accent; }
              return (
                <button key={i} onClick={() => { if (!showResult) setSelectedAnswer(i); }}
                  style={{ padding: "14px 18px", background: bg, border: `2px solid ${border}`, borderRadius: 12, color, cursor: showResult ? "default" : "pointer", textAlign: "left", fontSize: 15, fontWeight: i === selectedAnswer || (showResult && i === aiQuestion.correct) ? 700 : 400, transition: "all 0.15s" }}>
                  {showResult && i === aiQuestion.correct && "✅ "}{showResult && i === selectedAnswer && i !== aiQuestion.correct && "❌ "}{opt}
                </button>
              );
            })}
          </div>
          {!showResult ? (
            <button onClick={() => { if (selectedAnswer === null) { showNotif("Please select an answer!", "error"); return; } setShowResult(true); if (selectedAnswer === aiQuestion.correct) showNotif("🎉 Correct! Great job!"); else showNotif("❌ Incorrect. Review the explanation.", "error"); }}
              style={{ padding: "12px 28px", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
              Submit Answer
            </button>
          ) : (
            <div>
              <div style={{ background: "#10b98115", border: "1px solid #10b98144", borderRadius: 12, padding: 16, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, color: "#10b981", marginBottom: 4 }}>💡 Explanation</div>
                <div style={{ color: t.text, fontSize: 14, lineHeight: 1.6 }}>{aiQuestion.explanation}</div>
              </div>
              <button onClick={generateAIQuestion} style={{ padding: "12px 28px", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: "pointer" }}>
                Next Question →
              </button>
            </div>
          )}
        </div>
      )}
      {!aiQuestion && !aiLoading && (
        <div style={{ textAlign: "center", padding: "60px 20px", background: t.card, borderRadius: 18, border: `2px dashed ${t.border}` }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>🤖</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: t.text, marginBottom: 8 }}>AI Practice Ready</div>
          <div style={{ color: t.muted, marginBottom: 24 }}>Click "Generate AI Question" to get a fresh adaptive question powered by Claude AI</div>
          <button onClick={generateAIQuestion} style={{ padding: "13px 30px", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
            ✨ Start AI Practice
          </button>
        </div>
      )}
    </div>
  );

  // COMPANIES
  const CompaniesTab = () => {
    const [sel, setSel] = useState(null);
    const INFO = {
      TCS: { rounds: ["Online Assessment (NQT)","Technical Interview","HR Interview"], pattern: "NQT has 4 sections: Verbal, Reasoning, Numerical, Coding. 90 mins.", focus: ["Aptitude","Coding (Easy-Medium)","OOPS Concepts"], cutoff: "65-70%" },
      Infosys: { rounds: ["Online Test","Technical HR","Final HR"], pattern: "2 sections: Aptitude (25Q/35min) + Reasoning (15Q/25min) + Verbal (20Q/20min) + Coding (2Q/20min).", focus: ["Verbal","Coding","Problem Solving"], cutoff: "60%" },
      Amazon: { rounds: ["Online Assessment (2 coding)","Phone Screen","Virtual Loop (4-5 rounds)"], pattern: "2 coding questions in 70 mins. Focus on DSA. Bar raiser round included.", focus: ["DSA (Hard)","System Design","Leadership Principles"], cutoff: "Solve both problems" },
      Wipro: { rounds: ["WILP Test","Technical Interview","HR Round"], pattern: "80 MCQs in 75 mins. Easy aptitude + basic coding questions.", focus: ["Basic Aptitude","C/C++/Java Basics","Verbal"], cutoff: "55-60%" },
      Deloitte: { rounds: ["Cognitive Assessment","Technical Assessment","Case Interview","HR"], pattern: "Cognitive test + technical MCQs + 1-2 case study discussions.", focus: ["Logical Reasoning","Analytical","Communication"], cutoff: "70%" },
    };
    const data = sel ? INFO[sel] : null;
    return (
      <div style={{ padding: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 6 }}>🏢 Company-Specific Prep</h2>
        <p style={{ color: t.muted, marginBottom: 24 }}>Exact assessment patterns and preparation guides</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 24 }}>
          {Object.keys(INFO).map(c => (
            <button key={c} onClick={() => setSel(sel === c ? null : c)}
              style={{ padding: "9px 20px", background: sel === c ? "linear-gradient(135deg,#3b82f6,#8b5cf6)" : t.card, border: `1px solid ${sel === c ? "transparent" : t.border}`, borderRadius: 10, color: sel === c ? "#fff" : t.text, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
              {c}
            </button>
          ))}
          {COMPANIES.filter(c => !INFO[c]).map(c => (
            <button key={c} onClick={() => showNotif(`${c} pattern coming soon! 🚀`)} style={{ padding: "9px 20px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, color: t.muted, cursor: "pointer", fontSize: 14 }}>{c}</button>
          ))}
        </div>
        {data && (
          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: 28, animation: "fadeIn 0.3s ease" }}>
            <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); }}`}</style>
            <h3 style={{ fontSize: 22, fontWeight: 900, color: t.text, marginBottom: 20 }}>🏢 {sel} Assessment Pattern</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              <div>
                <div style={{ fontWeight: 700, color: t.accent, marginBottom: 10, fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>Selection Rounds</div>
                {data.rounds.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                    <div style={{ color: t.text, fontSize: 14, paddingTop: 3 }}>{r}</div>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: t.success, marginBottom: 10, fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>Focus Areas</div>
                {data.focus.map((f, i) => <div key={i} style={{ color: t.text, fontSize: 14, marginBottom: 6, display: "flex", gap: 8 }}><span style={{ color: t.success }}>✓</span>{f}</div>)}
                <div style={{ marginTop: 14, background: "#10b98115", border: "1px solid #10b98144", borderRadius: 10, padding: "10px 14px" }}>
                  <span style={{ color: t.muted, fontSize: 13 }}>Typical cutoff: </span>
                  <span style={{ color: "#10b981", fontWeight: 700 }}>{data.cutoff}</span>
                </div>
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <div style={{ fontWeight: 700, color: t.warning, marginBottom: 8, fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>Assessment Pattern</div>
                <div style={{ background: t.surface, borderRadius: 12, padding: 16, color: t.text, fontSize: 14, lineHeight: 1.7, border: `1px solid ${t.border}` }}>{data.pattern}</div>
              </div>
            </div>
            <button onClick={() => { setActiveTab("tests"); showNotif(`Loading ${sel} mock tests...`); }} style={{ marginTop: 20, padding: "12px 28px", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: "pointer" }}>
              Practice {sel} Mock Test →
            </button>
          </div>
        )}
      </div>
    );
  };

  // LEADERBOARD
  const LeaderboardTab = () => (
    <div style={{ padding: 24, maxWidth: 700, margin: "0 auto" }}>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 6 }}>🏆 Leaderboard</h2>
      <p style={{ color: t.muted, marginBottom: 24 }}>Weekly rankings based on questions solved and test scores</p>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        {["Weekly", "Monthly", "All Time"].map(p => (
          <button key={p} onClick={() => {}} style={{ padding: "8px 18px", background: p === "Weekly" ? "linear-gradient(135deg,#3b82f6,#8b5cf6)" : t.surface, border: `1px solid ${t.border}`, borderRadius: 10, color: p === "Weekly" ? "#fff" : t.text, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>{p}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {LEADERBOARD.map((u, i) => (
          <div key={i} style={{ background: u.isUser ? "linear-gradient(135deg,#1e3a5f,#2d1b69)" : t.card, border: `1px solid ${u.isUser ? "#3b82f644" : t.border}`, borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 22, minWidth: 32 }}>{u.badge}</div>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: u.isUser ? "linear-gradient(135deg,#f59e0b,#ef4444)" : "linear-gradient(135deg,#3b82f6,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>{u.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: t.text, fontSize: 15 }}>{u.name} {u.isUser ? "(You)" : ""}</div>
              <div style={{ color: t.muted, fontSize: 12 }}>🔥 {u.streak} day streak</div>
            </div>
            <div style={{ fontWeight: 800, fontSize: 18, color: u.rank <= 3 ? "#f59e0b" : t.accent }}>{u.score.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // INTERVIEWS
  const InterviewsTab = () => (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 6 }}>💬 Interview Experiences</h2>
      <p style={{ color: t.muted, marginBottom: 24 }}>Real experiences shared by candidates who cracked the interview</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {INTERVIEW_EXP.map((exp, i) => (
          <div key={i} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: 24 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 800, fontSize: 18, color: t.text }}>{exp.company}</span>
                  <Badge color="#3b82f6">{exp.role}</Badge>
                  <Badge color="#10b981">{exp.result}</Badge>
                  <span style={{ color: t.muted, fontSize: 13 }}>{exp.date}</span>
                </div>
                <div style={{ color: t.text, fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>{exp.summary}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {exp.tags.map(tag => <Badge key={tag} color="#8b5cf6">{tag}</Badge>)}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: t.muted, fontSize: 13 }}>by {exp.name}</div>
                <div style={{ color: t.muted, fontSize: 13 }}>{exp.rounds} rounds</div>
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => showNotif("Coming soon: Share your own experience! 🎉")} style={{ padding: 14, background: t.surface, border: `2px dashed ${t.border}`, borderRadius: 14, color: t.muted, cursor: "pointer", fontWeight: 600, fontSize: 15 }}>
          + Share Your Experience
        </button>
      </div>
    </div>
  );

  // ROADMAP
  const RoadmapTab = () => (
    <div style={{ padding: 24, maxWidth: 760, margin: "0 auto" }}>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 6 }}>🗺️ Career Roadmap</h2>
      <p style={{ color: t.muted, marginBottom: 24 }}>Personalized step-by-step preparation roadmap for your target role</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
        {Object.keys(ROADMAPS).map(role => (
          <button key={role} onClick={() => setSelectedRole(role)} style={{ padding: "9px 18px", background: selectedRole === role ? "linear-gradient(135deg,#3b82f6,#8b5cf6)" : t.surface, border: `1px solid ${t.border}`, borderRadius: 10, color: selectedRole === role ? "#fff" : t.text, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>{role}</button>
        ))}
      </div>
      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: 28 }}>
        <h3 style={{ fontWeight: 800, fontSize: 18, color: t.text, marginBottom: 20 }}>📍 {selectedRole} Roadmap</h3>
        {ROADMAPS[selectedRole].map((step, i) => (
          <div key={i} style={{ display: "flex", gap: 14, marginBottom: i < ROADMAPS[selectedRole].length - 1 ? 0 : 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: i < 3 ? "linear-gradient(135deg,#10b981,#06b6d4)" : i < 6 ? "linear-gradient(135deg,#3b82f6,#8b5cf6)" : "linear-gradient(135deg,#f59e0b,#ef4444)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>{i + 1}</div>
              {i < ROADMAPS[selectedRole].length - 1 && <div style={{ width: 2, flex: 1, background: t.border, margin: "4px 0", minHeight: 20 }} />}
            </div>
            <div style={{ paddingBottom: 24, flex: 1, paddingTop: 6 }}>
              <div style={{ fontWeight: 700, color: t.text, fontSize: 15 }}>{step}</div>
              <div style={{ color: t.muted, fontSize: 13, marginTop: 2 }}>{i < 3 ? "Foundation" : i < 6 ? "Core Skills" : "Advanced"}</div>
              <button onClick={() => { setActiveTab("topics"); showNotif(`Starting: ${step}`); }} style={{ marginTop: 8, padding: "6px 14px", background: t.accent + "22", border: `1px solid ${t.accent}44`, borderRadius: 8, color: t.accent, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>
                Start Learning →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ATS RESUME
  const ResumeTab = () => (
    <div style={{ padding: 24, maxWidth: 800, margin: "0 auto" }}>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 6 }}>📋 ATS Resume Analyzer</h2>
      <p style={{ color: t.muted, marginBottom: 24 }}>AI-powered analysis to optimize your resume for Applicant Tracking Systems</p>
      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: 28, marginBottom: 20 }}>
        <div style={{ fontWeight: 700, color: t.text, marginBottom: 12 }}>Paste your resume text below:</div>
        <textarea value={resumeText} onChange={e => setResumeText(e.target.value)} rows={8} placeholder="Paste your complete resume text here (include skills, education, experience, projects)..."
          style={{ width: "100%", padding: "14px 16px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, color: t.text, fontSize: 14, resize: "vertical", outline: "none", lineHeight: 1.6 }} />
        <button onClick={analyzeResume} disabled={aiLoading} style={{ marginTop: 14, padding: "12px 28px", background: aiLoading ? "#334155" : "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: aiLoading ? "not-allowed" : "pointer", fontSize: 15 }}>
          {aiLoading ? "🤔 Analyzing..." : "🤖 Analyze with AI"}
        </button>
      </div>
      {atsScore && (
        <div style={{ animation: "fadeIn 0.4s ease" }}>
          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 18, padding: 28, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20, flexWrap: "wrap" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 52, fontWeight: 900, color: atsScore.score >= 80 ? "#10b981" : atsScore.score >= 60 ? "#f59e0b" : "#ef4444" }}>{atsScore.score}</div>
                <div style={{ color: t.muted, fontSize: 13 }}>ATS Score</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 22, color: t.text, marginBottom: 4 }}>Grade: {atsScore.grade}</div>
                <div style={{ color: t.text, fontSize: 14, lineHeight: 1.6 }}>{atsScore.summary}</div>
              </div>
            </div>
            <ProgressBar value={atsScore.score} color={atsScore.score >= 80 ? "#10b981" : atsScore.score >= 60 ? "#f59e0b" : "#ef4444"} height={10} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div style={{ background: "#10b98115", border: "1px solid #10b98144", borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 700, color: "#10b981", marginBottom: 12 }}>✅ Strengths</div>
              {atsScore.strengths.map((s, i) => <div key={i} style={{ color: t.text, fontSize: 14, marginBottom: 6, display: "flex", gap: 8 }}><span style={{ color: "#10b981" }}>•</span>{s}</div>)}
            </div>
            <div style={{ background: "#ef444415", border: "1px solid #ef444444", borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 700, color: "#ef4444", marginBottom: 12 }}>⚠️ Improvements</div>
              {atsScore.improvements.map((s, i) => <div key={i} style={{ color: t.text, fontSize: 14, marginBottom: 6, display: "flex", gap: 8 }}><span style={{ color: "#ef4444" }}>•</span>{s}</div>)}
            </div>
          </div>
          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: 20 }}>
            <div style={{ fontWeight: 700, color: t.text, marginBottom: 12 }}>🔍 Keyword Analysis</div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: t.muted, fontSize: 13, marginBottom: 6 }}>Found Keywords:</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{atsScore.keywords_found.map(k => <Badge key={k} color="#10b981">{k}</Badge>)}</div>
            </div>
            <div>
              <div style={{ color: t.muted, fontSize: 13, marginBottom: 6 }}>Missing Keywords (add these!):</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{atsScore.keywords_missing.map(k => <Badge key={k} color="#ef4444">{k}</Badge>)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // NOTES
  const NotesTab = () => (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 24 }}>📓 My Notes</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 20, alignItems: "start" }}>
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 20 }}>
          <div style={{ fontWeight: 700, color: t.text, marginBottom: 14 }}>Add Note</div>
          <input placeholder="Title" value={newNote.title} onChange={e => setNewNote(p => ({ ...p, title: e.target.value }))} style={{ width: "100%", padding: "10px 12px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, marginBottom: 10, outline: "none", fontSize: 14 }} />
          <input placeholder="Topic" value={newNote.topic} onChange={e => setNewNote(p => ({ ...p, topic: e.target.value }))} style={{ width: "100%", padding: "10px 12px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, marginBottom: 10, outline: "none", fontSize: 14 }} />
          <textarea placeholder="Write your notes..." value={newNote.content} onChange={e => setNewNote(p => ({ ...p, content: e.target.value }))} rows={5} style={{ width: "100%", padding: "10px 12px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, marginBottom: 10, outline: "none", fontSize: 14, resize: "vertical" }} />
          <button onClick={() => { if (!newNote.title) { showNotif("Please add a title!", "error"); return; } setNotes(p => [...p, { id: Date.now(), ...newNote }]); setNewNote({ title: "", content: "", topic: "" }); showNotif("Note saved! 📝"); }} style={{ width: "100%", padding: "10px", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            Save Note
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {notes.map(note => (
            <div key={note.id} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontWeight: 700, color: t.text, fontSize: 16 }}>{note.title}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  {note.topic && <Badge color="#8b5cf6">{note.topic}</Badge>}
                  <button onClick={() => { setNotes(p => p.filter(n => n.id !== note.id)); showNotif("Note deleted"); }} style={{ background: "none", border: "none", color: t.muted, cursor: "pointer", fontSize: 16 }}>×</button>
                </div>
              </div>
              <div style={{ color: t.text, fontSize: 14, lineHeight: 1.6 }}>{note.content}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ADMIN PANEL
  const AdminTab = () => (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 6 }}>⚙️ Admin Panel</h2>
      <p style={{ color: t.muted, marginBottom: 24 }}>Manage questions, tests, users, and platform analytics</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[["Total Users","50,247","👥","#3b82f6"],["Questions Bank","2,847","❓","#8b5cf6"],["Tests Created","156","📝","#10b981"],["Daily Active","3,420","🔥","#f59e0b"]].map(([l,v,i,c]) => (
          <StatCard key={l} label={l} value={v} icon={i} color={c} dark={dark} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {[
          { title: "Manage Questions", desc: "Add, edit, delete questions with topic and difficulty tags", icon: "❓", actions: ["Add Question", "Bulk Import", "Review Queue"] },
          { title: "Test Builder", desc: "Create custom mock tests with time limits and scoring rules", icon: "📝", actions: ["New Test", "Templates", "Schedule"] },
          { title: "User Management", desc: "View user progress, reset passwords, manage subscriptions", icon: "👥", actions: ["View Users", "Analytics", "Export"] },
          { title: "Analytics Dashboard", desc: "Platform metrics, popular topics, completion rates", icon: "📊", actions: ["Traffic", "Engagement", "Reports"] },
        ].map((card, i) => (
          <div key={i} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>{card.icon}</div>
            <div style={{ fontWeight: 800, color: t.text, fontSize: 17, marginBottom: 6 }}>{card.title}</div>
            <div style={{ color: t.muted, fontSize: 13, marginBottom: 16, lineHeight: 1.5 }}>{card.desc}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {card.actions.map(a => (
                <button key={a} onClick={() => showNotif(`${a} panel opening... 🚀`)} style={{ padding: "7px 14px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{a}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTab = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardTab />;
      case "topics": return <TopicsTab />;
      case "tests": return <TestsTab />;
      case "ai-practice": return <AIPracticeTab />;
      case "companies": return <CompaniesTab />;
      case "leaderboard": return <LeaderboardTab />;
      case "interviews": return <InterviewsTab />;
      case "roadmap": return <RoadmapTab />;
      case "resume": return <ResumeTab />;
      case "notes": return <NotesTab />;
      case "admin": return <AdminTab />;
      default: return <DashboardTab />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, fontFamily: "'Sora', 'Nunito', sans-serif", display: "flex" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800;900&display=swap'); * { box-sizing: border-box; } textarea, input { font-family: inherit; } ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; } @keyframes slideIn { from { transform: translateY(-20px); opacity: 0; } to { transform: translateY(0); opacity: 1; }}`}</style>

      {/* Notification */}
      {notification && (
        <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, background: notification.type === "error" ? "#ef444422" : "#10b98122", border: `1px solid ${notification.type === "error" ? "#ef4444" : "#10b981"}`, borderRadius: 12, padding: "12px 20px", color: notification.type === "error" ? "#ef4444" : "#10b981", fontWeight: 700, animation: "slideIn 0.3s ease", backdropFilter: "blur(10px)", maxWidth: 320 }}>
          {notification.msg}
        </div>
      )}

      {/* Sidebar desktop */}
      <div style={{ display: "flex", width: "100%", maxWidth: "100vw" }}>
        <div className="sidebar-desktop" style={{ display: "block" }}>
          <Sidebar />
        </div>

        {/* Main content */}
        <main style={{ flex: 1, overflowY: "auto", overflowX: "hidden", maxHeight: "100vh" }}>
          {/* Top bar */}
          <div style={{ padding: "14px 24px", borderBottom: `1px solid ${t.border}`, background: t.surface, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(20px)" }}>
            <div style={{ fontWeight: 700, color: t.text, fontSize: 16 }}>
              {NAV_ITEMS.find(n => n.id === activeTab)?.icon} {NAV_ITEMS.find(n => n.id === activeTab)?.label}
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ background: "#f59e0b22", border: "1px solid #f59e0b44", borderRadius: 10, padding: "6px 12px", fontSize: 13, fontWeight: 700, color: "#f59e0b" }}>🔥 {streak} streak</div>
              <button onClick={() => setDark(!dark)} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 10, padding: "7px 12px", color: t.text, cursor: "pointer", fontSize: 16 }}>{dark ? "☀️" : "🌙"}</button>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>{user?.avatar}</div>
            </div>
          </div>
          {renderTab()}
        </main>
      </div>
    </div>
  );
}
