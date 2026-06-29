import React, { useState, useEffect } from "react";
import {
  Sparkles,
  BookOpen,
  Search,
  CheckCircle,
  HelpCircle,
  Code,
  Map,
  FileText,
  Layout,
  MessageSquare,
  ArrowRight,
  TrendingUp,
  Cpu,
  Bookmark,
  Share2,
  Trash2,
  ArrowLeft,
  ChevronRight,
  User,
  Users,
  Settings,
  Flame,
  Terminal,
  Database,
  Play,
  Download,
  Copy,
  Check,
  Award,
  Book,
  Calendar,
  AlertCircle
} from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Markdown } from "./components/Markdown";
import {
  ProjectIdea,
  GuideSection,
  ProjectGuide,
  VivaQuestion,
  Slide,
  CollegeDocs,
  CodeFile,
  UIColor,
  UIPage,
  UIPlan,
  RoadmapItem,
  ChatMessage,
  SavedProject
} from "./types";

// Standard preset categories for quick browse/smart search
const DOMAIN_CATEGORIES = [
  { id: "ai", label: "AI & Machine Learning", icon: Cpu, count: 42 },
  { id: "iot", label: "IoT & Hardware", icon: Flame, count: 18 },
  { id: "web", label: "Web Development", icon: Layout, count: 35 },
  { id: "mobile", label: "Mobile Applications", icon: BookOpen, count: 24 },
  { id: "cloud", label: "Cloud Computing", icon: Database, count: 15 },
  { id: "cyber", label: "Cyber Security", icon: Terminal, count: 12 },
];

const PRESET_RECENT_PROJECTS: SavedProject[] = [
  {
    id: "preset-1",
    idea: {
      id: "preset-idea-1",
      title: "FaceTrack: Deep Learning Smart Attendance",
      description: "Auto-attendance system using python, face_recognition, and MySQL database for automated student login verification.",
      difficulty: "Intermediate",
      techStack: ["Python", "OpenCV", "MySQL", "Flask"],
      duration: "4 Weeks"
    },
    savedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    lastSelectedFramework: "Python & Flask",
    guide: {
      title: "FaceTrack: Deep Learning Smart Attendance",
      sections: [
        {
          title: "Abstract",
          icon: "file-text",
          content: "Manual student attendance marking in universities is time-consuming, error-prone, and highly susceptible to proxy entries. This project presents **FaceTrack**, an automated, computer vision-based attendance management system. Using deep neural networks, FaceTrack captures high-definition video streams from class entrances or classroom ceilings, detects student faces using Multi-Task Cascaded Convolutional Networks (MTCNN), extracts high-fidelity face embeddings using FaceNet, and matches them against a pre-registered student face database in real-time. Verified logs are directly populated into a centralized SQL database, with automated SMS/Email alerts delivered to parents or absent pupils. Results demonstrate an average recognition rate of **97.8%** under standard classroom lighting, slashing marking duration from 10 minutes to under 5 seconds."
        },
        {
          title: "Database Design",
          icon: "database",
          content: "The system uses a relational database to maintain integrity across student data, lectures, and logged logs.\n\n### Tables Schema\n\n| Table Name | Field | Type | Constraint | Description |\n| :--- | :--- | :--- | :--- | :--- |\n| **Students** | `student_id` | VARCHAR(12) | PRIMARY KEY | Unique University Roll Number |\n| | `name` | VARCHAR(100) | NOT NULL | Student Full Name |\n| | `department` | VARCHAR(50) | NOT NULL | Department Name (e.g., CSE) |\n| | `face_embedding` | BLOB | NOT NULL | 128-dimensional vectorized face encoding |\n| **Attendance_Logs** | `log_id` | INT | AUTO_INCREMENT, PK | Unique log ID |\n| | `student_id` | VARCHAR(12) | FOREIGN KEY | References Students(student_id) |\n| | `timestamp` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Date and accurate time of entry |\n| | `status` | VARCHAR(10) | CHECK (status IN ('PRESENT', 'LATE')) | Student arrival status |"
        },
        {
          title: "Proposed System Architecture",
          icon: "cpu",
          content: "The proposed FaceTrack system consists of three distinct modules:\n\n1. **Data Acquisition Pipeline**: Captures classroom frame streams from a high-definition IP camera.\n2. **AI Inference Server**: Detects facial bounding coordinates, aligns frames, performs vector generation, and computes Euclidean cosine similarity matrices.\n3. **Relational Management Ledger**: Inserts logs into SQL and triggers active web dashboards via WebSockets."
        }
      ]
    },
    docs: {
      abstract: "FaceTrack is an automated, high-precision computer vision smart attendance client. It utilizes FaceNet CNN models on local edge-computing devices to process video streams in less than 50 milliseconds per student, securely pushing presence logs directly to MySQL backend clusters.",
      synopsis: "### Objectives\n- Automate university-level attendance logging securely using facial markers.\n- Limit buddy-punching and proxies completely.\n- Render responsive progress graphs to staff.\n\n### Methodology\n1. Register students by filming brief 3-second portrait sweeps.\n2. Deploy high-definition classroom camera running on a Raspberry Pi or locally-networked server.\n3. Match frames dynamically to stored embeddings using lightweight K-Nearest Neighbors classifiers.",
      proposal: "# Academic Project Proposal\n**Project Title:** FaceTrack: Smart Computer Vision Attendance Ledger\n**Department:** Computer Science & Engineering\n**Supervisor:** Dr. K. Ranganathan\n\n**Key Innovations:**\n- Real-time video-stream batch frame inference.\n- Edge-capable offline classification requiring zero cloud costs.\n- Immediate cloud server sync with Twilio notification API.",
      ieeeReport: "### IEEE Project Synopsis Outline\n\n#### Section I: Introduction\n- Background on computer-aided automation inside higher-ed classrooms.\n\n#### Section II: Related Works\n- Comparison of RFID badges, traditional finger-print scanners, and historical Haar-cascade techniques.\n\n#### Section III: Proposed Methodology\n- Detailed formula descriptions of FaceNet's Triplet Loss functions and KNN thresholding constraints.",
      vivaQuestions: [
        {
          question: "How does the system handle changes in lighting or facial hair?",
          answer: "By utilizing the FaceNet model trained on MS-Celeb-1M, which targets invariant facial landmarks like eye spacing, nose bridge angles, and jaw contours. Additionally, applying histogram equalization techniques at pre-processing resolves minor shadow errors."
        },
        {
          question: "What classifier is deployed for matching the embeddings?",
          answer: "We employ a lightweight support vector machine (SVM) classifier or a simple Euclidean distance check with a preset threshold of 0.6."
        }
      ],
      pptOutline: [
        {
          slideNo: 1,
          title: "FaceTrack Smart Attendance",
          points: [
            "A Deep Learning-Based Attendance Tracker",
            "Built with Python, OpenCV, and Flask",
            "Presented by: CSE Team Omega"
          ]
        },
        {
          slideNo: 2,
          title: "The Problem & Objective",
          points: [
            "Traditional attendance marking wastes 10-15 minutes of every lecture",
            "High rate of proxy logs",
            "Objective: Seamless contactless automated recognition"
          ]
        }
      ],
      resumeSnippet: "Designed and built 'FaceTrack', an automated, real-time facial recognition attendance system in Python utilizing OpenCV and FaceNet CNN. Accomplished a 97.8% recognition accuracy rate in classroom environments and integrated an automated log export system using a Python-MySQL stack.",
      demoScript: "1. Open the Admin dashboard webpage.\n2. Click 'Start Live Stream Scan' to trigger the class camera feed.\n3. Walk past the camera. Your name should pop up in a green badge on screen in real-time.\n4. Show the updated Database records reflecting 'PRESENT' status instantly."
    },
    codeFiles: [
      {
        path: "database/schema.sql",
        language: "sql",
        content: `-- Database Schema for FaceTrack Smart Attendance\n\nCREATE DATABASE IF NOT EXISTS facetrack_db;\nUSE facetrack_db;\n\nCREATE TABLE students (\n    student_id VARCHAR(12) PRIMARY KEY,\n    name VARCHAR(100) NOT NULL,\n    department VARCHAR(50) NOT NULL,\n    face_embedding BLOB NOT NULL,\n    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE attendance_logs (\n    log_id INT AUTO_INCREMENT PRIMARY KEY,\n    student_id VARCHAR(12),\n    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,\n    status VARCHAR(10) DEFAULT 'PRESENT',\n    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE\n);`
      },
      {
        path: "app.py",
        language: "python",
        content: `# Flask Web Server for FaceTrack Attendance logs API\nimport os\nfrom flask import Flask, jsonify, request\nimport mysql.connector\n\napp = Flask(__name__)\n\n# Database connection configuration\ndef get_db_connection():\n    return mysql.connector.connect(\n        host=os.getenv("DB_HOST", "localhost"),\n        user=os.getenv("DB_USER", "root"),\n        password=os.getenv("DB_PASS", "password"),\n        database="facetrack_db"\n    )\n\n@app.route("/api/attendance", methods=["GET"])\ndef get_attendance():\n    try:\n        conn = get_db_connection()\n        cursor = conn.cursor(dictionary=True)\n        cursor.execute("""\n            SELECT a.log_id, s.name, s.student_id, s.department, a.timestamp, a.status\n            FROM attendance_logs a\n            JOIN students s ON a.student_id = s.student_id\n            ORDER BY a.timestamp DESC\n        """)\n        records = cursor.fetchall()\n        cursor.close()\n        conn.close()\n        return jsonify({"success": True, "records": records})\n    except Exception as e:\n        return jsonify({"success": False, "error": str(e)}), 500\n\nif __name__ == "__main__":\n    app.run(port=5000, debug=True)`
      }
    ],
    uiPlan: {
      colorPalette: [
        { hex: "#0f172a", name: "Slate Deep Background" },
        { hex: "#06b6d4", name: "Cyan Highlight Accent" },
        { hex: "#ffffff", name: "Clean Typography White" }
      ],
      pages: [
        {
          name: "Dashboard Landing",
          purpose: "Primary workspace overview and camera feed triggers",
          elements: ["Video stream canvas container", "Real-time recognition feed popups", "Attendance summary cards (Total Present, Late, Absent)"],
          designTip: "Place the camera feed in a glassmorphism container next to the recognition feed."
        }
      ],
      navigationFlow: "Sidebar -> Click Dashboard -> View Streams -> Click Students Directory -> Add Student face",
      layoutStyle: "Dark Modern Glassmorphic Dashboard with Cyan Glowing borders"
    },
    roadmap: [
      { day: "Day 1-2", phase: "Requirement Analysis", tasks: ["Setup python local environment", "Install OpenCV, Face Recognition, and PyMySQL", "Formulate DB triggers"], deliverables: "Verified environment setup with working OpenCV video tests", completed: true },
      { day: "Day 3-5", phase: "Database Setup", tasks: ["Configure MySQL schema", "Test manual user registration script using webcam embeddings"], deliverables: "SQL tables with mock face embedding BLOBs populated", completed: true },
      { day: "Day 6-10", phase: "Face Inference Engine", tasks: ["Implement facial coordinates detection", "Process vector computations with a threshold of 0.6", "Integrate database write triggers"], deliverables: "A Python script that prints 'Verified Student' when looking at camera", completed: false }
    ],
    chatHistory: [
      { id: "chat-1", role: "user", content: "Hi! FaceTrack attendance program-ah single-week-la build panna mudiyuma?", timestamp: "02:30 PM" },
      { id: "chat-2", role: "model", content: "Kandippa mudiyum buddy! 😉 Flask and OpenCV vechu direct simple-ah build panna solid 3 to 4 days podhum. Naan ungaluku complete files algorithm implementation generate panni tharen, clean-ah follow pannungah!", timestamp: "02:31 PM" }
    ]
  }
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>("dashboard"); // dashboard, idea-gen, project-builder, chat-mentor, college-docs, coding-asst, ui-planner, roadmap
  
  // Dashboard states
  const [savedProjects, setSavedProjects] = useState<SavedProject[]>(() => {
    const saved = localStorage.getItem("projectgen_saved_projects");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return PRESET_RECENT_PROJECTS; }
    }
    return PRESET_RECENT_PROJECTS;
  });

  const [favorites, setFavorites] = useState<string[]>(["preset-idea-1"]);
  const [currentProject, setCurrentProject] = useState<SavedProject | null>(PRESET_RECENT_PROJECTS[0]);

  // Project Idea Generator Form
  const [topic, setTopic] = useState<string>("");
  const [domain, setDomain] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [technology, setTechnology] = useState<string>("");
  const [difficulty, setDifficulty] = useState<string>("All");
  const [projectType, setProjectType] = useState<string>("Mini Project");
  const [teamType, setTeamType] = useState<string>("Individual");

  // Generated lists
  const [generatedIdeas, setGeneratedIdeas] = useState<ProjectIdea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<ProjectIdea | null>(null);
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState<boolean>(false);
  const [ideasError, setIdeasError] = useState<string | null>(null);

  // Dynamic builder loading states
  const [isBuildingGuide, setIsBuildingGuide] = useState<boolean>(false);
  const [isGeneratingDocs, setIsGeneratingDocs] = useState<boolean>(false);
  const [isGeneratingCode, setIsGeneratingCode] = useState<boolean>(false);
  const [isGeneratingUI, setIsGeneratingUI] = useState<boolean>(false);
  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState<boolean>(false);

  // Framework preference for code assistant
  const [customFramework, setCustomFramework] = useState<string>("React & Express Node.js");

  // AI Mentor Chat states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState<string>("");
  const [isChatSending, setIsChatSending] = useState<boolean>(false);

  // Language status display (computed dynamically from last typed search/prompt)
  const [detectedLanguage, setDetectedLanguage] = useState<string>("English");

  // Search filter
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Sync state with localstorage
  useEffect(() => {
    localStorage.setItem("projectgen_saved_projects", JSON.stringify(savedProjects));
  }, [savedProjects]);

  // Set initial selected project to current project state or default
  useEffect(() => {
    if (currentProject) {
      setChatMessages(currentProject.chatHistory || []);
    } else {
      setChatMessages([]);
    }
  }, [currentProject]);

  // Language auto-detection (Simple client-side keyword mapper for nice badge cues)
  const detectLanguageSimple = (text: string) => {
    const lower = text.toLowerCase();
    
    // Tanglish/Tamil markers
    if (
      lower.includes("venum") || 
      lower.includes("pannanum") || 
      lower.includes("iruku") || 
      lower.includes("enna") || 
      lower.includes("epdi") || 
      lower.includes("mudiyuma") ||
      lower.includes("vendu") ||
      lower.includes("tharuven") ||
      lower.includes("vechu")
    ) {
      setDetectedLanguage("Tanglish (Tamil-English)");
      return;
    }

    // Tamil Unicode block
    if (/[\u0B80-\u0BFF]/.test(text)) {
      setDetectedLanguage("Tamil");
      return;
    }

    // Hindi markers
    if (
      lower.includes("chahiye") || 
      lower.includes("kaise") || 
      lower.includes("karna") || 
      lower.includes("batao") || 
      lower.includes("hai") ||
      lower.includes("mera")
    ) {
      setDetectedLanguage("Hindi / Hinglish");
      return;
    }

    // Hindi Unicode block
    if (/[\u0900-\u097F]/.test(text)) {
      setDetectedLanguage("Hindi");
      return;
    }

    // Telugu Unicode block
    if (/[\u0C00-\u0C7F]/.test(text)) {
      setDetectedLanguage("Telugu");
      return;
    }

    // Malayalam Unicode block
    if (/[\u0D00-\u0D7F]/.test(text)) {
      setDetectedLanguage("Malayalam");
      return;
    }

    // Kannada Unicode block
    if (/[\u0C80-\u0CFF]/.test(text)) {
      setDetectedLanguage("Kannada");
      return;
    }

    // Normal Default
    if (text.length > 3) {
      setDetectedLanguage("English");
    }
  };

  const handleTopicChange = (val: string) => {
    setTopic(val);
    detectLanguageSimple(val);
  };

  // 1. POST /api/generate-ideas
  const generateProjectIdeas = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingIdeas(true);
    setIdeasError(null);

    try {
      const response = await fetch("/api/generate-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          domain,
          department,
          technology,
          difficulty,
          projectType,
          teamType,
        }),
      });

      const data = await response.json();
      if (data.success && data.ideas) {
        setGeneratedIdeas(data.ideas);
        if (data.ideas.length > 0) {
          setSelectedIdea(data.ideas[0]);
        }
      } else {
        setIdeasError(data.error || "Failed to generate project ideas.");
      }
    } catch (err: any) {
      setIdeasError(err.message || "Network error. Make sure your server is online.");
    } finally {
      setIsGeneratingIdeas(false);
    }
  };

  // 2. Build complete project specs from an idea
  const handleBuildSelectedProject = async (ideaToBuild: ProjectIdea) => {
    // Check if it already exists in saved projects
    const existing = savedProjects.find(
      (p) => p.idea.title.toLowerCase() === ideaToBuild.title.toLowerCase()
    );
    if (existing) {
      setCurrentProject(existing);
      setActiveTab("project-builder");
      return;
    }

    // Let's create a new project scaffolding
    const newProject: SavedProject = {
      id: "project-" + Date.now(),
      idea: ideaToBuild,
      savedAt: new Date().toISOString(),
      lastSelectedFramework: customFramework,
      roadmap: [
        { day: "Day 1-2", phase: "Requirement Definition", tasks: ["Establish core system layout", "Map data models"], deliverables: "Software Architecture Blueprint", completed: false },
        { day: "Day 3-4", phase: "Development Kickoff", tasks: ["Implement base APIs", "Initialize user interfaces"], deliverables: "Functional Core Prototypes", completed: false },
        { day: "Day 5-6", phase: "Testing & Tweaks", tasks: ["Inspect validation errors", "Refine component styling"], deliverables: "Tested Project Release", completed: false },
        { day: "Day 7", phase: "Final Documentation", tasks: ["Export college presentation deck", "Rehearse viva defense questions"], deliverables: "College Presentation Materials", completed: false }
      ]
    };

    // Append to list and set as current
    setSavedProjects((prev) => [newProject, ...prev]);
    setCurrentProject(newProject);
    setActiveTab("project-builder");

    // Trigger sequential async generation of all project components
    await triggerCompleteGeneration(newProject, ideaToBuild);
  };

  const triggerCompleteGeneration = async (targetProject: SavedProject, idea: ProjectIdea) => {
    // 1. Build Project Guide
    setIsBuildingGuide(true);
    try {
      const res = await fetch("/api/generate-project-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(idea),
      });
      const data = await res.json();
      if (data.success && data.guide) {
        setSavedProjects((prev) =>
          prev.map((p) =>
            p.id === targetProject.id ? { ...p, guide: data.guide } : p
          )
        );
        // Refresh currentProject state safely
        setCurrentProject((current) =>
          current?.id === targetProject.id ? { ...current, guide: data.guide } : current
        );
      }
    } catch (e) {
      console.error("Guide build failed", e);
    } finally {
      setIsBuildingGuide(false);
    }

    // 2. Generate College Docs
    setIsGeneratingDocs(true);
    try {
      const res = await fetch("/api/generate-college-docs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(idea),
      });
      const data = await res.json();
      if (data.success && data.docs) {
        setSavedProjects((prev) =>
          prev.map((p) =>
            p.id === targetProject.id ? { ...p, docs: data.docs } : p
          )
        );
        setCurrentProject((current) =>
          current?.id === targetProject.id ? { ...current, docs: data.docs } : current
        );
      }
    } catch (e) {
      console.error("Docs generation failed", e);
    } finally {
      setIsGeneratingDocs(false);
    }

    // 3. Generate Complete Code Files
    setIsGeneratingCode(true);
    try {
      const res = await fetch("/api/generate-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...idea, languageFramework: customFramework }),
      });
      const data = await res.json();
      if (data.success && data.files) {
        setSavedProjects((prev) =>
          prev.map((p) =>
            p.id === targetProject.id ? { ...p, codeFiles: data.files, lastSelectedFramework: customFramework } : p
          )
        );
        setCurrentProject((current) =>
          current?.id === targetProject.id ? { ...current, codeFiles: data.files, lastSelectedFramework: customFramework } : current
        );
      }
    } catch (e) {
      console.error("Code templates generation failed", e);
    } finally {
      setIsGeneratingCode(false);
    }

    // 4. Generate UI Designs
    setIsGeneratingUI(true);
    try {
      const res = await fetch("/api/generate-ui", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(idea),
      });
      const data = await res.json();
      if (data.success && data.uiPlan) {
        setSavedProjects((prev) =>
          prev.map((p) =>
            p.id === targetProject.id ? { ...p, uiPlan: data.uiPlan } : p
          )
        );
        setCurrentProject((current) =>
          current?.id === targetProject.id ? { ...current, uiPlan: data.uiPlan } : current
        );
      }
    } catch (e) {
      console.error("UI planning failed", e);
    } finally {
      setIsGeneratingUI(false);
    }

    // 5. Generate Roadmap Timeline
    setIsGeneratingRoadmap(true);
    try {
      const res = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(idea),
      });
      const data = await res.json();
      if (data.success && data.timeline) {
        setSavedProjects((prev) =>
          prev.map((p) =>
            p.id === targetProject.id ? { ...p, roadmap: data.timeline } : p
          )
        );
        setCurrentProject((current) =>
          current?.id === targetProject.id ? { ...current, roadmap: data.timeline } : current
        );
      }
    } catch (e) {
      console.error("Roadmap generation failed", e);
    } finally {
      setIsGeneratingRoadmap(false);
    }
  };

  // AI Mentor chat message handler
  const sendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || !currentProject) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      role: "user",
      content: userInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedHistory = [...chatMessages, userMsg];
    setChatMessages(updatedHistory);
    setUserInput("");
    setIsChatSending(true);
    detectLanguageSimple(userInput);

    try {
      const response = await fetch("/api/chat-mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: currentProject.idea.title,
          description: currentProject.idea.description,
          messages: updatedHistory,
          currentMessage: userMsg.content,
        }),
      });

      const data = await response.json();
      if (data.success && data.reply) {
        const modelMsg: ChatMessage = {
          id: "model-" + Date.now(),
          role: "model",
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        const finalHistory = [...updatedHistory, modelMsg];
        setChatMessages(finalHistory);
        
        // Save history inside current project
        setSavedProjects((prev) =>
          prev.map((p) =>
            p.id === currentProject.id ? { ...p, chatHistory: finalHistory } : p
          )
        );
      }
    } catch (err) {
      console.error("Error in AI mentor response", err);
    } finally {
      setIsChatSending(false);
    }
  };

  const toggleFavorite = (ideaId: string) => {
    if (favorites.includes(ideaId)) {
      setFavorites(favorites.filter((id) => id !== ideaId));
    } else {
      setFavorites([...favorites, ideaId]);
    }
  };

  const deleteProject = (projId: string) => {
    const updated = savedProjects.filter((p) => p.id !== projId);
    setSavedProjects(updated);
    if (currentProject?.id === projId) {
      const nextProj = updated.length > 0 ? updated[0] : null;
      setCurrentProject(nextProj);
      if (!nextProj) {
        setActiveTab("dashboard");
      }
    }
  };

  const toggleRoadmapTaskCompleted = (index: number) => {
    if (!currentProject || !currentProject.roadmap) return;
    const updatedRoadmap = currentProject.roadmap.map((item, idx) =>
      idx === index ? { ...item, completed: !item.completed } : item
    );
    
    setSavedProjects((prev) =>
      prev.map((p) =>
        p.id === currentProject.id ? { ...p, roadmap: updatedRoadmap } : p
      )
    );
    setCurrentProject((curr) =>
      curr ? { ...curr, roadmap: updatedRoadmap } : null
    );
  };

  // Smart Search logic
  const filteredSavedProjects = savedProjects.filter((p) => {
    const matchSearch =
      p.idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.idea.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.idea.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchSearch;
  });

  return (
    <div className={`min-h-screen ${darkMode ? "dark bg-[#050507] text-slate-100" : "bg-slate-50 text-gray-900"} flex flex-col font-sans transition-colors duration-300`}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onBack={activeTab !== "dashboard" ? () => setActiveTab("dashboard") : undefined}
        title={currentProject?.idea.title}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Modern Elegant Sidebar */}
        <aside className="hidden lg:flex w-64 flex-col bg-white dark:bg-[#0a0a0f] border-r border-gray-200/80 dark:border-white/5 shadow-xl">
          {/* Active project quick-card */}
          {currentProject && (
            <div className="p-4 border-b border-gray-100 dark:border-white/5">
              <div className="bg-slate-50 dark:bg-white/[0.03] rounded-2xl p-4 border border-gray-200/50 dark:border-white/5 shadow-inner">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-500 dark:text-cyan-400">
                    Active Mentor Path
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
                <h4 className="text-xs font-bold line-clamp-1 dark:text-white text-slate-800">
                  {currentProject.idea.title}
                </h4>
                
                {/* Completed ratio */}
                {currentProject.roadmap && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[10px] text-gray-500 dark:text-slate-400 mb-1">
                      <span>Development Status</span>
                      <span>
                        {Math.round(
                          (currentProject.roadmap.filter((r) => r.completed).length /
                            currentProject.roadmap.length) *
                            100
                        )}
                        %
                      </span>
                    </div>
                    <div className="w-full h-1 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full transition-all duration-500"
                        style={{
                          width: `${
                            (currentProject.roadmap.filter((r) => r.completed).length /
                              currentProject.roadmap.length) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 mb-2">
              Main Dashboard
            </p>
            <button
              onClick={() => setActiveTab("dashboard")}
              id="sidebar-dashboard-btn"
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "dashboard"
                  ? "bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-indigo-100/30 dark:border-white/5 shadow-sm"
                  : "text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-white/[0.02] hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Layout className="w-4.5 h-4.5" />
                <span>Overview Deck</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => setActiveTab("idea-gen")}
              id="sidebar-idea-gen-btn"
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "idea-gen"
                  ? "bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-indigo-100/30 dark:border-white/5 shadow-sm"
                  : "text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-white/[0.02] hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4.5 h-4.5 text-indigo-500" />
                <span>Idea Generator</span>
              </div>
              <span className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-rose-500/10 text-rose-500 uppercase">
                10x AI
              </span>
            </button>

            {currentProject && (
              <>
                <p className="px-3 pt-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 mb-2">
                  Project Workspace
                </p>

                <button
                  onClick={() => setActiveTab("project-builder")}
                  id="sidebar-builder-btn"
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "project-builder"
                      ? "bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-indigo-100/30 dark:border-white/5 shadow-sm"
                      : "text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-white/[0.02] hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4.5 h-4.5" />
                    <span>Project Architecture</span>
                  </div>
                  {isBuildingGuide && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("college-docs")}
                  id="sidebar-docs-btn"
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "college-docs"
                      ? "bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-indigo-100/30 dark:border-white/5 shadow-sm"
                      : "text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-white/[0.02] hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4.5 h-4.5" />
                    <span>College Docs Pack</span>
                  </div>
                  {isGeneratingDocs && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("coding-asst")}
                  id="sidebar-code-btn"
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "coding-asst"
                      ? "bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-indigo-100/30 dark:border-white/5 shadow-sm"
                      : "text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-white/[0.02] hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Code className="w-4.5 h-4.5" />
                    <span>AI Code Vault</span>
                  </div>
                  {isGeneratingCode && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("ui-planner")}
                  id="sidebar-ui-btn"
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "ui-planner"
                      ? "bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-indigo-100/30 dark:border-white/5 shadow-sm"
                      : "text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-white/[0.02] hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Layout className="w-4.5 h-4.5" />
                    <span>AI UI Blueprint</span>
                  </div>
                  {isGeneratingUI && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("roadmap")}
                  id="sidebar-roadmap-btn"
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "roadmap"
                      ? "bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-indigo-100/30 dark:border-white/5 shadow-sm"
                      : "text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-white/[0.02] hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Map className="w-4.5 h-4.5" />
                    <span>Progress Roadmap</span>
                  </div>
                  {isGeneratingRoadmap && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("chat-mentor")}
                  id="sidebar-mentor-btn"
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "chat-mentor"
                      ? "bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-indigo-100/30 dark:border-white/5 shadow-sm"
                      : "text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-white/[0.02] hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4.5 h-4.5" />
                    <span>Live Mentor Chat</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-cyan-400/15 text-cyan-400 uppercase tracking-wide">
                    Live
                  </span>
                </button>
              </>
            )}
          </nav>

          <div className="p-4 border-t border-gray-150 dark:border-white/5 text-center text-xs text-gray-400 dark:text-slate-500">
            <p>ProjectGen AI Workspace</p>
            <p className="text-[10px] mt-0.5">Secure AI-Sandbox Active</p>
          </div>
        </aside>

        {/* Main interactive area */}
        <main className="flex-1 flex flex-col overflow-y-auto bg-slate-50/50 dark:bg-[#050507]">
          {/* Quick Stats banner for Dashboard view only */}
          {activeTab === "dashboard" && (
            <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
              {/* Header section */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight dark:text-white text-slate-900">
                    SaaS Project Mentor Hub
                  </h1>
                  <p className="text-sm dark:text-slate-400 text-gray-600 mt-1">
                    Generate dynamic multi-language college project blueprints, structured documentation portfolios, and complete working codes.
                  </p>
                </div>
                
                {/* Language detected indicator tag */}
                <div className="flex items-center gap-2.5 px-3 py-1.5 bg-cyan-500/10 dark:bg-cyan-500/10 border border-cyan-500/20 rounded-full">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
                    {detectedLanguage} Auto-Detect Active
                  </span>
                </div>
              </div>

              {/* Fast Stats Blocks */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-white/[0.02] border border-gray-200/80 dark:border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-28 sm:h-32 shadow-sm">
                  <span className="text-xs sm:text-sm font-semibold text-gray-400 dark:text-slate-500">Total Projects</span>
                  <div className="flex items-end justify-between">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">10x Output</h3>
                    <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-0.5 rounded">Active</span>
                  </div>
                </div>
                <div className="bg-white dark:bg-white/[0.02] border border-gray-200/80 dark:border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-28 sm:h-32 shadow-sm">
                  <span className="text-xs sm:text-sm font-semibold text-gray-400 dark:text-slate-500">Saved Builders</span>
                  <div className="flex items-end justify-between">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                      {savedProjects.length}
                    </h3>
                    <span className="text-cyan-500 text-xs font-bold">In-Vault</span>
                  </div>
                </div>
                <div className="bg-white dark:bg-white/[0.02] border border-gray-200/80 dark:border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-28 sm:h-32 shadow-sm">
                  <span className="text-xs sm:text-sm font-semibold text-gray-400 dark:text-slate-500">Favorite Concepts</span>
                  <div className="flex items-end justify-between">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                      {favorites.length}
                    </h3>
                    <span className="text-rose-500 text-xs font-bold">Starred</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent bg-white dark:bg-transparent border border-gray-200/80 dark:border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-28 sm:h-32 shadow-sm">
                  <span className="text-xs sm:text-sm font-semibold text-gray-400 dark:text-slate-500">Multi-Lang Engine</span>
                  <div className="flex items-end justify-between">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white">Tanglish / Tamil + 20</h3>
                    <span className="px-1.5 py-0.5 bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[9px] font-bold rounded uppercase">
                      Unicode
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Content Grid: Dashboard Search & Ideas list + AI Generator Side Column */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Side: Search list, categories, saved builders */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Smart Search bar */}
                  <div className="bg-white dark:bg-white/[0.02] border border-gray-200/80 dark:border-white/5 rounded-3xl p-4 sm:p-6 shadow-sm">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
                      Smart Project Directory Search
                    </h3>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search workspace by project title, stack (e.g. OpenCV, React, Python) or domain..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-500/30 transition-all dark:placeholder:text-slate-500"
                      />
                      <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" />
                    </div>
                  </div>

                  {/* Saved Projects Hub */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Bookmark className="w-5 h-5 text-indigo-500" />
                        <span>Saved Project Portfolios</span>
                      </h2>
                      <span className="text-xs font-semibold text-gray-400">
                        {filteredSavedProjects.length} active builders
                      </span>
                    </div>

                    {filteredSavedProjects.length === 0 ? (
                      <div className="bg-white dark:bg-white/[0.01] border border-dashed border-gray-200 dark:border-white/10 rounded-3xl p-8 text-center text-gray-500">
                        <AlertCircle className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
                        <p className="text-sm font-semibold text-gray-700 dark:text-slate-400">
                          No matching project portfolios found in local storage.
                        </p>
                        <p className="text-xs text-gray-400 dark:text-slate-500 mt-1">
                          Use the AI Project Generator to construct a complete workspace package.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredSavedProjects.map((project) => (
                          <div
                            key={project.id}
                            className="group bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 hover:border-indigo-500/30 dark:hover:border-cyan-400/30 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                  project.idea.difficulty === "Advanced"
                                    ? "bg-rose-500/10 text-rose-500"
                                    : project.idea.difficulty === "Intermediate"
                                    ? "bg-amber-500/10 text-amber-500"
                                    : "bg-emerald-500/10 text-emerald-500"
                                }`}>
                                  {project.idea.difficulty}
                                </span>
                                
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => toggleFavorite(project.idea.id)}
                                    className="p-1 rounded hover:bg-slate-100 dark:hover:bg-white/5 text-rose-500"
                                    title="Favorite"
                                  >
                                    <Sparkles className={`w-4 h-4 ${favorites.includes(project.idea.id) ? "fill-rose-500 text-rose-500" : "text-gray-400"}`} />
                                  </button>
                                  <button
                                    onClick={() => deleteProject(project.id)}
                                    className="p-1 rounded hover:bg-rose-500/10 text-gray-400 hover:text-rose-500 transition-colors"
                                    title="Delete portfolio"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              <h3 className="font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-1">
                                {project.idea.title}
                              </h3>
                              <p className="text-xs text-gray-600 dark:text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                                {project.idea.description}
                              </p>

                              <div className="flex flex-wrap gap-1.5 mt-3">
                                {project.idea.techStack.map((tech, i) => (
                                  <span
                                    key={i}
                                    className="text-[10px] px-2 py-0.5 rounded bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-slate-400 font-mono"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-100 dark:border-white/5 pt-3 mt-4">
                              <span className="text-[11px] text-gray-400 dark:text-slate-500 font-medium">
                                Created {new Date(project.savedAt).toLocaleDateString()}
                              </span>
                              
                              <button
                                onClick={() => {
                                  setCurrentProject(project);
                                  setActiveTab("project-builder");
                                }}
                                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline"
                              >
                                <span>Open Hub</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Core Technical Domains */}
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
                      Explore Trending Domains
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {DOMAIN_CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        return (
                          <button
                            key={cat.id}
                            onClick={() => {
                              setDomain(cat.label);
                              setActiveTab("idea-gen");
                            }}
                            className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-[#0a0a0f] border border-gray-150 dark:border-white/5 hover:border-indigo-500/20 dark:hover:border-white/10 text-left transition-all hover:shadow-md cursor-pointer"
                          >
                            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-white/5 text-indigo-500 dark:text-cyan-400">
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-800 dark:text-slate-300">
                                {cat.label}
                              </p>
                              <p className="text-[10px] text-gray-400 dark:text-slate-500">
                                {cat.count} templates
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Side: Fast Quick Actions & Mentors */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Interactive AI Mentor Quick-Card */}
                  <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 dark:from-[#0a0a0f] dark:to-slate-950 p-6 rounded-3xl border border-indigo-500/20 dark:border-white/5 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center border border-white/10">
                        <Sparkles className="w-5 h-5 text-amber-300" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm">AI College Project Guide</h3>
                        <p className="text-[10px] text-indigo-300 dark:text-slate-400">Online & ready to translate</p>
                      </div>
                    </div>

                    <div className="bg-indigo-950/50 dark:bg-black/40 rounded-xl p-3 text-xs italic text-indigo-100 dark:text-slate-300 border-l-2 border-cyan-400 mb-4 leading-relaxed">
                      "Attendance system romba simple ah implement panna dynamic code library iruku. UI dynamic designs create panni tharen, are you ready to start?"
                    </div>

                    <button
                      onClick={() => {
                        setTopic("AI attendance system with mobile verification");
                        setDomain("AI & Mobile Apps");
                        setActiveTab("idea-gen");
                      }}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:brightness-110 text-slate-950 font-extrabold text-xs tracking-wider uppercase transition-all shadow-md shadow-indigo-500/20"
                    >
                      Instant AI Quickstart
                    </button>
                  </div>

                  {/* Fast form launcher */}
                  <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-5 shadow-sm">
                    <div className="flex items-center gap-2.5 mb-4">
                      <Cpu className="w-5 h-5 text-indigo-500" />
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                        Fast-Track Project Specifications
                      </h3>
                    </div>

                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Topic or Target Keyword
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. IoT Smart Farming or Health monitoring app"
                          value={topic}
                          onChange={(e) => handleTopicChange(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-500"
                        />
                      </div>

                      <button
                        onClick={() => {
                          setActiveTab("idea-gen");
                        }}
                        className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-indigo-50 dark:bg-white/5 dark:hover:bg-white/10 text-indigo-600 dark:text-white font-bold text-xs transition-colors"
                      >
                        Adjust advanced filters
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Project Idea Generator View */}
          {activeTab === "idea-gen" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight dark:text-white text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-indigo-500" />
                    <span>AI 10x Project Idea Matrix</span>
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-slate-400">
                    Input your target department, keywords, or technology stack to automatically construct 10 customized projects.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Inputs card */}
                <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm h-fit">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
                    <Settings className="w-4.5 h-4.5 text-indigo-500" />
                    <span>Configuration Spec</span>
                  </h3>

                  <form onSubmit={generateProjectIdeas} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Project Topic / Core Keyword
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Attendance system, Crop disease detection..."
                        value={topic}
                        onChange={(e) => handleTopicChange(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-500 dark:text-white"
                        required
                      />
                      <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-1">
                        Auto-detects Tanglish, Tamil, Hindi, Kannada, Telugu etc.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Domain
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. AI, Web, Cloud"
                          value={domain}
                          onChange={(e) => setDomain(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Department
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. CSE, IT, ECE"
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Technology Preferred
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Python, Flutter"
                          value={technology}
                          onChange={(e) => setTechnology(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Difficulty
                        </label>
                        <select
                          value={difficulty}
                          onChange={(e) => setDifficulty(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-2 text-xs focus:outline-none dark:text-white"
                        >
                          <option value="All">All Levels</option>
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Level
                        </label>
                        <select
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-2 text-xs focus:outline-none dark:text-white"
                        >
                          <option value="Mini Project">Mini Project</option>
                          <option value="Final Year Project">Final Year Project</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Team Setup
                        </label>
                        <select
                          value={teamType}
                          onChange={(e) => setTeamType(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-2 text-xs focus:outline-none dark:text-white"
                        >
                          <option value="Individual">Individual</option>
                          <option value="Team (2-4 Pax)">Team (2-4 Pax)</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Preferred AI Code Stack
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. React & Express, Django, Flutter"
                        value={customFramework}
                        onChange={(e) => setCustomFramework(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none dark:text-white font-semibold"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isGeneratingIdeas}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-cyan-400 dark:to-indigo-500 text-white dark:text-slate-950 font-extrabold text-xs tracking-widest uppercase transition-all shadow-md disabled:opacity-50"
                    >
                      {isGeneratingIdeas ? "Mapping 10 unique concepts..." : "Generate 10 project ideas"}
                    </button>
                  </form>
                </div>

                {/* Right Side: Results */}
                <div className="lg:col-span-2 space-y-4">
                  {ideasError && (
                    <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500 text-xs">
                      {ideasError}
                    </div>
                  )}

                  {isGeneratingIdeas ? (
                    <div className="space-y-3">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="bg-white dark:bg-white/[0.02] border border-gray-150 dark:border-white/5 rounded-2xl p-5 animate-pulse space-y-2">
                          <div className="h-4 bg-gray-200 dark:bg-white/10 rounded w-1/3"></div>
                          <div className="h-3 bg-gray-200 dark:bg-white/10 rounded w-3/4"></div>
                          <div className="h-2.5 bg-gray-200 dark:bg-white/10 rounded w-1/2"></div>
                        </div>
                      ))}
                    </div>
                  ) : generatedIdeas.length === 0 ? (
                    <div className="bg-white dark:bg-white/[0.01] border border-dashed border-gray-200 dark:border-white/10 rounded-3xl p-12 text-center text-gray-500">
                      <Sparkles className="w-12 h-12 text-indigo-400 mx-auto mb-3 animate-bounce" />
                      <h4 className="font-extrabold text-slate-800 dark:text-white text-base">Your Project Suite Awaits</h4>
                      <p className="text-xs text-gray-400 dark:text-slate-500 mt-1 max-w-sm mx-auto">
                        Input a topic, key metrics and launch the AI model to yield a deck of 10 fully outlined, specialized project prototypes.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                          Select one of the 10 tailored configurations to build:
                        </h3>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 dark:bg-white/10 text-indigo-600 dark:text-white">
                          10 Ideas Loaded
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {generatedIdeas.map((idea, index) => (
                          <div
                            key={idea.id || index}
                            onClick={() => setSelectedIdea(idea)}
                            className={`p-5 rounded-3xl border transition-all duration-200 cursor-pointer text-left relative overflow-hidden ${
                              selectedIdea?.id === idea.id
                                ? "bg-white dark:bg-indigo-950/20 border-indigo-500 dark:border-cyan-400/60 shadow-md ring-1 ring-indigo-100 dark:ring-cyan-400/20"
                                : "bg-white dark:bg-[#0a0a0f] border-gray-150 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/10 hover:shadow-md"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <span className="text-[10px] text-gray-400 dark:text-slate-500 font-mono">
                                Concept #{index + 1}
                              </span>
                              
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                                idea.difficulty === "Advanced"
                                  ? "bg-rose-500/10 text-rose-500"
                                  : idea.difficulty === "Intermediate"
                                  ? "bg-amber-500/10 text-amber-500"
                                  : "bg-emerald-500/10 text-emerald-500"
                              }`}>
                                {idea.difficulty}
                              </span>
                            </div>

                            <h4 className="font-extrabold text-slate-900 dark:text-white text-sm line-clamp-1">
                              {idea.title}
                            </h4>
                            <p className="text-xs text-gray-600 dark:text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                              {idea.description}
                            </p>

                            <div className="flex flex-wrap gap-1 mt-3">
                              {idea.techStack.map((tech, i) => (
                                <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-gray-500 dark:text-slate-400 font-mono">
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="border-t border-gray-100 dark:border-white/5 pt-3 mt-4 flex items-center justify-between text-[10px] text-gray-400 dark:text-slate-500">
                              <span>Completable in {idea.duration}</span>
                              {selectedIdea?.id === idea.id && (
                                <span className="text-indigo-600 dark:text-cyan-400 font-bold flex items-center gap-1">
                                  Selected <CheckCircle className="w-3.5 h-3.5" />
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {selectedIdea && (
                        <div className="p-6 bg-indigo-500/10 border border-indigo-500/20 dark:border-white/5 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-4 mt-6">
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                              Ready to build: {selectedIdea.title}
                            </h4>
                            <p className="text-xs text-gray-600 dark:text-slate-400 mt-0.5">
                              This launches the AI model to construct full architecture, documentation suite, and files.
                            </p>
                          </div>

                          <button
                            onClick={() => handleBuildSelectedProject(selectedIdea)}
                            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-cyan-400 dark:to-indigo-500 text-white dark:text-slate-950 font-extrabold text-xs tracking-wider uppercase transition-all shadow-md hover:brightness-110 flex-shrink-0"
                          >
                            Construct Workspace Package
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Sub-workspace Layout for built project details */}
          {currentProject && activeTab !== "dashboard" && activeTab !== "idea-gen" && (
            <div className="flex-1 flex flex-col">
              {/* Inner context sub-header */}
              <div className="bg-white dark:bg-[#0a0a0f] border-b border-gray-200/80 dark:border-white/5 px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-500 dark:text-cyan-400">
                      Active Development Blueprint
                    </span>
                    <span className="text-gray-300 dark:text-slate-700">|</span>
                    <span className="text-xs text-gray-500 dark:text-slate-400">
                      Target Framework: <strong className="text-gray-800 dark:text-slate-200">{currentProject.lastSelectedFramework || "Standard"}</strong>
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                    {currentProject.idea.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab("chat-mentor")}
                    className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/5 flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Ask Mentor</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      // Trigger rebuild or update
                      triggerCompleteGeneration(currentProject, currentProject.idea);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 dark:bg-white/10 hover:brightness-110 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Recalculate Specifications</span>
                  </button>
                </div>
              </div>

              {/* Sub-tab navigation (Mobile responsive pill list) */}
              <div className="bg-slate-100/50 dark:bg-black/20 border-b border-gray-200/50 dark:border-white/5 px-4 sm:px-6 lg:px-8 py-2 flex gap-1.5 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setActiveTab("project-builder")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    activeTab === "project-builder"
                      ? "bg-white dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-gray-200 dark:border-white/10 shadow-sm"
                      : "text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white"
                  }`}
                >
                  Project Spec Guide
                </button>
                <button
                  onClick={() => setActiveTab("college-docs")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    activeTab === "college-docs"
                      ? "bg-white dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-gray-200 dark:border-white/10 shadow-sm"
                      : "text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white"
                  }`}
                >
                  Academic Documentation Pack
                </button>
                <button
                  onClick={() => setActiveTab("coding-asst")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    activeTab === "coding-asst"
                      ? "bg-white dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-gray-200 dark:border-white/10 shadow-sm"
                      : "text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white"
                  }`}
                >
                  AI Code Vault
                </button>
                <button
                  onClick={() => setActiveTab("ui-planner")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    activeTab === "ui-planner"
                      ? "bg-white dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-gray-200 dark:border-white/10 shadow-sm"
                      : "text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white"
                  }`}
                >
                  UI Design Mockups
                </button>
                <button
                  onClick={() => setActiveTab("roadmap")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    activeTab === "roadmap"
                      ? "bg-white dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-gray-200 dark:border-white/10 shadow-sm"
                      : "text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white"
                  }`}
                >
                  Progress Roadmap
                </button>
                <button
                  onClick={() => setActiveTab("chat-mentor")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    activeTab === "chat-mentor"
                      ? "bg-white dark:bg-white/5 text-indigo-600 dark:text-cyan-400 border border-gray-200 dark:border-white/10 shadow-sm"
                      : "text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white"
                  }`}
                >
                  Live Mentor Chat
                </button>
              </div>

              {/* Dynamic Sub-tab Workspaces */}
              <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full flex-1">
                {/* 1. Project Spec Guide */}
                {activeTab === "project-builder" && (
                  <div className="space-y-6">
                    {isBuildingGuide && (
                      <div className="p-5 bg-indigo-500/10 border border-indigo-500/20 dark:border-white/5 rounded-2xl animate-pulse text-xs text-indigo-400 flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                        <span>AI software architect is generating Abstract, Flowcharts and Database models...</span>
                      </div>
                    )}

                    {!currentProject.guide ? (
                      <div className="text-center py-12 text-gray-500">
                        <Book className="w-10 h-10 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Specifications are not generated yet.</p>
                        <button
                          onClick={() => triggerCompleteGeneration(currentProject, currentProject.idea)}
                          className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                        >
                          Generate Specs Now
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Directory list of guide items */}
                        <div className="lg:col-span-1 space-y-1 bg-white dark:bg-[#0a0a0f] border border-gray-200 dark:border-white/5 rounded-3xl p-4 h-fit">
                          <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 mb-2">
                            Sections
                          </p>
                          {currentProject.guide.sections.map((section, idx) => (
                            <a
                              key={idx}
                              href={`#sec-${idx}`}
                              className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-lg text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                              <span>{section.title}</span>
                            </a>
                          ))}
                        </div>

                        {/* Contents list */}
                        <div className="lg:col-span-3 space-y-8">
                          {currentProject.guide.sections.map((section, idx) => (
                            <div
                              key={idx}
                              id={`sec-${idx}`}
                              className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-sm scroll-mt-24"
                            >
                              <div className="flex items-center gap-3 border-b border-gray-100 dark:border-white/5 pb-4 mb-4">
                                <div className="p-2 bg-indigo-50 dark:bg-white/5 text-indigo-500 dark:text-cyan-400 rounded-xl">
                                  <FileText className="w-5 h-5" />
                                </div>
                                <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg">
                                  {section.title}
                                </h3>
                              </div>

                              <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed text-gray-700 dark:text-slate-300">
                                <Markdown content={section.content} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 2. Academic Documentation Pack */}
                {activeTab === "college-docs" && (
                  <div className="space-y-6">
                    {isGeneratingDocs && (
                      <div className="p-5 bg-indigo-500/10 border border-indigo-500/20 dark:border-white/5 rounded-2xl animate-pulse text-xs text-indigo-400 flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                        <span>Compiling Abstract, Proposal, and Viva examiner preparation questions...</span>
                      </div>
                    )}

                    {!currentProject.docs ? (
                      <div className="text-center py-12 text-gray-500">
                        <FileText className="w-10 h-10 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">College Documentation Pack is not compiled yet.</p>
                        <button
                          onClick={() => triggerCompleteGeneration(currentProject, currentProject.idea)}
                          className="mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl"
                        >
                          Generate Documentation
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* High priority boxes */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Viva Q&A Box */}
                          <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
                              <HelpCircle className="w-5 h-5 text-indigo-500" />
                              <span>Viva Defense Examiner Q&As</span>
                            </h3>

                            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                              {currentProject.docs.vivaQuestions.map((q, idx) => (
                                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-gray-200/50 dark:border-white/5 text-xs">
                                  <p className="font-extrabold text-slate-900 dark:text-white flex items-start gap-1">
                                    <span className="text-rose-500">Q{idx + 1}:</span>
                                    <span>{q.question}</span>
                                  </p>
                                  <p className="text-gray-600 dark:text-slate-400 mt-2 leading-relaxed pl-5 whitespace-pre-line">
                                    {q.answer}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Slide PPT Deck Outline */}
                          <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
                              <Layout className="w-5 h-5 text-indigo-500" />
                              <span>Slide Presentation PowerPoint (8 Slides)</span>
                            </h3>

                            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                              {currentProject.docs.pptOutline.map((slide, idx) => (
                                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-gray-200/50 dark:border-white/5 text-xs">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] font-bold text-indigo-500 dark:text-cyan-400">
                                      SLIDE {slide.slideNo}
                                    </span>
                                    <span className="text-gray-400">Title / Bullet Deck</span>
                                  </div>
                                  <h4 className="font-extrabold text-slate-900 dark:text-white mb-2">
                                    {slide.title}
                                  </h4>
                                  <ul className="list-disc pl-4 space-y-1 text-gray-500 dark:text-slate-400">
                                    {slide.points.map((pt, i) => (
                                      <li key={i}>{pt}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Resume and Demo script inline section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Resume Project Snippet */}
                          <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                              <Award className="w-4.5 h-4.5 text-indigo-500" />
                              <span>Resume / CV Description Snippet</span>
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mb-3">
                              Tailored professional description to highlight project architect values.
                            </p>
                            <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-white/[0.02] border border-indigo-100/30 dark:border-white/5 text-xs font-mono text-gray-700 dark:text-slate-300 leading-relaxed">
                              {currentProject.docs.resumeSnippet}
                            </div>
                          </div>

                          {/* Live Evaluation Demo Script */}
                          <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                              <Play className="w-4.5 h-4.5 text-emerald-500 animate-pulse" />
                              <span>Evaluation Demo Presentation Script</span>
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mb-3">
                              Step-by-step guidance for demo sweeps.
                            </p>
                            <div className="p-4 rounded-xl bg-emerald-50/10 dark:bg-emerald-500/[0.02] border border-emerald-100/30 dark:border-white/5 text-xs text-gray-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                              {currentProject.docs.demoScript}
                            </div>
                          </div>
                        </div>

                        {/* Full College Synopsis and Proposal display */}
                        <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm">
                          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 border-b border-gray-100 dark:border-white/5 pb-3">
                            Formal Synopsis Proposal & IEEE Template Structure
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                            <div>
                              <h4 className="font-bold text-slate-800 dark:text-slate-300 mb-2">Project Synopsis</h4>
                              <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-gray-200/50 dark:border-white/5">
                                <Markdown content={currentProject.docs.synopsis} />
                              </div>
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-800 dark:text-slate-300 mb-2">IEEE Journal / Conference Format Guide</h4>
                              <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-gray-200/50 dark:border-white/5">
                                <Markdown content={currentProject.docs.ieeeReport} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. AI Code Vault */}
                {activeTab === "coding-asst" && (
                  <div className="space-y-6">
                    {isGeneratingCode && (
                      <div className="p-5 bg-indigo-500/10 border border-indigo-500/20 dark:border-white/5 rounded-2xl animate-pulse text-xs text-indigo-400 flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                        <span>AI programmer is synthesizing Database scripts, endpoints, and layout modules...</span>
                      </div>
                    )}

                    {!currentProject.codeFiles ? (
                      <div className="text-center py-12 text-gray-500">
                        <Code className="w-10 h-10 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Codes are not generated yet.</p>
                        <button
                          onClick={() => triggerCompleteGeneration(currentProject, currentProject.idea)}
                          className="mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl"
                        >
                          Synthesize Code Now
                        </button>
                      </div>
                    ) : (
                      <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 dark:border-white/5 pb-4 mb-6 gap-3">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-50 dark:bg-white/5 text-indigo-500 dark:text-cyan-400 rounded-xl">
                              <Terminal className="w-5 h-5 animate-pulse" />
                            </div>
                            <div>
                              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                                Full-Stack Technical Templates
                              </h3>
                              <p className="text-xs text-gray-400">
                                4 working, fully documented templates tailored for {currentProject.lastSelectedFramework || "Standard stack"}
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-2 w-full md:w-auto">
                            <input
                              type="text"
                              value={customFramework}
                              onChange={(e) => setCustomFramework(e.target.value)}
                              placeholder="Change framework (e.g., Python FastAPI)"
                              className="bg-slate-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-slate-100 font-semibold focus:outline-none"
                            />
                            <button
                              onClick={() => triggerCompleteGeneration(currentProject, currentProject.idea)}
                              className="px-4 py-1.5 rounded-xl bg-indigo-600 dark:bg-white/10 text-white text-xs font-bold hover:brightness-115 flex-shrink-0"
                            >
                              Regenerate Code
                            </button>
                          </div>
                        </div>

                        {/* File Switcher & Interactive editor layout */}
                        <div className="space-y-6">
                          {currentProject.codeFiles.map((file, idx) => (
                            <div key={idx} className="space-y-2">
                              <div className="flex items-center justify-between px-3 text-xs text-gray-500">
                                <span className="font-mono bg-gray-100 dark:bg-white/5 px-2 py-1 rounded text-[11px] font-bold text-indigo-600 dark:text-cyan-400">
                                  File: {file.path}
                                </span>
                                <span className="font-semibold uppercase text-[10px]">
                                  {file.language} format
                                </span>
                              </div>
                              <Markdown content={`\`\`\`${file.language}\n${file.content}\n\`\`\``} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. UI Design Mockups */}
                {activeTab === "ui-planner" && (
                  <div className="space-y-6">
                    {isGeneratingUI && (
                      <div className="p-5 bg-indigo-500/10 border border-indigo-500/20 dark:border-white/5 rounded-2xl animate-pulse text-xs text-indigo-400 flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                        <span>AI creative layout planner is assembling palettes and screen mockups...</span>
                      </div>
                    )}

                    {!currentProject.uiPlan ? (
                      <div className="text-center py-12 text-gray-500">
                        <Layout className="w-10 h-10 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">UI layouts are not constructed yet.</p>
                        <button
                          onClick={() => triggerCompleteGeneration(currentProject, currentProject.idea)}
                          className="mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl"
                        >
                          Generate UI Specs
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* Style info */}
                        <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm">
                          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                            Aesthetic Direction: {currentProject.uiPlan.layoutStyle}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-slate-400">
                            Flow Architecture: {currentProject.uiPlan.navigationFlow}
                          </p>

                          {/* Palette */}
                          <div className="mt-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                              Color Palette & Token HEX Codes
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {currentProject.uiPlan.colorPalette.map((col, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-white/[0.02] border border-gray-200/50 dark:border-white/5 rounded-xl text-xs">
                                  <div className="w-8 h-8 rounded-lg border border-white/10" style={{ backgroundColor: col.hex }}></div>
                                  <div>
                                    <p className="font-bold font-mono text-slate-900 dark:text-white">{col.hex}</p>
                                    <p className="text-[10px] text-gray-400 truncate">{col.name}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Page Layout specifications */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {currentProject.uiPlan.pages.map((page, idx) => (
                            <div key={idx} className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 shadow-sm relative overflow-hidden flex flex-col justify-between">
                              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/[0.02] rounded-full blur-xl"></div>
                              
                              <div>
                                <div className="flex items-center justify-between mb-3 border-b border-gray-100 dark:border-white/5 pb-2">
                                  <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">
                                    {page.name}
                                  </h4>
                                  <span className="text-[10px] bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-cyan-400 px-2 py-0.5 rounded font-bold uppercase">
                                    Wireframe Specs
                                  </span>
                                </div>

                                <p className="text-xs text-gray-600 dark:text-slate-300 mb-3 font-semibold">
                                  Role: {page.purpose}
                                </p>

                                <div className="space-y-1.5 mb-4">
                                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                                    Recommended Components
                                  </p>
                                  <div className="flex flex-wrap gap-1.5">
                                    {page.elements.map((el, i) => (
                                      <span key={i} className="text-[10px] px-2 py-0.5 rounded-full border border-gray-200 dark:border-white/10 text-gray-600 dark:text-slate-400 font-medium">
                                        {el}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/20 border-l-2 border-indigo-500 rounded text-[11px] text-indigo-700 dark:text-slate-300 italic">
                                💡 Style Note: {page.designTip}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Progress Roadmap */}
                {activeTab === "roadmap" && (
                  <div className="space-y-6">
                    {isGeneratingRoadmap && (
                      <div className="p-5 bg-indigo-500/10 border border-indigo-500/20 dark:border-white/5 rounded-2xl animate-pulse text-xs text-indigo-400 flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                        <span>AI timeline generator is mapping the agile development milestones...</span>
                      </div>
                    )}

                    {!currentProject.roadmap ? (
                      <div className="text-center py-12 text-gray-500">
                        <Map className="w-10 h-10 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Timeline roadmap is not generated yet.</p>
                        <button
                          onClick={() => triggerCompleteGeneration(currentProject, currentProject.idea)}
                          className="mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl"
                        >
                          Generate Timeline
                        </button>
                      </div>
                    ) : (
                      <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-sm">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
                          <Map className="w-5 h-5 text-indigo-500" />
                          <span>Agile Step-by-Step Milestones & Daily Deliverables</span>
                        </h3>

                        <div className="relative pl-6 border-l-2 border-indigo-100 dark:border-slate-800 space-y-8">
                          {currentProject.roadmap.map((item, idx) => (
                            <div key={idx} className="relative group">
                              {/* Glowing checkpoint marker */}
                              <div
                                onClick={() => toggleRoadmapTaskCompleted(idx)}
                                className={`absolute -left-[32px] top-1.5 w-4 h-4 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all ${
                                  item.completed
                                    ? "bg-emerald-500 border-emerald-500 text-white shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                                    : "bg-white dark:bg-[#050507] border-gray-300 dark:border-slate-700 group-hover:border-indigo-400"
                                }`}
                              >
                                {item.completed && <Check className="w-2.5 h-2.5" />}
                              </div>

                              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 mb-2">
                                <div className="flex items-center gap-2.5">
                                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                                    {item.day}
                                  </span>
                                  <h4 className={`font-extrabold text-sm ${item.completed ? "line-through text-gray-400 dark:text-slate-500" : "text-slate-900 dark:text-white"}`}>
                                    {item.phase}
                                  </h4>
                                </div>

                                <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 italic bg-gray-50 dark:bg-white/5 px-2 py-0.5 rounded">
                                  Outcome: {item.deliverables}
                                </span>
                              </div>

                              <ul className="space-y-1.5 pl-4 list-disc text-xs text-gray-500 dark:text-slate-400">
                                {item.tasks.map((task, i) => (
                                  <li key={i}>{task}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        {/* Complete feedback actions */}
                        <div className="mt-8 pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between items-center text-xs text-gray-400">
                          <span>
                            {currentProject.roadmap.filter((r) => r.completed).length} of{" "}
                            {currentProject.roadmap.length} phases completed
                          </span>
                          
                          <button
                            onClick={() => {
                              // Reset roadmap
                              if (!currentProject.roadmap) return;
                              const reset = currentProject.roadmap.map((r) => ({ ...r, completed: false }));
                              setSavedProjects((prev) =>
                                prev.map((p) =>
                                  p.id === currentProject.id ? { ...p, roadmap: reset } : p
                                )
                              );
                              setCurrentProject((c) => (c ? { ...c, roadmap: reset } : null));
                            }}
                            className="text-indigo-600 hover:underline"
                          >
                            Reset progress tracker
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 6. Live Mentor Chat */}
                {activeTab === "chat-mentor" && (
                  <div className="bg-white dark:bg-[#0a0a0f] border border-gray-200/80 dark:border-white/5 rounded-3xl overflow-hidden shadow-xl max-w-4xl mx-auto w-full flex flex-col h-[550px]">
                    {/* Chat sub-header */}
                    <div className="px-6 py-4 bg-slate-50 dark:bg-black/30 border-b border-gray-200 dark:border-white/5 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center border border-white/10">
                          <MessageSquare className="w-4.5 h-4.5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                            Universal Language AI Tutor
                          </h4>
                          <p className="text-[10px] text-gray-400 dark:text-slate-500 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            <span>Listening for Tanglish, Tamil, Hindi, or Unicode inputs</span>
                          </p>
                        </div>
                      </div>

                      <div className="hidden sm:block">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-slate-300">
                          Topic Locked: {currentProject.idea.title}
                        </span>
                      </div>
                    </div>

                    {/* Messages content panel */}
                    <div className="flex-1 p-6 overflow-y-auto space-y-4 dark:bg-[#050507]/40">
                      {chatMessages.length === 0 ? (
                        <div className="h-full flex flex-col justify-center items-center text-center text-gray-400 space-y-2">
                          <HelpCircle className="w-10 h-10 text-indigo-400 opacity-60 animate-bounce" />
                          <p className="text-sm font-semibold">Start your custom tutoring session</p>
                          <p className="text-xs text-gray-400 dark:text-slate-500 max-w-sm">
                            Ask me any question! E.g. "Which technology is best for CSE?", "Explain this flow in Tanglish", or "Quiz me for viva!"
                          </p>
                        </div>
                      ) : (
                        chatMessages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm shadow-sm ${
                                msg.role === "user"
                                  ? "bg-indigo-600 text-white rounded-br-none"
                                  : "bg-slate-50 dark:bg-[#0a0a0f] border border-gray-150 dark:border-white/5 text-gray-700 dark:text-slate-200 rounded-bl-none leading-relaxed"
                              }`}
                            >
                              {msg.role === "model" ? (
                                <Markdown content={msg.content} />
                              ) : (
                                <p className="whitespace-pre-wrap">{msg.content}</p>
                              )}
                              <span className="block text-[9px] text-right mt-1.5 opacity-50">
                                {msg.timestamp}
                              </span>
                            </div>
                          </div>
                        ))
                      )}

                      {isChatSending && (
                        <div className="flex justify-start">
                          <div className="bg-slate-50 dark:bg-[#0a0a0f] border border-gray-150 dark:border-white/5 text-gray-400 rounded-2xl rounded-bl-none p-4 text-xs animate-pulse flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                            <span>AI Mentor is typing the explanation...</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Chat footer input bar */}
                    <form onSubmit={sendChatMessage} className="p-4 border-t border-gray-200 dark:border-white/5 bg-slate-50 dark:bg-[#0a0a0f]">
                      <div className="relative">
                        <input
                          type="text"
                          value={userInput}
                          onChange={(e) => setUserInput(e.target.value)}
                          placeholder="Type here (e.g., 'Is this project suitable for CSE department?' or 'Tanglish code venum')"
                          className="w-full bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-xl py-3 pl-4 pr-12 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-500"
                        />
                        <button
                          type="submit"
                          className="absolute right-2.5 top-2 p-1.5 rounded-lg bg-indigo-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-bold hover:brightness-110"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
