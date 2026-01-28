import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Shield,
  ChevronDown,
  Terminal,
  Award,
  Briefcase,
  GraduationCap,
  Code,
  FileText,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Activity,
  Lock,
  Server,
  Database,
  AlertTriangle,
  Zap,
  Star,
  Target,
  Trophy,
  Unlock,
  Eye,
  Crosshair,
  Radar,
  Cpu,
} from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/app/components/ui/collapsible";
import { Progress } from "@/app/components/ui/progress";

interface Achievement {
  id: string;
  name: string;
  unlocked: boolean;
  icon: React.ReactNode;
}

export default function App() {
  const [terminalText, setTerminalText] = useState("");
  const [scanProgress, setScanProgress] = useState(0);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [unlockedSections, setUnlockedSections] = useState<Set<string>>(new Set());
  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: "explorer", name: "Explorer", unlocked: false, icon: <Eye /> },
    { id: "researcher", name: "Deep Dive", unlocked: false, icon: <Database /> },
    { id: "master", name: "Master Hacker", unlocked: false, icon: <Trophy /> },
    { id: "detective", name: "Detective", unlocked: false, icon: <Crosshair /> },
  ]);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [completedMissions, setCompletedMissions] = useState(0);
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  // Terminal typing effect
  useEffect(() => {
    const text = "> INITIATING SECURITY PROTOCOL... ACCESS GRANTED. MISSION: EXPLORE THE ARCHIVES.";
    let index = 0;
    const interval = setInterval(() => {
      if (index <= text.length) {
        setTerminalText(text.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Scanning progress animation
  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // XP and Level system
  useEffect(() => {
    const newLevel = Math.floor(xp / 100) + 1;
    setLevel(newLevel);
  }, [xp]);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const unlockSection = (sectionId: string) => {
    if (!unlockedSections.has(sectionId)) {
      setUnlockedSections(new Set([...unlockedSections, sectionId]));
      setXp((prev) => prev + 20);
      setShowUnlockAnimation(true);
      setTimeout(() => setShowUnlockAnimation(false), 1000);

      // Create particles
      const newParticles = Array.from({ length: 10 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
      }));
      setParticles(newParticles);
      setTimeout(() => setParticles([]), 1000);
    }
  };

  const unlockAchievement = (achievementId: string) => {
    setAchievements((prev) =>
      prev.map((ach) =>
        ach.id === achievementId && !ach.unlocked
          ? { ...ach, unlocked: true }
          : ach
      )
    );
    setXp((prev) => prev + 50);
  };

  const completeMission = () => {
    setCompletedMissions((prev) => prev + 1);
    setXp((prev) => prev + 30);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100 relative overflow-hidden">
      {/* Animated grid background */}
      <div className="fixed inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(#0ea5e9 1px, transparent 1px),
                             linear-gradient(90deg, #0ea5e9 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Mouse follower */}
      <motion.div
        className="fixed w-8 h-8 border-2 border-cyan-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />

      {/* Particles */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="fixed w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-40"
            initial={{ x: particle.x, y: particle.y, opacity: 1, scale: 1 }}
            animate={{
              y: particle.y - 100,
              opacity: 0,
              scale: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        ))}
      </AnimatePresence>

      {/* Scanning line effect */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent z-50 pointer-events-none"
        animate={{
          y: [0, window.innerHeight, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Unlock Animation Overlay */}
      <AnimatePresence>
        {showUnlockAnimation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: [0, 1.5, 1], rotate: [0, 360, 360] }}
              exit={{ scale: 0, opacity: 0 }}
              className="text-cyan-400"
            >
              <Unlock className="w-32 h-32" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute text-2xl font-bold text-cyan-400 mt-40"
            >
              +20 XP
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content container */}
      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-8">
        {/* HUD - Heads Up Display */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex fixed top-4 right-4 z-40 flex-col space-y-2"
        >
          {/* Level & XP */}
          <Card className="bg-slate-900/95 border-cyan-500/50 p-4 backdrop-blur-sm min-w-[200px]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span className="font-mono text-sm text-cyan-400">LEVEL {level}</span>
              </div>
              <span className="text-xs text-gray-400 font-mono">{xp % 100}/100 XP</span>
            </div>
            <Progress value={xp % 100} className="h-2" />
          </Card>

          {/* Missions */}
          <Card className="bg-slate-900/95 border-green-500/50 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-green-400" />
              <span className="font-mono text-sm text-green-400">MISSIONS</span>
            </div>
            <div className="text-2xl font-bold text-green-400">{completedMissions}/9</div>
          </Card>

          {/* Achievements */}
          <Card className="bg-slate-900/95 border-purple-500/50 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-5 h-5 text-purple-400" />
              <span className="font-mono text-sm text-purple-400">ACHIEVEMENTS</span>
            </div>
            <div className="space-y-2">
              {achievements.map((ach) => (
                <motion.div
                  key={ach.id}
                  className={`flex items-center gap-2 ${
                    ach.unlocked ? "text-yellow-400" : "text-gray-600"
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  {ach.icon}
                  <span className="text-xs font-mono">{ach.name}</span>
                  {ach.unlocked && <Star className="w-4 h-4 fill-yellow-400" />}
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Radar */}
          <Card className="bg-slate-900/95 border-cyan-500/50 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <Radar className="w-5 h-5 text-cyan-400" />
              <span className="font-mono text-sm text-cyan-400">RADAR</span>
            </div>
            <div className="relative w-24 h-24">
              <motion.div
                className="absolute inset-0 border-2 border-cyan-500/30 rounded-full"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="absolute inset-2 border border-cyan-500/20 rounded-full" />
              <motion.div
                className="absolute top-1/2 left-1/2 w-1 h-12 bg-cyan-400 origin-bottom"
                style={{ transform: "translate(-50%, -100%)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              {hoveredSection && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1/2 left-1/2 w-2 h-2 bg-red-500 rounded-full"
                  style={{
                    transform: `translate(-50%, -50%) translate(${Math.random() * 20 - 10}px, ${
                      Math.random() * 20 - 10
                    }px)`,
                  }}
                />
              )}
            </div>
          </Card>
        </motion.div>

        {/* Mobile Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mb-4"
        >
          <Card className="bg-slate-900/95 border-cyan-500/50 p-4 backdrop-blur-sm">
            <div className="grid grid-cols-3 gap-4">
              {/* Level */}
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="font-mono text-xs text-cyan-400">LVL {level}</span>
                </div>
                <Progress value={xp % 100} className="h-1.5" />
                <span className="text-[10px] text-gray-400 font-mono">{xp % 100}/100</span>
              </div>
              
              {/* Missions */}
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Target className="w-4 h-4 text-green-400" />
                  <span className="font-mono text-xs text-green-400">MISSIONS</span>
                </div>
                <div className="text-lg font-bold text-green-400">{completedMissions}/9</div>
              </div>
              
              {/* Achievements */}
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Trophy className="w-4 h-4 text-purple-400" />
                  <span className="font-mono text-xs text-purple-400">ACHIEVE</span>
                </div>
                <div className="flex justify-center gap-1">
                  {achievements.map((ach) => (
                    <Star
                      key={ach.id}
                      className={`w-3 h-3 ${
                        ach.unlocked ? "fill-yellow-400 text-yellow-400" : "text-gray-600"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Terminal Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Card className="bg-slate-900/90 border-cyan-500/30 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-cyan-400 mb-2">
              <Terminal className="w-4 h-4" />
              <span className="font-mono text-sm">security@portfolio:~$</span>
            </div>
            <div className="font-mono text-sm text-green-400 flex items-center gap-2">
              {terminalText}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                █
              </motion.span>
            </div>
          </Card>
        </motion.div>

        {/* SECTION 1: HEADER / IDENTITY */}
        <GameSection
          id="identity"
          title="TARGET PROFILE"
          icon={<Shield />}
          delay={0.2}
          onUnlock={() => {
            unlockSection("identity");
            completeMission();
          }}
          isUnlocked={unlockedSections.has("identity")}
          onHover={() => setHoveredSection("identity")}
        >
          <Card className="bg-gradient-to-br from-slate-900/95 to-slate-800/95 border-cyan-500/50 p-8 backdrop-blur-sm relative overflow-hidden">
            {/* Glitch effect overlay */}
            <motion.div
              className="absolute inset-0 bg-cyan-500/5"
              animate={{
                opacity: [0, 0.1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 5,
              }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <motion.h1
                    className="text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
                    whileHover={{ scale: 1.05 }}
                  >
                    Aarohi Rajendra Mohrir
                  </motion.h1>
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Shield className="w-5 h-5" />
                    <span className="text-lg font-mono">Software Developer | SOC Analyst | Cybersecurity | Cloud Security</span>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  whileHover={{ scale: 1.2 }}
                >
                  <Lock className="w-12 h-12 text-cyan-500" />
                </motion.div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ContactItem icon={<MapPin />} label="Location" value="College Station, TX" />
                <ContactItem icon={<Mail />} label="Email" value="aarohi0402@gmail.com" />
                <ContactItem icon={<Phone />} label="Phone" value="979-422-9956" />
                <ContactItem
                  icon={<Linkedin />}
                  label="LinkedIn"
                  value="linkedin.com/in/aarohi-mohrir"
                  link="https://linkedin.com/in/aarohi-mohrir"
                />
                <ContactItem
                  icon={<Globe />}
                  label="Portfolio"
                  value="aarohimohrir.netlify.app"
                  link="https://aarohimohrir04.netlify.app"
                />
                <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg border border-cyan-500/20">
                  <Activity className="w-5 h-5 text-green-400" />
                  <div>
                    <div className="text-xs text-gray-400 font-mono">Status</div>
                    <div className="text-sm font-semibold text-green-400 flex items-center gap-2">
                      ACTIVE
                      <motion.div
                        className="w-2 h-2 bg-green-400 rounded-full"
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </GameSection>

        {/* Scan Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className="bg-slate-900/90 border-cyan-500/30 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-cyan-400">DEEP SCAN IN PROGRESS</span>
              <span className="text-xs font-mono text-cyan-400">{scanProgress}%</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                initial={{ width: 0 }}
                animate={{ width: `${scanProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </Card>
        </motion.div>

        {/* SECTION 2: PROFESSIONAL SUMMARY */}
        <GameSection
          id="summary"
          title="MISSION BRIEFING"
          icon={<FileText />}
          delay={0.3}
          onUnlock={() => {
            unlockSection("summary");
            completeMission();
          }}
          isUnlocked={unlockedSections.has("summary")}
          onHover={() => setHoveredSection("summary")}
        >
          <motion.p
            className="text-gray-300 leading-relaxed text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Software Engineer with 3 years of experience in cloud solutions, cybersecurity, and
            enterprise application development. Skilled in AWS, Python, C, C++, .NET Core, and
            Splunk. Strong foundation in operating systems, concurrency, multithreading, and
            distributed systems. Proven track record of improving system uptime by 30 percent and
            reducing error resolution time by 60 percent. Experienced in secure authentication,
            microservices, incident response automation, and collaborating with global engineering
            teams.
          </motion.p>
        </GameSection>

        {/* SECTION 3: EDUCATION */}
        <GameSection
          id="education"
          title="TRAINING ARCHIVES"
          icon={<GraduationCap />}
          delay={0.4}
          onUnlock={() => {
            unlockSection("education");
            completeMission();
            if (unlockedSections.size >= 3) unlockAchievement("explorer");
          }}
          isUnlocked={unlockedSections.has("education")}
          onHover={() => setHoveredSection("education")}
        >
          <div className="space-y-6">
            <EducationItem
              institution="Texas A&M University, College Station, TX"
              degree="M.S. in Computer Science (Cybersecurity Focus)"
              duration="Aug 2025 – May 2027"
              coursework={[
                "Network Security",
                "Cybersecurity Risk",
                "Data Analytics for Cybersecurity",
                "Artificial Intelligence",
                "Information Retrieval Systems",
                "Analysis of Algorithms",
              ]}
            />
            <EducationItem
              institution="Savitribai Phule Pune University, India"
              degree="B.E. in Computer Engineering"
              duration="Aug 2018 – May 2022"
            />
          </div>
        </GameSection>

        {/* SECTION 4: CERTIFICATIONS */}
        <GameSection
          id="certifications"
          title="BADGES & CREDENTIALS"
          icon={<Award />}
          delay={0.5}
          onUnlock={() => {
            unlockSection("certifications");
            completeMission();
          }}
          isUnlocked={unlockedSections.has("certifications")}
          onHover={() => setHoveredSection("certifications")}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <CertificationCard
              title="Certified Ethical Hacker"
              subtitle="CEH v12"
              score="94%"
              color="from-red-500 to-orange-500"
            />
            <CertificationCard
              title="AWS Cloud Practitioner"
              color="from-orange-500 to-yellow-500"
            />
            <CertificationCard title="ITIL v4 Foundation" color="from-blue-500 to-purple-500" />
          </div>
        </GameSection>

        {/* SECTION 5: TECHNICAL SKILLS */}
        <GameSection
          id="skills"
          title="SKILL TREE"
          icon={<Code />}
          delay={0.6}
          onUnlock={() => {
            unlockSection("skills");
            completeMission();
            if (unlockedSections.size >= 5) unlockAchievement("researcher");
          }}
          isUnlocked={unlockedSections.has("skills")}
          onHover={() => setHoveredSection("skills")}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SkillCategory
              title="Platforms & Technologies"
              skills={[
                "Qualys EDR",
                "Qualys VMDR",
                "Microsoft Defender XDR (conceptual)",
                "Windows 10 / 11",
                "Kali Linux",
                "Endpoint Telemetry",
                "Asset Management",
                "MITRE ATT&CK",
              ]}
            />
            <SkillCategory
              title="Security Operations"
              skills={[
                "Endpoint Detection & Response (EDR)",
                "Threat Hunting",
                "Alert Triage",
                "Behavioral Analysis",
                "Incident Response",
                "Root Cause Analysis (RCA)",
                "Risk-Based Prioritization",
                "Log Analysis",
              ]}
            />
            <SkillCategory
              title="Tools & Monitoring"
              skills={[
                "Qualys Platform",
                "Splunk (log analysis)",
                "Elastic Stack (basic)",
                "Dashboards",
                "Alerts",
                "Event Correlation",
                "Ticketing & Incident Workflows",
              ]}
            />
            <SkillCategory
              title="Cloud & Infrastructure"
              skills={[
                "Cloud-Native Security Concepts",
                "Agent-Based Telemetry",
                "Asset Tagging",
                "Distributed Environments",
                "Identity & Access Management (foundational)",
              ]}
            />
            <SkillCategory
              title="Other"
              skills={[
                "SOC Operations",
                "Blue Team Practices",
                "Security Documentation",
                "Incident Reporting",
                "Cross-Team Collaboration",
                "Continuous Learning",
              ]}
            />
          </div>
        </GameSection>

        {/* SECTION 6: PROJECTS */}
        <GameSection
          id="projects"
          title="CASE FILES"
          icon={<Database />}
          delay={0.7}
          onUnlock={() => {
            unlockSection("projects");
            completeMission();
          }}
          isUnlocked={unlockedSections.has("projects")}
          onHover={() => setHoveredSection("projects")}
        >
          <div className="space-y-4">
            <ProjectCard
              title="Endpoint Detection and Response (EDR) Detection Lab"
              year="2025"
              threat="CRITICAL"
              points={[
                "Built a hands-on EDR detection lab simulating real-world attack techniques including process injection, persistence mechanisms, and suspicious command execution",
                "Analyzed Windows endpoint telemetry (process, file, registry, network events)",
                "Authored detection rules using Sigma aligned with the MITRE ATT&CK framework",
                "Validated detections using adversary emulation techniques",
                "Documented findings as incident-style case studies",
              ]}
            />
            <ProjectCard
              title="Incident Response Playbook Automation"
              year="2024"
              threat="HIGH"
              points={[
                "Automated forensic data collection using Python",
                "Integrated outputs into Splunk SIEM generating compliance reports",
                "Reduced ransomware containment time by 60 percent",
              ]}
            />
            <ProjectCard
              title="MosaicRetriever"
              year="2025"
              threat="MEDIUM"
              points={[
                "Developed a multi-algorithm information retrieval system for the FEVER fact-verification task",
                "Combined lexical, dense, and LLM-based query expansion methods",
                "Implemented Pyserini BM25 and Sentence-BERT with FAISS",
                "Integrated HyDE-style hypothetical document expansion",
                "Designed unified fusion and learning-to-rank (LTR) framework",
                "Built adaptive Auto mode selecting optimal retrieval strategies per query",
              ]}
            />
            <ProjectCard
              title="Energy Consumption Monitoring and Optimization"
              year="2024"
              threat="LOW"
              points={[
                "Designed AWS IoT system processing data from 50 sensors across 10 facilities",
                "Reduced monitoring delays by 15 percent",
                "Built Python ML models forecasting energy spikes",
                "Reduced energy waste by 15 percent",
                "Delivered dashboards for facility managers",
                "Implemented automated alerts detecting irregular energy events monthly",
              ]}
            />
          </div>
        </GameSection>

        {/* SECTION 7: ACADEMIC RESEARCH */}
        <GameSection
          id="research"
          title="RESEARCH LOG"
          icon={<FileText />}
          delay={0.8}
          onUnlock={() => {
            unlockSection("research");
            completeMission();
            unlockAchievement("detective");
          }}
          isUnlocked={unlockedSections.has("research")}
          onHover={() => setHoveredSection("research")}
        >
          <ProjectCard
            title="Linguistic Stress Prediction System"
            year="2022"
            threat="INFO"
            points={[
              "Implemented supervised machine learning pipeline",
              "Co-authored peer-reviewed paper published in IJARSCT (Nov 2022)",
            ]}
          />
        </GameSection>

        {/* SECTION 8: PROFESSIONAL EXPERIENCE */}
        <GameSection
          id="experience"
          title="OPERATION HISTORY"
          icon={<Briefcase />}
          delay={0.9}
          onUnlock={() => {
            unlockSection("experience");
            completeMission();
          }}
          isUnlocked={unlockedSections.has("experience")}
          onHover={() => setHoveredSection("experience")}
        >
          <div className="space-y-6">
            <ExperienceCard
              company="LTI Mindtree"
              role="Software Engineer"
              duration="Jul 2022 – Jul 2025"
              achievements={[
                "Led AWS cloud migration for Paramount Pictures",
                "Migrated 50+ internal media management applications",
                "Improved scalability, reliability, and operational efficiency",
                "Troubleshot content ingestion, validation, and distribution issues",
                "Resolved metadata mismatches, manifest errors, and file transfer failures",
                "Conducted RCA and achieved ~80 percent reduction in system errors",
                "Monitored distributed systems using logs, alerts, and dashboards",
                "Validated security controls including MFA, encryption, firewall rules",
                "Managed AWS IAM and RBAC enforcing least privilege",
                "Coordinated global incident response within SLA",
                "Supported automation tools including Super Rush bot",
                "Created incident reports, dashboards, and documentation",
                "Mentored junior engineers",
              ]}
            />
            <ExperienceCard
              company="Mastercard Cybersecurity Virtual Experience"
              role="Security Awareness Team Analyst"
              duration="Jan 2026"
              achievements={[
                "Served as analyst on Security Awareness Team",
                "Identified and reported phishing threats",
                "Assessed business units for security training gaps",
                "Implemented training procedures",
              ]}
            />
          </div>
        </GameSection>

        {/* SECTION 9: AWARDS & ACHIEVEMENTS */}
        <GameSection
          id="awards"
          title="ACHIEVEMENTS UNLOCKED"
          icon={<Trophy />}
          delay={1.0}
          onUnlock={() => {
            unlockSection("awards");
            completeMission();
            if (unlockedSections.size >= 9) unlockAchievement("master");
          }}
          isUnlocked={unlockedSections.has("awards")}
          onHover={() => setHoveredSection("awards")}
        >
          <div className="space-y-4">
            <AchievementCard
              title="Certified Ethical Hacker with 94 percent score"
              icon={<Shield />}
            />
            <AchievementCard
              title="Letter of Appreciation for managing high-priority Super Bowl media transfers"
              icon={<Award />}
            />
          </div>
        </GameSection>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center"
        >
          <Card className="bg-slate-900/90 border-cyan-500/30 p-6 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-2 text-cyan-400 mb-2">
              <Terminal className="w-4 h-4" />
              <span className="font-mono text-sm">security@portfolio:~$</span>
            </div>
            <motion.div
              className="font-mono text-sm text-green-400"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              &gt; Mission complete. All files accessed. Returning to base...
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

// Helper Components
function GameSection({
  id,
  title,
  icon,
  children,
  delay,
  onUnlock,
  isUnlocked,
  onHover,
}: {
  id: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  delay: number;
  onUnlock: () => void;
  isUnlocked: boolean;
  onHover: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (!isOpen && !isUnlocked) {
      onUnlock();
    }
    setIsOpen(!isOpen);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="mb-8"
      onMouseEnter={onHover}
    >
      <Collapsible open={isOpen} onOpenChange={handleToggle}>
        <Card className="bg-slate-900/90 border-cyan-500/30 backdrop-blur-sm overflow-hidden hover:border-cyan-500/70 transition-all">
          <CollapsibleTrigger className="w-full">
            <motion.div
              className="flex items-center justify-between p-6 cursor-pointer hover:bg-slate-800/50 transition-all relative"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {/* Lock indicator */}
              {!isUnlocked && (
                <motion.div
                  className="absolute top-2 right-2"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Lock className="w-4 h-4 text-red-400" />
                </motion.div>
              )}

              <div className="flex items-center gap-4">
                <motion.div
                  className="text-cyan-400"
                  animate={{
                    rotate: isOpen ? 360 : 0,
                    scale: isOpen ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {icon}
                </motion.div>
                <h2 className="text-2xl font-bold text-cyan-400 font-mono">{title}</h2>
                {isUnlocked && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                      ACCESSED
                    </Badge>
                  </motion.div>
                )}
                {!isUnlocked && (
                  <Badge className="bg-red-500/20 text-red-400 border-red-500/50">
                    LOCKED
                  </Badge>
                )}
              </div>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-6 h-6 text-cyan-400" />
              </motion.div>
            </motion.div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 pt-0 border-t border-cyan-500/20"
            >
              {children}
            </motion.div>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </motion.div>
  );
}

function ContactItem({
  icon,
  label,
  value,
  link,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  link?: string;
}) {
  const content = (
    <motion.div
      className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all cursor-pointer group relative overflow-hidden"
      whileHover={{ scale: 1.05, x: 5 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute inset-0 bg-cyan-500/10"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.5 }}
      />
      <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors z-10">{icon}</div>
      <div className="z-10">
        <div className="text-xs text-gray-400 font-mono">{label}</div>
        <div className="text-sm font-semibold text-gray-200">{value}</div>
      </div>
    </motion.div>
  );

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return content;
}

function EducationItem({
  institution,
  degree,
  duration,
  coursework,
}: {
  institution: string;
  degree: string;
  duration: string;
  coursework?: string[];
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, x: 10 }}
      className="p-4 bg-slate-800/50 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all relative overflow-hidden group"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 1 }}
      />
      <h3 className="text-xl font-bold text-cyan-300 mb-2">{institution}</h3>
      <p className="text-lg text-gray-200 mb-1">{degree}</p>
      <p className="text-sm text-gray-400 font-mono mb-3">{duration}</p>
      {coursework && (
        <div className="mt-3">
          <p className="text-sm text-cyan-400 mb-2 font-mono">COURSEWORK:</p>
          <div className="flex flex-wrap gap-2">
            {coursework.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Badge className="bg-slate-700/50 text-gray-300 border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/20 transition-all cursor-default">
                  {course}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function CertificationCard({
  title,
  subtitle,
  score,
  color,
}: {
  title: string;
  subtitle?: string;
  score?: string;
  color: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0], y: -10 }}
      whileTap={{ scale: 0.95 }}
      className="relative p-6 bg-slate-800/50 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all overflow-hidden group cursor-pointer"
    >
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-20 transition-opacity`}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <Award className="w-8 h-8 text-cyan-400 mb-3 relative z-10" />
      <h3 className="text-lg font-bold text-gray-200 mb-1 relative z-10">{title}</h3>
      {subtitle && <p className="text-sm text-cyan-400 font-mono mb-1 relative z-10">{subtitle}</p>}
      {score && (
        <div className="mt-2 relative z-10">
          <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
            Score: {score}
          </Badge>
        </div>
      )}
    </motion.div>
  );
}

function SkillCategory({ title, skills }: { title: string; skills: string[] }) {
  return (
    <motion.div
      className="p-4 bg-slate-800/30 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
      whileHover={{ scale: 1.02 }}
    >
      <h3 className="text-lg font-bold text-cyan-400 mb-3 font-mono flex items-center gap-2">
        <Cpu className="w-5 h-5" />
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.05, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.15, rotate: 5, zIndex: 10 }}
            whileTap={{ scale: 0.95 }}
          >
            <Badge className="bg-slate-700/50 text-gray-300 border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/20 transition-all cursor-pointer">
              {skill}
            </Badge>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function ProjectCard({
  title,
  year,
  points,
  threat,
}: {
  title: string;
  year: string;
  points: string[];
  threat: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const threatColors = {
    CRITICAL: "text-red-400 border-red-500",
    HIGH: "text-orange-400 border-orange-500",
    MEDIUM: "text-yellow-400 border-yellow-500",
    LOW: "text-green-400 border-green-500",
    INFO: "text-blue-400 border-blue-500",
  };

  return (
    <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
      <motion.div
        whileHover={{ scale: 1.02, x: 5 }}
        className="p-4 bg-slate-800/50 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
      >
        <CollapsibleTrigger className="w-full text-left">
          <div className="flex items-start justify-between cursor-pointer">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                </motion.div>
                <h3 className="text-lg font-bold text-cyan-300">{title}</h3>
                <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50 text-xs">
                  {year}
                </Badge>
                <Badge className={`bg-transparent ${threatColors[threat as keyof typeof threatColors]} text-xs`}>
                  {threat}
                </Badge>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-cyan-400" />
            </motion.div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-3 space-y-2"
          >
            {points.map((point, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-2 text-gray-300"
                whileHover={{ x: 10, color: "#67e8f9" }}
              >
                <motion.span
                  className="text-cyan-400 mt-1"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  ▸
                </motion.span>
                <span>{point}</span>
              </motion.li>
            ))}
          </motion.ul>
        </CollapsibleContent>
      </motion.div>
    </Collapsible>
  );
}

function ExperienceCard({
  company,
  role,
  duration,
  achievements,
}: {
  company: string;
  role: string;
  duration: string;
  achievements: string[];
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
      <motion.div
        whileHover={{ scale: 1.01, x: 5 }}
        className="p-4 bg-slate-800/50 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
      >
        <CollapsibleTrigger className="w-full text-left">
          <div className="flex items-start justify-between cursor-pointer">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Server className="w-5 h-5 text-green-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-cyan-300">{company}</h3>
              </div>
              <p className="text-lg text-gray-200 mb-1">{role}</p>
              <p className="text-sm text-gray-400 font-mono">{duration}</p>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-cyan-400" />
            </motion.div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 space-y-2"
          >
            {achievements.map((achievement, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-2 text-gray-300"
                whileHover={{ x: 10, color: "#67e8f9" }}
              >
                <motion.span
                  className="text-cyan-400 mt-1"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 }}
                >
                  ▸
                </motion.span>
                <span>{achievement}</span>
              </motion.li>
            ))}
          </motion.ul>
        </CollapsibleContent>
      </motion.div>
    </Collapsible>
  );
}

function AchievementCard({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, x: 10 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-yellow-500/20 hover:border-yellow-500/50 transition-all cursor-pointer relative overflow-hidden group"
    >
      <motion.div
        className="absolute inset-0 bg-yellow-500/5"
        initial={{ scale: 0 }}
        whileHover={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        className="text-yellow-400 z-10"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {icon}
      </motion.div>
      <p className="text-gray-200 text-lg z-10">{title}</p>
    </motion.div>
  );
}