const { useState, useEffect } = React;

const JOBS = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechCorp",
    location: "Lagos",
    type: "Full-time",
    salary: 3500000,
    currency: "NGN",
    skills: ["JavaScript", "React", "CSS"],
    trendingScore: 70,
    posted: "2025-08-20",
    link: "#"
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "DataSystems",
    location: "Abuja",
    type: "Contract",
    salary: 4200000,
    currency: "NGN",
    skills: ["Java", "Spring Boot", "SQL"],
    trendingScore: 55,
    posted: "2025-08-15",
    link: "#"
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Pixel Studios",
    location: "Lagos",
    type: "Full-time",
    salary: 2800000,
    currency: "NGN",
    skills: ["Figma", "Adobe XD", "Prototyping"],
    trendingScore: 65,
    posted: "2025-08-22",
    link: "#"
  },
  {
    id: 4,
    title: "Data Scientist",
    company: "Insight Analytics",
    location: "Abuja",
    type: "Full-time",
    salary: 6000000,
    currency: "NGN",
    skills: ["Python", "TensorFlow", "SQL"],
    trendingScore: 85,
    posted: "2025-08-18",
    link: "#"
  },
  {
    id: 5,
    title: "Cybersecurity Analyst",
    company: "SecureNet",
    location: "Port Harcourt",
    type: "Full-time",
    salary: 4800000,
    currency: "NGN",
    skills: ["Network Security", "Firewalls", "Linux"],
    trendingScore: 75,
    posted: "2025-08-21",
    link: "#"
  },
  {
    id: 6,
    title: "Mobile App Developer",
    company: "AppWave",
    location: "Lagos",
    type: "Contract",
    salary: 4000000,
    currency: "NGN",
    skills: ["Flutter", "Dart", "Firebase"],
    trendingScore: 62,
    posted: "2025-08-19",
    link: "#"
  },
  {
    id: 7,
    title: "Cloud Engineer",
    company: "SkyTech",
    location: "Abuja",
    type: "Full-time",
    salary: 5500000,
    currency: "NGN",
    skills: ["AWS", "Docker", "Kubernetes"],
    trendingScore: 80,
    posted: "2025-08-17",
    link: "#"
  },
  {
    id: 8,
    title: "Digital Marketer",
    company: "Brandify",
    location: "Lagos",
    type: "Part-time",
    salary: 1500000,
    currency: "NGN",
    skills: ["SEO", "Google Ads", "Content Marketing"],
    trendingScore: 50,
    posted: "2025-08-16",
    link: "#"
  },
  {
    id: 9,
    title: "Project Manager",
    company: "AgileWorks",
    location: "Enugu",
    type: "Full-time",
    salary: 5200000,
    currency: "NGN",
    skills: ["Scrum", "Agile", "Leadership"],
    trendingScore: 78,
    posted: "2025-08-12",
    link: "#"
  },
  {
    id: 10,
    title: "Business Analyst",
    company: "Vision Consulting",
    location: "Lagos",
    type: "Hybrid",
    salary: 3000000,
    currency: "NGN",
    skills: ["Excel", "SQL", "Communication"],
    trendingScore: 60,
    posted: "2025-08-14",
    link: "#"
  },
  {
    id: 11,
    title: "Content Writer",
    company: "StoryHub",
    location: "Ibadan",
    type: "Remote",
    salary: 1800000,
    currency: "NGN",
    skills: ["Copywriting", "SEO", "Research"],
    trendingScore: 45,
    posted: "2025-08-11",
    link: "#"
  },
  {
    id: 12,
    title: "DevOps Engineer",
    company: "Pipeline Labs",
    location: "Lagos",
    type: "Full-time",
    salary: 6500000,
    currency: "NGN",
    skills: ["CI/CD", "Jenkins", "Kubernetes"],
    trendingScore: 88,
    posted: "2025-08-10",
    link: "#"
  },
  {
    id: 13,
    title: "AI Engineer",
    company: "NeuroTech",
    location: "Abuja",
    type: "Full-time",
    salary: 7000000,
    currency: "NGN",
    skills: ["Python", "Machine Learning", "Deep Learning"],
    trendingScore: 90,
    posted: "2025-08-09",
    link: "#"
  },
  {
    id: 14,
    title: "Graphic Designer",
    company: "Creative Minds",
    location: "Lagos",
    type: "Remote",
    salary: 2200000,
    currency: "NGN",
    skills: ["Photoshop", "Illustrator", "Canva"],
    trendingScore: 58,
    posted: "2025-08-08",
    link: "#"
  },
  {
    id: 15,
    title: "Full Stack Developer",
    company: "StackHub",
    location: "Port Harcourt",
    type: "Full-time",
    salary: 5000000,
    currency: "NGN",
    skills: ["JavaScript", "Node.js", "React", "MongoDB"],
    trendingScore: 82,
    posted: "2025-08-07",
    link: "#"
  },
  {
    id: 16,
    title: "HR Manager",
    company: "PeopleFirst",
    location: "Lagos",
    type: "Hybrid",
    salary: 3500000,
    currency: "NGN",
    skills: ["Recruitment", "Employee Relations", "HR Policies"],
    trendingScore: 52,
    posted: "2025-08-06",
    link: "#"
  },
  {
    id: 17,
    title: "Sales Executive",
    company: "Global Trade Ltd",
    location: "Enugu",
    type: "Full-time",
    salary: 2500000,
    currency: "NGN",
    skills: ["Negotiation", "CRM", "Communication"],
    trendingScore: 49,
    posted: "2025-08-05",
    link: "#"
  },
  {
    id: 18,
    title: "System Administrator",
    company: "NetCare",
    location: "Abuja",
    type: "Full-time",
    salary: 4000000,
    currency: "NGN",
    skills: ["Linux", "Networking", "Troubleshooting"],
    trendingScore: 67,
    posted: "2025-08-04",
    link: "#"
  },
  {
    id: 19,
    title: "Customer Support Specialist",
    company: "HelpDesk Pro",
    location: "Lagos",
    type: "Remote",
    salary: 1800000,
    currency: "NGN",
    skills: ["Customer Service", "Communication", "CRM"],
    trendingScore: 43,
    posted: "2025-08-03",
    link: "#"
  },
  {
    id: 20,
    title: "Blockchain Developer",
    company: "CryptoWave",
    location: "Abuja",
    type: "Full-time",
    salary: 7200000,
    currency: "NGN",
    skills: ["Solidity", "Ethereum", "Smart Contracts"],
    trendingScore: 91,
    posted: "2025-08-02",
    link: "#"
  },
  {
    id: 21,
    title: "Product Manager",
    company: "InnovateHub",
    location: "Lagos",
    type: "Full-time",
    salary: 5800000,
    currency: "NGN",
    skills: ["Product Strategy", "Agile", "Roadmaps"],
    trendingScore: 77,
    posted: "2025-08-01",
    link: "#"
  },
  {
    id: 22,
    title: "Virtual Assistant",
    company: "QualityWorks",
    location: "Lagos",
    type: "Full-time",
    salary: 32000000,
    currency: "NGN",
    skills: ["Google Workspace", "Canva", "Problem Solving"],
    trendingScore: 61,
    posted: "2025-07-30",
    link: "#"
  }
];

function App() {
  const [tab, setTab] = useState("recommended");
  const [query, setQuery] = useState("");
  const [skills, setSkills] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [minSalary, setMinSalary] = useState("");
  const [saved, setSaved] = useState([]);

  // Load saved jobs
  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("jm_saved_jobs") || "[]");
    setSaved(s);
  }, []);

  useEffect(() => {
    localStorage.setItem("jm_saved_jobs", JSON.stringify(saved));
  }, [saved]);

  const filterJobs = () => {
    return JOBS.filter((j) => {
      const q = query.toLowerCase();
      const matchQ = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q);
      const matchSkills = !skills || skills.split(",").map(s=>s.trim().toLowerCase())
        .some(s => j.skills.map(x=>x.toLowerCase()).includes(s));
      const matchLoc = !location || j.location.toLowerCase() === location.toLowerCase();
      const matchType = !type || j.type.toLowerCase() === type.toLowerCase();
      const matchSalary = !minSalary || j.salary >= parseInt(minSalary);
      return matchQ && matchSkills && matchLoc && matchType && matchSalary;
    });
  };

  let jobs = filterJobs();
  if (tab === "saved") {
    jobs = jobs.filter(j => saved.includes(j.id));
  } else if (tab === "trending") {
    jobs = [...jobs].sort((a,b)=>b.trendingScore - a.trendingScore);
  }

  const toggleSave = (id) => {
    setSaved(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]);
  };

  const recommendSimilar = (id) => {
    const base = JOBS.find(j=>j.id===id);
    if (!base) return;
    setSkills(base.skills.slice(0,2).join(","));
    setTab("recommended");
  };

  const fmtSalary = (n,currency) =>
    new Intl.NumberFormat("en-NG",{style:"currency",currency,maximumFractionDigits:0}).format(n)+"/yr";

  const daysAgo = (dateStr) => {
    const d = Math.floor((Date.now()-new Date(dateStr))/86400000);
    if (d<=0) return "Posted today";
    if (d===1) return "Posted yesterday";
    return `Posted ${d} days ago`;
  };

  return (
    <div>
      <h1>Job Recommendations</h1>
      <p className="muted">Search, filter and save jobs. Click “Recommend Similar” on any job to get smarter matches.</p>

      {/* Filters */}
      <div className="filters-bar">
        <input placeholder="Search title, company or skills…" value={query} onChange={e=>setQuery(e.target.value)} />
        <input placeholder="Skills (comma-separated)" value={skills} onChange={e=>setSkills(e.target.value)} />
        <input placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)} />
        <input placeholder="Job type" value={type} onChange={e=>setType(e.target.value)} />
        <input type="number" placeholder="Min salary" value={minSalary} onChange={e=>setMinSalary(e.target.value)} />
        <div className="filter-actions">
          <button className="btn" onClick={()=>setTab("recommended")}>Search</button>
          <button className="ghost" onClick={()=>{setQuery("");setSkills("");setLocation("");setType("");setMinSalary("");}}>Clear</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabbar">
        <button className={tab==="recommended"?"tab active":"tab"} onClick={()=>setTab("recommended")}>
          Recommended <span id="count-recommended" className="count">{filterJobs().length}</span>
        </button>
        <button className={tab==="trending"?"tab active":"tab"} onClick={()=>setTab("trending")}>
          Trending <span id="count-trending" className="count">{JOBS.length}</span>
        </button>
        <button className={tab==="saved"?"tab active":"tab"} onClick={()=>setTab("saved")}>
          Saved <span id="count-saved" className="count">{saved.length}</span>
        </button>
      </div>

      {/* Job Results */}
      <div id="jobList" className="job-list">
        {!jobs.length && <div className="empty-state"><div className="empty-emoji">😕</div><p>No jobs found.</p></div>}
        {jobs.map(j=>(
          <div key={j.id} className="job-card">
            <div className="job-header">
              <div>
                <h3 className="job-title">{j.title}</h3>
                <div className="job-meta">{j.company} • {j.location} • {j.type}</div>
              </div>
              <span className="badge">{j.type}</span>
            </div>
            <p className="salary">{fmtSalary(j.salary, j.currency)}</p>
            <div className="tags">{j.skills.map((s,i)=><span key={i} className="tag">{s}</span>)}</div>
            <div className="job-actions">
              <a href={j.link} target="_blank" className="small-btn">View</a>
              <button onClick={()=>recommendSimilar(j.id)} className="small-btn">Recommend Similar</button>
              <button onClick={()=>toggleSave(j.id)} className={"small-btn "+(saved.includes(j.id)?"unsave":"")}>
                {saved.includes(j.id)?"Unsave":"Save"}
              </button>
            </div>
            <div className="posted">{daysAgo(j.posted)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);