import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Video,
  TrendingUp,
  Settings,
  LogOut,
  Plus,
  FileText,
  CheckSquare,
  Square,
  Upload,
  ArrowRight,
  Clock,
  Activity,
  Check,
  AlertTriangle,
  LayoutDashboard,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Cpu,
  Database,
  User,
  Lock,
  Mail,
  FileSpreadsheet,
  Layers
} from 'lucide-react';

import {
  getDB,
  saveDB,
  resetDatabase
} from './mockData';
import type {
  Course,
  CourseObjective,
  CourseMaterial,
  Lecture,
  LectureReport,
  FollowUp,
  User as UserType
} from './mockData';

// Templates for lecture simulation
const TRANSCRIPT_TEMPLATES = [
  {
    title: 'B7609 — Session 5: Building with the Claude API — Structured Outputs & RAG Patterns',
    objectives: 'Apply APIs and prompt engineering to build functional AI-powered prototypes and business productivity tools',
    transcript: 'Good morning everyone. Today we are moving from theory to hands-on building. You have heard about APIs in the abstract, but today we are going to actually call the Claude API programmatically. The core idea is simple: instead of typing into a chat box, you write code that sends a message and receives a response. You supply a system prompt that defines the behavior, and a user message that contains the task. The model returns text. From there, the possibilities are endless. We will also cover structured outputs—forcing the model to return JSON that your application can parse reliably. And we will look at Retrieval Augmented Generation, or RAG: embedding your company\'s documents so the model can answer questions grounded in your proprietary data. I will share a starter notebook on Canvas after class. This is the foundation for every project on the Build track.',
    topics: [
      { topic: 'API architecture: system prompt, user message, response lifecycle', timeSpent: '20 mins' },
      { topic: 'Structured outputs and JSON schema enforcement', timeSpent: '25 mins' },
      { topic: 'Retrieval Augmented Generation (RAG) — embeddings and vector search', timeSpent: '30 mins' },
      { topic: 'Q&A: cost management, rate limits, and fallback strategies', timeSpent: '15 mins' }
    ],
    gaps: [
      {
        concept: 'Chunking strategies for RAG document ingestion',
        evidence: 'Several students asked how to handle very long documents—does the whole document go into the embedding, or do you split it first?',
        recommendation: 'In the next session, demonstrate three chunking strategies (fixed-size, sentence-boundary, semantic) and show how retrieval quality changes with each approach.'
      }
    ],
    commitments: [
      { description: 'Share the Claude API starter notebook and .env template on Canvas.', status: 'Open' as const },
      { description: 'Post a cost calculator spreadsheet showing token pricing at different usage volumes.', status: 'Open' as const }
    ],
    recommendations: [
      'Begin next session with a live demo where a student\'s project API call is debugged in front of the class.',
      'Introduce prompt caching as a cost optimization technique—relevant for students hitting rate limits in their projects.'
    ],
    feedback: {
      content: {
        strengths: ['Transitioning from conceptual to hands-on in Session 5 was perfectly timed—students had enough theory to appreciate why the API works the way it does.', 'The RAG explanation using the law firm case study made embeddings immediately concrete and business-relevant.'],
        opportunities: ['The difference between semantic search and keyword search deserves more time—several students assumed RAG is just "smarter CTRL+F."']
      },
      delivery: {
        strengths: ['Live coding on the projector kept energy high.', 'The structured output demo was clean and immediately reproducible.'],
        opportunities: ['Increase font size in the code editor for back-row visibility.', 'Slow down slightly when typing API credentials—students need time to follow along.']
      },
      engagement: {
        strengths: ['Build-track students were noticeably more engaged in this session.', 'The cost calculator exercise prompted healthy debate about which project architectures are economically viable at scale.'],
        opportunities: ['Ensure Tool Workshop students see how RAG connects to the tools they are evaluating—most commercial AI tools use RAG under the hood.']
      },
      structure: {
        strengths: ['Clean progression: what is an API → make a call → structure the output → retrieve from documents.', 'Ending with a hands-on notebook exercise gave students something concrete to take home.'],
        opportunities: ['The RAG section ran long; consider splitting it across two sessions to allow time for in-class experimentation.']
      }
    }
  },
  {
    title: 'B7609 — Session 6: AI Agent Design — From Chatbots to Autonomous Workflows',
    objectives: 'Critically evaluate emerging AI agent architectures and multi-modal systems for enterprise integration',
    transcript: 'Good afternoon. We have been talking about agents in the abstract for several sessions. Today we are going to get specific. An agent is a system that uses a model to decide what actions to take in pursuit of a goal. The key word is "decide." A chatbot responds. An agent plans. The components are: a model for reasoning, tools the model can invoke (search, code execution, database writes, API calls), and memory that persists across steps. The challenging part is not building the happy path. The challenging part is failure handling. What happens when a tool call returns an error? What happens when the model misunderstands the task halfway through a multi-step workflow? How do you audit what the agent did after the fact? These are governance questions, not engineering questions. I want you to leave today thinking about agents not as cool demos but as systems that need the same rigor as any software you would deploy in production.',
    topics: [
      { topic: 'Agent architecture: model, tools, memory, and goal representation', timeSpent: '20 mins' },
      { topic: 'Tool use and function calling — how agents take actions in the world', timeSpent: '25 mins' },
      { topic: 'Multi-agent orchestration — handoffs, subagents, and parallel workflows', timeSpent: '20 mins' },
      { topic: 'Enterprise governance: constraints, audit logs, and human-in-the-loop patterns', timeSpent: '25 mins' }
    ],
    gaps: [
      {
        concept: 'Designing idempotent agent actions for reliable retry behavior',
        evidence: 'Students asked what happens when an agent takes an action (e.g., sends an email or writes to a database) and then the workflow fails midway. Do the actions get rolled back?',
        recommendation: 'In the next session, introduce the concept of idempotent tools: actions that can be safely retried without side effects. Walk through a concrete example of a non-idempotent vs. idempotent tool design.'
      }
    ],
    commitments: [
      { description: 'Share the Mindspan Labs agent governance reference document on Canvas.', status: 'Open' as const },
      { description: 'Provide a template agent system prompt with tool definitions for student projects.', status: 'Open' as const }
    ],
    recommendations: [
      'Demo a real agent failure mode next session—show a case where the model loops, gets confused, or calls the wrong tool. This builds appropriate skepticism.',
      'Invite students who are building agents for their projects to present a 5-minute architecture walkthrough for peer feedback.'
    ],
    feedback: {
      content: {
        strengths: ['Framing agents as "systems that need production rigor" rather than "cool demos" set the right expectation for enterprise applicability.', 'The governance section was the most practically relevant content for the EMBA audience—they will manage these systems, not just build them.'],
        opportunities: ['The multi-agent orchestration section was the densest—students would benefit from a visual diagram showing the handoff pattern.']
      },
      delivery: {
        strengths: ['The contrast between "a chatbot responds, an agent plans" was a memorable one-liner that anchored the session.', 'Energy was high throughout a long day.'],
        opportunities: ['The governance section toward the end competed with end-of-day fatigue; consider moving it earlier.']
      },
      engagement: {
        strengths: ['The "who is liable when an agent makes a mistake?" debate was the most animated discussion of the semester.', 'Students on the Lead a Project track were highly engaged—agent governance is directly relevant to their work.'],
        opportunities: ['Build-track students wanted more hands-on time; the session was lecture-heavy relative to the previous one.']
      },
      structure: {
        strengths: ['The four-component agent model (model, tools, memory, goal) was an excellent organizing framework for a complex topic.', 'Ending with governance rather than architecture was the right editorial call—it leaves students thinking about responsibility, not just capability.'],
        opportunities: ['Provide a one-page reference sheet of the agent architecture components before the next project check-in.']
      }
    }
  }
];

export default function App() {
  // DB State
  const [db, setDb] = useState(getDB());
  
  // Navigation & Page State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses' | 'reports' | 'roadmaps' | 'settings'>('dashboard');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedLectureId, setSelectedLectureId] = useState<string | null>(null);
  
  // Auth State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  // Modal States
  const [isCreateCourseOpen, setIsCreateCourseOpen] = useState(false);
  const [isUploadLectureOpen, setIsUploadLectureOpen] = useState(false);
  
  // Form States
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseSemester, setNewCourseSemester] = useState('Spring 2026');
  const [newCourseSyllabus, setNewCourseSyllabus] = useState('');
  
  // Guided Tour States
  const [tourStep, setTourStep] = useState<number>(0);
  
  // Upload Lecture Wizard States
  const [uploadStep, setUploadStep] = useState(1);
  const [uploadCourseId, setUploadCourseId] = useState('');
  const [lectureTitle, setLectureTitle] = useState('');
  const [uploadType, setUploadType] = useState<'video' | 'transcript'>('video');
  const [selectedVideoName, setSelectedVideoName] = useState('');
  const [selectedTranscriptName, setSelectedTranscriptName] = useState('');
  const [selectedSlidesName, setSelectedSlidesName] = useState('');
  const [transcriptType, setTranscriptType] = useState<'preset-1' | 'preset-2' | 'custom'>('preset-1');
  const [customTranscript, setCustomTranscript] = useState('');
  
  // Pipeline Simulation States
  const [isPipelineRunning, setIsPipelineRunning] = useState(false);
  const [pipelineProgress, setPipelineProgress] = useState(0);
  const [activeAgent, setActiveAgent] = useState<number>(0);
  const [pipelineLog, setPipelineLog] = useState<string[]>([]);
  
  // Course Detail Tab State
  const [courseTab, setCourseTab] = useState<'overview' | 'roadmap' | 'lectures' | 'followups' | 'insights'>('overview');
  
  // Settings States (Mock Google Cloud Architecture Configuration)
  const [llmModel, setLlmModel] = useState('gemini-2.5-pro');
  const [sttLanguage, setSttLanguage] = useState('en-US');
  const [vectorSearchIndexStatus] = useState('Active (8 Vectors)');
  const [gcsBucketName, setGcsBucketName] = useState('p360-lecture-recordings-prod');

  // Load user session on start
  useEffect(() => {
    if (db.user) {
      setEmail(db.user.email);
    }
  }, [db.user]);

  // DB Sync Helper
  const refreshDb = () => {
    setDb(getDB());
  };

  // Auth Handlers
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    if (authMode === 'login') {
      const loggedUser: UserType = {
        id: 'user-1',
        email: email,
        name: email.split('@')[0].split('.').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ') || 'Professor'
      };
      const updated = { ...db, user: loggedUser };
      saveDB(updated);
      setDb(updated);
      setTourStep(1); // Auto-start tour on first login!
    } else {
      if (!name) return;
      const newUser: UserType = {
        id: 'user-' + Date.now(),
        email: email,
        name: name
      };
      const updated = { ...db, user: newUser };
      saveDB(updated);
      setDb(updated);
    }
  };

  const handleLogout = () => {
    const updated = { ...db, user: null };
    saveDB(updated);
    setDb(updated);
    setEmail('');
    setPassword('');
    setName('');
    setSelectedCourseId(null);
    setSelectedLectureId(null);
    setActiveTab('dashboard');
  };

  // Course Actions
  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseName.trim()) return;

    const courseId = 'course-' + Date.now();
    const newCourse: Course = {
      id: courseId,
      userId: db.user?.id || 'user-1',
      courseName: newCourseName,
      semester: newCourseSemester
    };

    // Auto-generate objectives if syllabus text is pasted (Agent 1: Course Mapper mock)
    const newObjectives: CourseObjective[] = [];
    if (newCourseSyllabus.trim()) {
      // Split syllabus into items or create custom objectives
      const lines = newCourseSyllabus.split('\n').filter(l => l.trim().length > 10).slice(0, 4);
      if (lines.length > 0) {
        lines.forEach((line, idx) => {
          newObjectives.push({
            id: `obj-${courseId}-${idx}`,
            courseId: courseId,
            objective: line.replace(/^[0-9.-]\s*/, '').trim(),
            status: 'Not Covered'
          });
        });
      } else {
        newObjectives.push({
          id: `obj-${courseId}-1`,
          courseId: courseId,
          objective: 'Analyze and implement core architectural paradigms related to: ' + newCourseName,
          status: 'Not Covered'
        });
      }
    } else {
      // Default Objectives
      newObjectives.push(
        {
          id: `obj-${courseId}-1`,
          courseId: courseId,
          objective: 'Demonstrate competency in primary methodologies of ' + newCourseName,
          status: 'Not Covered'
        },
        {
          id: `obj-${courseId}-2`,
          courseId: courseId,
          objective: 'Design and deploy production-ready applications within course frameworks',
          status: 'Not Covered'
        }
      );
    }

    const updated = {
      ...db,
      courses: [...db.courses, newCourse],
      objectives: [...db.objectives, ...newObjectives]
    };
    
    saveDB(updated);
    setDb(updated);

    // Reset Form
    setNewCourseName('');
    setNewCourseSemester('Spring 2026');
    setNewCourseSyllabus('');
    setIsCreateCourseOpen(false);
    
    // Auto navigate to the course detail
    setSelectedCourseId(courseId);
    setCourseTab('overview');
    setActiveTab('courses');
  };

  // Follow-up Actions
  const toggleFollowUp = (fId: string) => {
    const updatedFollowUps = db.followUps.map(f => {
      if (f.id === fId) {
        return { ...f, status: f.status === 'Open' ? 'Completed' as const : 'Open' as const };
      }
      return f;
    });

    const updated = { ...db, followUps: updatedFollowUps };
    saveDB(updated);
    setDb(updated);
  };

  // Lecture Upload & Pipeline triggers
  const triggerLecturePipeline = () => {
    if (!uploadCourseId || !lectureTitle) return;
    
    setIsPipelineRunning(true);
    setUploadStep(4);
    setPipelineProgress(0);
    setActiveAgent(1);
    setPipelineLog(['[SYSTEM] Initializing audio/video processing pipeline...']);

    // Agent timeline simulation
    const agentSequence = [
      { agent: 1, name: 'Agent 1: Course Mapper', task: 'Reviewing syllabus and contextual course parameters...', duration: 1200 },
      { agent: 2, name: 'Agent 2: Lecture Analyzer', task: 'Processing audio transcript. Extracting structural concepts and conversation timings...', duration: 1400 },
      { agent: 3, name: 'Agent 3: Objective Alignment Agent', task: 'Aligning topics discussed with course objectives...', duration: 1500 },
      { agent: 4, name: 'Agent 4: Learning Gap Agent', task: 'Identifying conceptual bottlenecks and questions from student audio...', duration: 1500 },
      { agent: 5, name: 'Agent 5: Commitment Tracker', task: 'Searching transcripts for future deliverables and administrative commitments...', duration: 1100 },
      { agent: 6, name: 'Agent 6: Teaching Coach', task: 'Evaluating vocal pacing, transition fluidity, and session delivery metrics...', duration: 1300 }
    ];

    let currentAgentIndex = 0;
    
    const runNextAgent = () => {
      if (currentAgentIndex >= agentSequence.length) {
        // Complete the pipeline and save database
        setTimeout(() => {
          finalizeLectureGeneration();
        }, 1000);
        return;
      }

      const activeAgentData = agentSequence[currentAgentIndex];
      setActiveAgent(activeAgentData.agent);
      setPipelineLog(prev => [
        ...prev,
        `[PROCESS] Running ${activeAgentData.name}...`,
        `[STATUS] ${activeAgentData.task}`
      ]);
      
      // Calculate average percentage
      setPipelineProgress(Math.round(((currentAgentIndex) / agentSequence.length) * 100));

      setTimeout(() => {
        setPipelineLog(prev => [...prev, `[SUCCESS] ${activeAgentData.name} completed successfully.`]);
        currentAgentIndex++;
        setPipelineProgress(Math.round(((currentAgentIndex) / agentSequence.length) * 100));
        runNextAgent();
      }, activeAgentData.duration);
    };

    runNextAgent();
  };

  const finalizeLectureGeneration = () => {
    const lectureId = 'lec-' + Date.now();
    const reportId = 'rep-' + Date.now();
    
    // Resolve templates based on user choice
    let templateData = TRANSCRIPT_TEMPLATES[0];
    if (transcriptType === 'preset-2') {
      templateData = TRANSCRIPT_TEMPLATES[1];
    } else if (transcriptType === 'custom') {
      // Build dummy template data using custom transcript input
      templateData = {
        title: lectureTitle,
        objectives: db.objectives.find(o => o.courseId === uploadCourseId)?.objective || 'Review general principles.',
        transcript: customTranscript || 'Standard lecture discussion transcript text was uploaded.',
        topics: [
          { topic: 'Key Core Concepts', timeSpent: '45 mins' },
          { topic: 'Class Review & Inquiries', timeSpent: '20 mins' }
        ],
        gaps: [
          {
            concept: 'General Conceptual Clarification',
            evidence: 'Class questions indicated moderate confusion on core execution details.',
            recommendation: 'In the next class, supply 3 real-world code blocks showing architectural configurations.'
          }
        ],
        commitments: [
          { description: 'Provide the recommended article links in the syllabus announcement tab.', status: 'Open' as const }
        ],
        recommendations: [
          'Briefly revisit the central theme of this lecture for 10 minutes at the beginning of the next class.',
          'Upload visual architecture diagrams to the course library.'
        ],
        feedback: {
          content: {
            strengths: ['Highly tailored lecture materials.', 'Perfect alignment with active course goals.'],
            opportunities: ['Consider creating interactive slides rather than static texts.']
          },
          delivery: {
            strengths: ['Consistent tone and clean projection.', 'Logical flow of themes.'],
            opportunities: ['Slow down in the middle section.']
          },
          engagement: {
            strengths: ['Direct response to active inquiries.', 'High student involvement.'],
            opportunities: ['Include automated quick quizzes to maintain focus.']
          },
          structure: {
            strengths: ['Excellent transitions between outline parts.', 'Clear final summary.'],
            opportunities: ['Ensure coding demonstrations are structured earlier.']
          }
        }
      };
    }

    // 1. Create Lecture object
    const newLecture: Lecture = {
      id: lectureId,
      courseId: uploadCourseId,
      lectureTitle: lectureTitle,
      uploadDate: new Date().toISOString(),
      videoPath: uploadType === 'video' ? `lectures/${selectedVideoName || 'recording.mp4'}` : undefined,
      transcript: templateData.transcript
    };

    // 2. Create Lecture Report
    // Fetch one matching objective for evidence mapping
    const matchedObj = db.objectives.find(o => o.courseId === uploadCourseId);
    
    // Update objective statuses
    const updatedObjectives = db.objectives.map(o => {
      if (matchedObj && o.id === matchedObj.id) {
        return { ...o, status: 'Covered' as const };
      }
      return o;
    });

    const newReport: LectureReport = {
      id: reportId,
      lectureId: lectureId,
      summary: `In this session, the discussion highlighted critical elements matching "${lectureTitle}". Prof. Ben Sliman mapped the theoretical frameworks using logical examples, focusing on execution metrics and real-world constraints.\n\nThe students showed high curiosity with targeted queries about business applications and implementation bottlenecks. Clear diagrams and live examples contextualized the solutions, resulting in strong syllabus objective coverage.`,
      objectivesCovered: matchedObj ? [
        {
          objectiveId: matchedObj.id,
          objective: matchedObj.objective,
          status: 'Covered',
          evidence: `Presented extensive slides and live blackboard diagrams addressing: "${matchedObj.objective}".`
        }
      ] : [],
      topicsDiscussed: templateData.topics,
      studentEngagement: {
        questionsCount: templateData.gaps.length + 3,
        discussionMoments: 4,
        participationIndicator: 'High',
        questions: [
          'How does this deploy seamlessly to enterprise cloud architecture?',
          'What are the security parameters we should optimize first?',
          'Is the performance overhead of this pattern negligible at scale?'
        ]
      },
      learningGaps: templateData.gaps,
      commitmentsMade: templateData.commitments,
      nextLectureRecommendations: templateData.recommendations,
      teachingFeedback: templateData.feedback
    };

    // 3. Create FollowUps
    const newFollowUps: FollowUp[] = templateData.commitments.map((c, idx) => ({
      id: `fup-new-${Date.now()}-${idx}`,
      courseId: uploadCourseId,
      lectureId: lectureId,
      lectureTitle: lectureTitle,
      description: c.description,
      dateIdentified: new Date().toISOString().split('T')[0],
      status: 'Open'
    }));

    // Update Database
    const updatedDb = {
      ...db,
      lectures: [...db.lectures, newLecture],
      reports: [...db.reports, newReport],
      followUps: [...db.followUps, ...newFollowUps],
      objectives: updatedObjectives
    };

    saveDB(updatedDb);
    setDb(updatedDb);

    // Reset Wizard
    setIsPipelineRunning(false);
    setIsUploadLectureOpen(false);
    setUploadStep(1);
    setUploadCourseId('');
    setLectureTitle('');
    setUploadType('video');
    setSelectedVideoName('');
    setSelectedTranscriptName('');
    setSelectedSlidesName('');
    setTranscriptType('preset-1');
    setCustomTranscript('');

    // Open the new report page directly
    setSelectedCourseId(uploadCourseId);
    setSelectedLectureId(lectureId);
    setCourseTab('lectures');
    setActiveTab('courses');
  };

  // Reset database handler
  const handleResetDB = () => {
    if (window.confirm('Are you sure you want to reset the database? This will revert all custom courses, follow-ups, and reports to their initial pristine states.')) {
      resetDatabase();
      refreshDb();
      setSelectedCourseId(null);
      setSelectedLectureId(null);
      setActiveTab('dashboard');
    }
  };

  // Core Statistics Calculation
  const totalCourses = db.courses.length;
  const totalLecturesProcessed = db.lectures.length;
  const openFollowUpsCount = db.followUps.filter(f => f.status === 'Open').length;
  
  // Calculate average objectives coverage
  const totalObjs = db.objectives.length;
  const coveredObjs = db.objectives.filter(o => o.status === 'Covered').length;
  const partiallyCoveredObjs = db.objectives.filter(o => o.status === 'Partially Covered').length;
  const coveragePercentage = totalObjs > 0 
    ? Math.round(((coveredObjs + (partiallyCoveredObjs * 0.5)) / totalObjs) * 100) 
    : 0;

  // Recent Activity details
  const getRecentActivity = () => {
    return db.lectures.map(l => {
      const course = db.courses.find(c => c.id === l.courseId);
      
      let status: 'Completed' | 'Needs Follow Up' | 'Planned' = 'Completed';
      const hasOpenFollowUp = db.followUps.some(f => f.lectureId === l.id && f.status === 'Open');
      if (hasOpenFollowUp) {
        status = 'Needs Follow Up';
      }

      return {
        id: l.id,
        courseId: l.courseId,
        courseName: course?.courseName || 'General',
        lectureTitle: l.lectureTitle,
        date: new Date(l.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: status
      };
    }).sort((a, b) => b.id.localeCompare(a.id)).slice(0, 5);
  };

  // Render Authentication View
  if (!db.user) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Layers size={28} className="text-primary-blue" style={{ color: 'var(--primary-blue)' }} />
              Professor360
            </div>
            <div className="auth-subtitle">Transform lectures into teaching intelligence</div>
          </div>

          <form onSubmit={handleAuth}>
            {authMode === 'register' && (
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--secondary-text)' }} />
                  <input
                    type="text"
                    required
                    placeholder="Dr. Jane Doe"
                    className="input-field"
                    style={{ paddingLeft: '36px' }}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="input-group">
              <label className="input-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--secondary-text)' }} />
                <input
                  type="email"
                  required
                  placeholder="name@university.edu"
                  className="input-field"
                  style={{ paddingLeft: '36px' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--secondary-text)' }} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="input-field"
                  style={{ paddingLeft: '36px' }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '8px' }}>
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '13px' }}>
            <span style={{ color: 'var(--secondary-text)' }}>
              {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary-blue)',
                fontWeight: '600',
                cursor: 'pointer',
                padding: '0 4px'
              }}
            >
              {authMode === 'login' ? 'Create Account' : 'Sign In'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render MAIN application
  return (
    <div id="root">
      
      {/* Persistant LEFT SIDEBAR */}
      <aside className="sidebar">
        <div className="nav-section">
          <div className="nav-logo">
            <Layers size={22} style={{ color: 'var(--primary-blue)' }} />
            <span>Professor360</span>
            <span className="nav-logo-sub">MVP</span>
          </div>
        </div>

        <ul className="nav-links">
          <li>
            <button
              onClick={() => {
                setActiveTab('dashboard');
                setSelectedCourseId(null);
                setSelectedLectureId(null);
              }}
              className={`nav-item-btn ${activeTab === 'dashboard' && !selectedCourseId ? 'active' : ''}`}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                setActiveTab('courses');
                setSelectedCourseId(null);
                setSelectedLectureId(null);
              }}
              className={`nav-item-btn ${activeTab === 'courses' && !selectedCourseId ? 'active' : ''}`}
            >
              <BookOpen size={18} />
              <span>Courses</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                setActiveTab('reports');
                setSelectedCourseId(null);
                setSelectedLectureId(null);
              }}
              className={`nav-item-btn ${activeTab === 'reports' && !selectedCourseId ? 'active' : ''}`}
            >
              <FileText size={18} />
              <span>Reports</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                setActiveTab('roadmaps');
                setSelectedCourseId(null);
                setSelectedLectureId(null);
              }}
              className={`nav-item-btn ${activeTab === 'roadmaps' && !selectedCourseId ? 'active' : ''}`}
            >
              <TrendingUp size={18} />
              <span>Roadmaps</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                setActiveTab('settings');
                setSelectedCourseId(null);
                setSelectedLectureId(null);
              }}
              className={`nav-item-btn ${activeTab === 'settings' && !selectedCourseId ? 'active' : ''}`}
            >
              <Settings size={18} />
              <span>Settings</span>
            </button>
          </li>
          <li style={{ borderTop: '1px solid var(--border)', marginTop: '8px', paddingTop: '8px' }}>
            <button
              onClick={() => {
                setActiveTab('dashboard');
                setSelectedCourseId(null);
                setSelectedLectureId(null);
                setTourStep(1);
              }}
              className="nav-item-btn"
              style={{ color: 'var(--primary-blue)', fontWeight: '600' }}
            >
              <Sparkles size={18} />
              <span>Interactive Tour</span>
            </button>
          </li>
        </ul>

        {/* User Card */}
        <div className="nav-user">
          <div className="user-avatar">
            {db.user.name.charAt(0)}
          </div>
          <div className="user-info">
            <span className="user-name">{db.user.name}</span>
            <span className="user-role">Faculty Professor</span>
          </div>
          <button 
            onClick={handleLogout} 
            title="Log Out"
            style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--secondary-text)' }}
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="main-content">
        
        {/* CONDITIONAL RENDERING OF ACTIVE VIEW OR DETAIL SCREEN */}

        {/* 1. VIEWING A LECTURE REPORT PAGE DIRECTLY */}
        {selectedLectureId ? (
          (() => {
            const lecture = db.lectures.find(l => l.id === selectedLectureId);
            const report = db.reports.find(r => r.lectureId === selectedLectureId);
            const course = db.courses.find(c => c.id === lecture?.courseId);
            
            if (!lecture || !report) return <div className="dashboard-body">Report not found.</div>;

            return (
              <>
                <div className="dashboard-header">
                  <div className="dashboard-title-area">
                    <button 
                      onClick={() => setSelectedLectureId(null)}
                      className="btn btn-secondary btn-sm"
                      style={{ alignSelf: 'flex-start', marginBottom: '12px' }}
                    >
                      <ArrowLeft size={14} /> Back to Course Detail
                    </button>
                    <h2>{lecture.lectureTitle}</h2>
                    <p style={{ fontSize: '13px' }}>
                      {course?.courseName} • Uploaded on {new Date(lecture.uploadDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                      onClick={() => {
                        alert('This transcript will be opened in a mock editing screen in Phase 2.');
                      }} 
                      className="btn"
                    >
                      <FileText size={16} /> View Transcript
                    </button>
                    <button 
                      onClick={() => window.print()} 
                      className="btn btn-primary"
                    >
                      Export PDF
                    </button>
                  </div>
                </div>

                <div className="dashboard-body" style={{ maxWidth: '1000px' }}>
                  {/* Executive Summary */}
                  <div className="card" style={{ backgroundColor: 'var(--section-bg)', borderLeft: '4px solid var(--primary-blue)' }}>
                    <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Sparkles size={20} style={{ color: 'var(--primary-blue)' }} /> Executive Summary
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {report.summary.split('\n\n').map((para, i) => (
                        <p key={i} style={{ color: 'var(--dark-text)', lineHeight: '1.6', fontSize: '14.5px' }}>{para}</p>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations for Next Lecture */}
                  <div className="card" style={{ borderLeft: '4px solid var(--success)' }}>
                    <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Activity size={20} style={{ color: 'var(--success)' }} /> Next Lecture Blueprint & Recommendations
                    </h3>
                    <ul className="bullet-list">
                      {report.nextLectureRecommendations.map((rec, i) => (
                        <li key={i} style={{ color: 'var(--dark-text)', fontSize: '13.5px', fontWeight: '500' }}>
                          {typeof rec === 'string' ? rec : (rec as { text: string }).text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Two Columns for Alignment and Topics */}
                  <div className="grid-2">
                    {/* Objectives Covered */}
                    <div className="card">
                      <h3 style={{ marginBottom: '16px' }}>Objectives Covered</h3>
                      {report.objectivesCovered.length > 0 ? (
                        <div className="table-container">
                          <table className="data-table">
                            <thead>
                              <tr>
                                <th>Objective</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {report.objectivesCovered.map((obj, i) => (
                                <tr key={i}>
                                  <td style={{ fontWeight: '500' }}>
                                    {obj.objective}
                                    <div style={{ fontSize: '11px', color: 'var(--secondary-text)', marginTop: '4px', fontStyle: 'italic' }}>
                                      <strong>Evidence:</strong> {obj.evidence}
                                    </div>
                                  </td>
                                  <td>
                                    <span className="badge badge-success">Covered</span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div style={{ padding: '16px', textAlign: 'center', color: 'var(--secondary-text)' }}>
                          No syllabus objectives were mapped to this lecture.
                        </div>
                      )}
                    </div>

                    {/* Topics Discussed */}
                    <div className="card">
                      <h3 style={{ marginBottom: '16px' }}>Topics & Time Allocation</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {report.topicsDiscussed.map((topic, i) => (
                          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '8px', borderBottom: '1px solid var(--border)' }}>
                            <span style={{ fontWeight: '500', color: 'var(--dark-text)' }}>{topic.topic}</span>
                            <span className="badge badge-neutral" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Clock size={12} /> {topic.timeSpent}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Student Engagement */}
                  <div className="card">
                    <h3 style={{ marginBottom: '16px' }}>Student Engagement</h3>
                    <div className="grid-3" style={{ marginBottom: '24px' }}>
                      <div style={{ borderRight: '1px solid var(--border)', paddingRight: '16px' }}>
                        <div className="caption">STUDENT QUESTIONS</div>
                        <div className="card-value" style={{ color: 'var(--primary-blue)' }}>{report.studentEngagement.questionsCount}</div>
                      </div>
                      <div style={{ borderRight: '1px solid var(--border)', paddingRight: '16px' }}>
                        <div className="caption">DISCUSSION MOMENTS</div>
                        <div className="card-value" style={{ color: 'var(--success)' }}>{report.studentEngagement.discussionMoments}</div>
                      </div>
                      <div>
                        <div className="caption">PARTICIPATION STATUS</div>
                        <div style={{ marginTop: '8px' }}>
                          <span className={`badge ${report.studentEngagement.participationIndicator === 'High' ? 'badge-success' : 'badge-warning'}`}>
                            {report.studentEngagement.participationIndicator} Interaction
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                      <h4 style={{ marginBottom: '12px', fontSize: '13px', textTransform: 'uppercase', color: 'var(--secondary-text)', letterSpacing: '0.05em' }}>Key Student Questions</h4>
                      <ul className="bullet-list">
                        {report.studentEngagement.questions.map((q, i) => (
                          <li key={i} style={{ fontStyle: 'italic', color: 'var(--dark-text)', fontSize: '13.5px' }}>"{q}"</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Learning Gaps */}
                  <div className="card">
                    <h3 style={{ marginBottom: '16px' }}>Learning Gaps & Friction Points</h3>
                    {report.learningGaps.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {report.learningGaps.map((gap, i) => (
                          <div key={i} className="gap-card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <AlertTriangle size={18} style={{ color: 'var(--warning)' }} />
                              <strong style={{ fontSize: '15px', color: 'var(--dark-text)' }}>{gap.concept}</strong>
                            </div>
                            <p style={{ fontSize: '13.5px', color: 'var(--dark-text)' }}>
                              <strong>Evidence:</strong> {gap.evidence}
                            </p>
                            <div style={{ backgroundColor: 'var(--section-bg)', padding: '12px', borderLeft: '3px solid var(--primary-blue)', fontSize: '13px', marginTop: '4px' }}>
                              <strong>AI Recommendation:</strong> {gap.recommendation}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ padding: '16px', textAlign: 'center', color: 'var(--secondary-text)' }}>
                        No learning gaps were flagged for this lecture. Excellent comprehension!
                      </div>
                    )}
                  </div>

                  {/* Commitments Made */}
                  <div className="card">
                    <h3 style={{ marginBottom: '16px' }}>Commitments & Follow Ups Identified</h3>
                    {report.commitmentsMade.length > 0 ? (
                      <div className="table-container">
                        <table className="data-table">
                          <thead>
                            <tr>
                              <th>Commitment Promise</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {report.commitmentsMade.map((c, i) => (
                              <tr key={i}>
                                <td style={{ fontWeight: '500', color: 'var(--dark-text)' }}>{c.description}</td>
                                <td>
                                  <span className={`badge ${c.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                                    {c.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div style={{ padding: '16px', textAlign: 'center', color: 'var(--secondary-text)' }}>
                        No verbal administrative commitments were identified in this recording.
                      </div>
                    )}
                  </div>

                  {/* Teaching Delivery Feedback */}
                  <div className="card">
                    <h3 style={{ marginBottom: '8px' }}>Teaching Feedback Report</h3>
                    <p style={{ marginBottom: '24px' }}>AI-driven analysis of lecture delivery styles, structure transitions, content coverage, and classroom engagement.</p>

                    <div className="coach-section">
                      {/* Content Category */}
                      <div className="coach-category">
                        <div className="coach-cat-header">
                          <span>Content Alignment</span>
                          <span style={{ color: 'var(--success)', fontWeight: '600' }}>94% Score</span>
                        </div>
                        <div className="coach-cat-body">
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--success)' }}>STRENGTHS</strong>
                            <ul className="bullet-list pos" style={{ marginTop: '8px' }}>
                              {report.teachingFeedback.content.strengths.map((s, idx) => <li key={idx}>{s}</li>)}
                            </ul>
                          </div>
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--warning)' }}>IMPROVEMENT OPPORTUNITIES</strong>
                            <ul className="bullet-list neg" style={{ marginTop: '8px' }}>
                              {report.teachingFeedback.content.opportunities.map((o, idx) => <li key={idx}>{o}</li>)}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Delivery Category */}
                      <div className="coach-category">
                        <div className="coach-cat-header">
                          <span>Vocal Delivery & Pacing</span>
                          <span style={{ color: 'var(--success)', fontWeight: '600' }}>89% Score</span>
                        </div>
                        <div className="coach-cat-body">
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--success)' }}>STRENGTHS</strong>
                            <ul className="bullet-list pos" style={{ marginTop: '8px' }}>
                              {report.teachingFeedback.delivery.strengths.map((s, idx) => <li key={idx}>{s}</li>)}
                            </ul>
                          </div>
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--warning)' }}>IMPROVEMENT OPPORTUNITIES</strong>
                            <ul className="bullet-list neg" style={{ marginTop: '8px' }}>
                              {report.teachingFeedback.delivery.opportunities.map((o, idx) => <li key={idx}>{o}</li>)}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Engagement Category */}
                      <div className="coach-category">
                        <div className="coach-cat-header">
                          <span>Classroom Engagement</span>
                          <span style={{ color: 'var(--success)', fontWeight: '600' }}>92% Score</span>
                        </div>
                        <div className="coach-cat-body">
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--success)' }}>STRENGTHS</strong>
                            <ul className="bullet-list pos" style={{ marginTop: '8px' }}>
                              {report.teachingFeedback.engagement.strengths.map((s, idx) => <li key={idx}>{s}</li>)}
                            </ul>
                          </div>
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--warning)' }}>IMPROVEMENT OPPORTUNITIES</strong>
                            <ul className="bullet-list neg" style={{ marginTop: '8px' }}>
                              {report.teachingFeedback.engagement.opportunities.map((o, idx) => <li key={idx}>{o}</li>)}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Structure Category */}
                      <div className="coach-category">
                        <div className="coach-cat-header">
                          <span>Lecture Structure & Segments</span>
                          <span style={{ color: 'var(--success)', fontWeight: '600' }}>95% Score</span>
                        </div>
                        <div className="coach-cat-body">
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--success)' }}>STRENGTHS</strong>
                            <ul className="bullet-list pos" style={{ marginTop: '8px' }}>
                              {report.teachingFeedback.structure.strengths.map((s, idx) => <li key={idx}>{s}</li>)}
                            </ul>
                          </div>
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--warning)' }}>IMPROVEMENT OPPORTUNITIES</strong>
                            <ul className="bullet-list neg" style={{ marginTop: '8px' }}>
                              {report.teachingFeedback.structure.opportunities.map((o, idx) => <li key={idx}>{o}</li>)}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            );
          })()
        ) : selectedCourseId ? (
          
          /* 2. VIEWING A SPECIFIC COURSE DETAIL SCREEN */
          (() => {
            const course = db.courses.find(c => c.id === selectedCourseId);
            if (!course) return <div className="dashboard-body">Course not found.</div>;

            // Course stats
            const courseObjectives = db.objectives.filter(o => o.courseId === selectedCourseId);
            const courseLectures = db.lectures.filter(l => l.courseId === selectedCourseId);
            const courseFollowUps = db.followUps.filter(f => f.courseId === selectedCourseId);
            const openCourseFollowUps = courseFollowUps.filter(f => f.status === 'Open').length;

            const courseCovered = courseObjectives.filter(o => o.status === 'Covered').length;
            const coursePartially = courseObjectives.filter(o => o.status === 'Partially Covered').length;
            const courseTotalObjs = courseObjectives.length;
            const courseCoverage = courseTotalObjs > 0 
              ? Math.round(((courseCovered + (coursePartially * 0.5)) / courseTotalObjs) * 100) 
              : 0;

            return (
              <>
                <div className="dashboard-header">
                  <div className="dashboard-title-area">
                    <button 
                      onClick={() => setSelectedCourseId(null)}
                      className="btn btn-secondary btn-sm"
                      style={{ alignSelf: 'flex-start', marginBottom: '12px' }}
                    >
                      <ArrowLeft size={14} /> Back to Courses
                    </button>
                    <h2>{course.courseName}</h2>
                    <p>{course.semester} • {courseLectures.length} Lectures processed</p>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                      onClick={() => {
                        setUploadCourseId(selectedCourseId);
                        setIsUploadLectureOpen(true);
                      }} 
                      className="btn btn-primary"
                    >
                      <Upload size={16} /> Process Lecture Video
                    </button>
                  </div>
                </div>

                <div className="dashboard-body">
                  {/* Tabs Row */}
                  <div className="tab-container">
                    <button 
                      onClick={() => setCourseTab('overview')} 
                      className={`tab-btn ${courseTab === 'overview' ? 'active' : ''}`}
                    >
                      Overview
                    </button>
                    <button 
                      onClick={() => setCourseTab('roadmap')} 
                      className={`tab-btn ${courseTab === 'roadmap' ? 'active' : ''}`}
                    >
                      Roadmap
                    </button>
                    <button 
                      onClick={() => setCourseTab('lectures')} 
                      className={`tab-btn ${courseTab === 'lectures' ? 'active' : ''}`}
                    >
                      Lectures & Reports
                    </button>
                    <button 
                      onClick={() => setCourseTab('followups')} 
                      className={`tab-btn ${courseTab === 'followups' ? 'active' : ''}`}
                    >
                      Follow Ups <span style={{ marginLeft: '4px', fontSize: '11px', padding: '2px 6px', backgroundColor: openCourseFollowUps > 0 ? 'var(--warning-bg)' : 'var(--section-bg)', color: openCourseFollowUps > 0 ? 'var(--warning)' : 'var(--secondary-text)', fontWeight: 'bold' }}>{openCourseFollowUps}</span>
                    </button>
                    <button 
                      onClick={() => setCourseTab('insights')} 
                      className={`tab-btn ${courseTab === 'insights' ? 'active' : ''}`}
                    >
                      Semester Insights
                    </button>
                  </div>

                  {/* TAB 1: OVERVIEW */}
                  {courseTab === 'overview' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                      <div className="grid-3">
                        {/* Course Health Score */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px' }}>
                          <div className="health-gauge" style={{ borderTopColor: courseCoverage > 80 ? 'var(--success)' : 'var(--warning)' }}>
                            {courseCoverage > 0 ? Math.min(courseCoverage + 4, 98) : 0}%
                          </div>
                          <div>
                            <span className="caption">COURSE HEALTH SCORE</span>
                            <h4 style={{ fontSize: '15px', color: 'var(--dark-text)', marginTop: '4px' }}>Excellent Progress</h4>
                            <p style={{ fontSize: '12px' }}>Auto calculated based on coverage, student engagement scores, and completion rate of follow up tasks.</p>
                          </div>
                        </div>

                        {/* Objectives Coverage */}
                        <div className="card">
                          <span className="caption">SYLLABUS OBJECTIVES COVERAGE</span>
                          <div className="card-value" style={{ marginTop: '8px', marginBottom: '8px' }}>{courseCoverage}%</div>
                          <div className="progress-bar-bg" style={{ height: '6px' }}>
                            <div className="progress-bar-fill success" style={{ width: `${courseCoverage}%` }}></div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginTop: '6px' }}>
                            <span>{courseCovered} Covered</span>
                            <span>{courseObjectives.filter(o => o.status === 'Partially Covered').length} Partial</span>
                          </div>
                        </div>

                        {/* Open Followups */}
                        <div className="card">
                          <span className="caption">OUTSTANDING LECTURE COMMITMENTS</span>
                          <div className="card-value" style={{ marginTop: '8px', color: openCourseFollowUps > 0 ? 'var(--warning)' : 'var(--success)' }}>{openCourseFollowUps}</div>
                          <p style={{ fontSize: '12px', marginTop: '4px' }}>Administrative promises and follow-up deliverables identified by AI in student voice recording tracks.</p>
                        </div>
                      </div>

                      {/* Objectives List */}
                      <div className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                          <h3>Syllabus Objectives Tracking</h3>
                          <button 
                            onClick={() => {
                              const text = prompt('Enter a new course objective from your syllabus:');
                              if (text) {
                                const newObj: CourseObjective = {
                                  id: 'obj-' + Date.now(),
                                  courseId: selectedCourseId,
                                  objective: text,
                                  status: 'Not Covered'
                                };
                                const updated = { ...db, objectives: [...db.objectives, newObj] };
                                saveDB(updated);
                                setDb(updated);
                              }
                            }} 
                            className="btn btn-secondary btn-sm"
                          >
                            <Plus size={14} /> Add Objective
                          </button>
                        </div>

                        <div className="table-container">
                          <table className="data-table">
                            <thead>
                              <tr>
                                <th>Objective Details</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {courseObjectives.map((obj) => (
                                <tr key={obj.id}>
                                  <td style={{ fontWeight: '500', color: 'var(--dark-text)' }}>{obj.objective}</td>
                                  <td>
                                    <span className={`badge ${obj.status === 'Covered' ? 'badge-success' : obj.status === 'Partially Covered' ? 'badge-warning' : 'badge-neutral'}`}>
                                      {obj.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Course Materials upload status */}
                      <div className="card">
                        <h3>Uploaded Syllabus & Materials</h3>
                        <p style={{ marginBottom: '16px' }}>Syllabus and reference materials parsed by AI to build course objectives mapping context.</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                          {db.materials.filter(m => m.courseId === selectedCourseId).map(m => (
                            <div key={m.id} style={{ border: '1px solid var(--border)', padding: '12px', display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'var(--section-bg)' }}>
                              <FileText size={20} style={{ color: 'var(--primary-blue)' }} />
                              <div>
                                <div style={{ fontWeight: '600', color: 'var(--dark-text)' }}>{m.fileName}</div>
                                <div style={{ fontSize: '11px' }}>Processed & Vector Indexed</div>
                              </div>
                            </div>
                          ))}
                          <button 
                            onClick={() => {
                              const fileName = prompt('Enter a mock file name to upload:');
                              if (fileName) {
                                const newMat: CourseMaterial = {
                                  id: 'mat-' + Date.now(),
                                  courseId: selectedCourseId,
                                  fileName: fileName,
                                  fileType: 'application/pdf',
                                  storagePath: `materials/${fileName}`
                                };
                                const updated = { ...db, materials: [...db.materials, newMat] };
                                saveDB(updated);
                                setDb(updated);
                              }
                            }}
                            className="btn btn-secondary" 
                            style={{ height: '46px', borderStyle: 'dashed' }}
                          >
                            <Plus size={16} /> Upload Context Material
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: ROADMAP */}
                  {courseTab === 'roadmap' && (
                    <div className="card">
                      <h3 style={{ marginBottom: '8px' }}>Semester Roadmap Sequence</h3>
                      <p style={{ marginBottom: '32px' }}>Interactive syllabus chronological timeline. Completed milestone nodes link to generated AI teaching reports.</p>

                      {courseLectures.length > 0 ? (
                        <div className="roadmap-timeline">
                          {courseLectures.map((lec, idx) => {
                            const hasOpenFollowUp = db.followUps.some(f => f.lectureId === lec.id && f.status === 'Open');
                            const status = hasOpenFollowUp ? 'needs-followup' : 'completed';
                            
                            return (
                              <div key={lec.id} className={`roadmap-node ${status}`}>
                                <div className="roadmap-dot" title={status === 'completed' ? 'Lecture Analysis Complete' : 'Follow-up commitment outstanding'}>
                                  {status === 'completed' ? <Check size={10} style={{ color: '#fff' }} /> : <AlertTriangle size={10} style={{ color: '#fff' }} />}
                                </div>
                                <div className="roadmap-node-content" onClick={() => setSelectedLectureId(lec.id)}>
                                  <div>
                                    <div style={{ fontSize: '11px', color: 'var(--secondary-text)', textTransform: 'uppercase', fontWeight: '700' }}>
                                      Milestone {idx + 1}
                                    </div>
                                    <h4 style={{ color: 'var(--dark-text)', fontSize: '15px', margin: '4px 0' }}>{lec.lectureTitle}</h4>
                                    <p style={{ fontSize: '12px' }}>
                                      Delivered on {new Date(lec.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </p>
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <span className={`badge ${status === 'completed' ? 'badge-success' : 'badge-warning'}`}>
                                      {status === 'completed' ? 'Completed' : 'Needs Follow Up'}
                                    </span>
                                    <ChevronRight size={18} style={{ color: 'var(--border-focus)' }} />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                          
                          {/* Planned placeholder milestone based on syllabus objectives left */}
                          {courseObjectives.filter(o => o.status === 'Not Covered').map((obj) => (
                            <div 
                              key={obj.id} 
                              className="roadmap-node planned"
                            >
                              <div className="roadmap-dot"></div>
                              <div className="roadmap-node-content" style={{ opacity: 0.65, cursor: 'default' }}>
                                <div>
                                  <div style={{ fontSize: '11px', color: 'var(--secondary-text)', textTransform: 'uppercase', fontWeight: '700' }}>
                                    Milestone (Planned)
                                  </div>
                                  <h4 style={{ color: 'var(--dark-text)', fontSize: '14px', margin: '4px 0' }}>Target: {obj.objective.slice(0, 70)}...</h4>
                                  <p style={{ fontSize: '12px' }}>Syllabus Objective Pending Lecture Coverage</p>
                                </div>
                                <div>
                                  <span className="badge badge-neutral">Planned</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ padding: '40px', textAlign: 'center', border: '2px dashed var(--border)' }}>
                          <Video size={40} style={{ color: 'var(--secondary-text)', marginBottom: '16px' }} />
                          <h4>No processed lectures found</h4>
                          <p style={{ marginBottom: '20px' }}>Upload a recording of your first class session to generate an automated interactive timeline!</p>
                          <button 
                            onClick={() => {
                              setUploadCourseId(selectedCourseId);
                              setIsUploadLectureOpen(true);
                            }}
                            className="btn btn-primary"
                          >
                            Upload Lecture recording
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: LECTURES LIST */}
                  {courseTab === 'lectures' && (
                    <div className="card">
                      <h3>Processed Lecture Archives</h3>
                      <p style={{ marginBottom: '20px' }}>List of audio/video classroom recordings processed through the transcription and Gemini multi-agent logic pipelines.</p>

                      {courseLectures.length > 0 ? (
                        <div className="table-container">
                          <table className="data-table">
                            <thead>
                              <tr>
                                <th>Lecture Title</th>
                                <th>Date Uploaded</th>
                                <th>Student Qs</th>
                                <th>Follow Ups</th>
                                <th>Analysis Status</th>
                                <th>Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {courseLectures.map((lec) => {
                                const report = db.reports.find(r => r.lectureId === lec.id);
                                const flps = db.followUps.filter(f => f.lectureId === lec.id);
                                const openFlps = flps.filter(f => f.status === 'Open').length;
                                
                                return (
                                  <tr key={lec.id}>
                                    <td style={{ fontWeight: '600', color: 'var(--dark-text)' }}>
                                      {lec.lectureTitle}
                                      {!lec.videoPath && (
                                        <span className="badge badge-neutral" style={{ marginLeft: '8px', fontSize: '9px', textTransform: 'uppercase', backgroundColor: '#E5E7EB', color: '#374151' }}>
                                          Transcript Only
                                        </span>
                                      )}
                                    </td>
                                    <td>{new Date(lec.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                                    <td>
                                      <span className="badge badge-neutral">
                                        {report?.studentEngagement.questionsCount || 0} Questions
                                      </span>
                                    </td>
                                    <td>
                                      {flps.length > 0 ? (
                                        <span className={`badge ${openFlps > 0 ? 'badge-warning' : 'badge-success'}`}>
                                          {openFlps} / {flps.length} Open
                                        </span>
                                      ) : (
                                        <span className="badge badge-neutral">0 Promises</span>
                                      )}
                                    </td>
                                    <td>
                                      <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}>
                                        <Check size={12} /> Report Active
                                      </span>
                                    </td>
                                    <td>
                                      <button 
                                        onClick={() => setSelectedLectureId(lec.id)} 
                                        className="btn btn-primary btn-sm"
                                      >
                                        View Report
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div style={{ padding: '24px', textAlign: 'center', color: 'var(--secondary-text)' }}>
                          No processed lectures in database for this course.
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 4: FOLLOW UPS CHECKLIST */}
                  {courseTab === 'followups' && (
                    <div className="card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <div>
                          <h3>Commitment Task Management</h3>
                          <p>Verbal promises extracted automatically from lecture recordings. Check off completed items.</p>
                        </div>
                        <button 
                          onClick={() => {
                            const desc = prompt('Enter a verbal commitment follow-up task:');
                            if (desc) {
                              const newFup: FollowUp = {
                                id: 'fup-' + Date.now(),
                                courseId: selectedCourseId,
                                lectureId: 'manual',
                                lectureTitle: 'Manual Follow Up',
                                description: desc,
                                dateIdentified: new Date().toISOString().split('T')[0],
                                status: 'Open'
                              };
                              const updated = { ...db, followUps: [...db.followUps, newFup] };
                              saveDB(updated);
                              setDb(updated);
                            }
                          }}
                          className="btn btn-secondary btn-sm"
                        >
                          <Plus size={14} /> Add Follow-up
                        </button>
                      </div>

                      {courseFollowUps.length > 0 ? (
                        <div className="table-container">
                          <table className="data-table">
                            <thead>
                              <tr>
                                <th style={{ width: '40px' }}>Mark</th>
                                <th>Commitment details</th>
                                <th>Source Lecture</th>
                                <th>Identified</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {courseFollowUps.map((fup) => (
                                <tr key={fup.id}>
                                  <td>
                                    <button 
                                      onClick={() => toggleFollowUp(fup.id)}
                                      style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--primary-blue)' }}
                                    >
                                      {fup.status === 'Completed' ? <CheckSquare size={18} /> : <Square size={18} style={{ color: 'var(--border-focus)' }} />}
                                    </button>
                                  </td>
                                  <td style={{ fontWeight: '500', textDecoration: fup.status === 'Completed' ? 'line-through' : 'none', color: fup.status === 'Completed' ? 'var(--secondary-text)' : 'var(--dark-text)' }}>
                                    {fup.description}
                                  </td>
                                  <td style={{ fontStyle: 'italic', fontSize: '12px' }}>{fup.lectureTitle}</td>
                                  <td>{new Date(fup.dateIdentified).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                                  <td>
                                    <span className={`badge ${fup.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                                      {fup.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div style={{ padding: '24px', textAlign: 'center', color: 'var(--secondary-text)' }}>
                          No verbal commitments have been detected by AI for this course. Excellent work staying clear of dynamic promises!
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 5: AGGREGATED INSIGHTS */}
                  {courseTab === 'insights' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                      <div className="grid-2">
                        {/* Confusing concepts */}
                        <div className="card">
                          <h3>Most Confusing Concepts</h3>
                          <p style={{ marginBottom: '16px' }}>Identified from student inquiries, pauses, and repetition of explanations in audio transcript channels.</p>
                          
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div className="gap-card" style={{ borderLeftColor: 'var(--error)' }}>
                              <strong>Fine-tuning vs. Prompt Engineering vs. RAG</strong>
                              <p style={{ fontSize: '12px', marginTop: '4px' }}>Students repeatedly conflate "training the model" with "prompting the model." The decision spectrum from system prompts → few-shot → RAG → fine-tune → train from scratch has not yet been fully internalized.</p>
                            </div>
                            <div className="gap-card">
                              <strong>Build vs. Buy Decision Framework for AI Projects</strong>
                              <p style={{ fontSize: '12px', marginTop: '4px' }}>Multiple project teams are unclear when to use an off-the-shelf API versus hosting an open-source model. The trade-off between cost, data privacy, latency, and vendor lock-in needs a concrete decision tool.</p>
                            </div>
                          </div>
                        </div>

                        {/* Frequently Asked Questions */}
                        <div className="card">
                          <h3>Frequently Asked Questions</h3>
                          <p style={{ marginBottom: '16px' }}>Aggregated inquiries parsed from speech-to-text student audio tracks.</p>

                          <ul className="bullet-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: 'var(--dark-text)' }}>
                              <strong>"Is pasting a document into ChatGPT the same as fine-tuning the model?"</strong> (Asked in 3 sessions)
                            </li>
                            <li style={{ color: 'var(--dark-text)' }}>
                              <strong>"When an agent takes a wrong action, who is legally liable — developer, org, or model provider?"</strong> (Asked in 2 sessions)
                            </li>
                            <li style={{ color: 'var(--dark-text)' }}>
                              <strong>"If the model layer is commoditizing, where does a startup actually build durable value?"</strong> (Asked in 2 sessions)
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="grid-2">
                        {/* Engaging Topics */}
                        <div className="card">
                          <h3>Most Engaging Topics</h3>
                          <p style={{ marginBottom: '16px' }}>Topics exhibiting active class debate, rapid voice interaction, and sustained participation.</p>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border)' }}>
                              <span style={{ fontWeight: '500', color: 'var(--dark-text)' }}>ChatGPT bias demo — "same person four times"</span>
                              <span className="badge badge-success">High Engagement</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border)' }}>
                              <span style={{ fontWeight: '500', color: 'var(--dark-text)' }}>Three-tier labor market framework (auto / multiplied / oversight)</span>
                              <span className="badge badge-success">High Engagement</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border)' }}>
                              <span style={{ fontWeight: '500', color: 'var(--dark-text)' }}>Agent liability and governance debate</span>
                              <span className="badge badge-neutral">Medium Engagement</span>
                            </div>
                          </div>
                        </div>

                        {/* Reinforcement advice */}
                        <div className="card" style={{ borderLeft: '4px solid var(--primary-blue)' }}>
                          <h3>Teaching Improvement Trends</h3>
                          <p style={{ marginBottom: '16px' }}>AI-detected teaching delivery trends aggregated across the current semester.</p>

                          <ul className="bullet-list">
                            <li>The news-roundup opener has generated the highest engagement of any session format — maintain this across remaining sessions.</li>
                            <li>Content scores improved 12% from Session 1 to Session 4 as technical depth increased and the cohort's baseline knowledge caught up.</li>
                            <li>Recommendation: Shift from lecture-heavy delivery toward more hands-on API labs and structured debates; the cohort's participation appetite is high.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            );
          })()
        ) : activeTab === 'dashboard' ? (
          
          /* 3. STANDARD DASHBOARD VIEW */
          <>
            <div className="dashboard-header">
              <div className="dashboard-title-area">
                <h2>Welcome, {db.user.name}</h2>
                <p>Teaching Intelligence Platform • Semester Overview</p>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={() => setTourStep(1)} 
                  className="btn btn-secondary"
                  style={{ color: 'var(--primary-blue)', borderColor: 'rgba(37, 99, 235, 0.3)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <Sparkles size={16} /> Take a Tour
                </button>
                <button onClick={() => setIsCreateCourseOpen(true)} className="btn btn-secondary">
                  <Plus size={16} /> Add Course
                </button>
                <button onClick={() => setIsUploadLectureOpen(true)} className="btn btn-primary">
                  <Upload size={16} /> Process Lecture recording
                </button>
              </div>
            </div>

            <div className="dashboard-body">
              {/* Top Metrics Row */}
              <div className="grid-4">
                <div className="card">
                  <span className="caption">TOTAL COURSES</span>
                  <div className="card-value">{totalCourses}</div>
                  <div className="caption" style={{ marginTop: '8px', color: 'var(--success)' }}>Active for Summer 2026</div>
                </div>

                <div className="card">
                  <span className="caption">LECTURES PROCESSED</span>
                  <div className="card-value">{totalLecturesProcessed}</div>
                  <div className="caption" style={{ marginTop: '8px', color: 'var(--success)' }}>With full AI analysis</div>
                </div>

                <div className="card">
                  <span className="caption">OPEN FOLLOW UPS</span>
                  <div className="card-value" style={{ color: openFollowUpsCount > 0 ? 'var(--warning)' : 'var(--success)' }}>{openFollowUpsCount}</div>
                  <div className="caption" style={{ marginTop: '8px' }}>Outstanding commitments</div>
                </div>

                <div className="card">
                  <span className="caption">Syllabus COVERAGE</span>
                  <div className="card-value">{coveragePercentage}%</div>
                  <div className="caption" style={{ marginTop: '8px' }}>Objectives satisfied</div>
                </div>
              </div>

              {/* Grid 2-column: Courses & Recent Activities */}
              <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '32px' }}>
                
                {/* Courses Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3>Summer 2026 Courses</h3>
                    <button onClick={() => setActiveTab('courses')} className="btn btn-secondary btn-sm">
                      Manage Courses
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {db.courses.map(c => {
                      const courseObjectives = db.objectives.filter(o => o.courseId === c.id);
                      const courseLectures = db.lectures.filter(l => l.courseId === c.id);
                      const courseFollowUps = db.followUps.filter(f => f.courseId === c.id);
                      const openCourseFollowUps = courseFollowUps.filter(f => f.status === 'Open').length;

                      const courseCovered = courseObjectives.filter(o => o.status === 'Covered').length;
                      const coursePartially = courseObjectives.filter(o => o.status === 'Partially Covered').length;
                      const courseTotalObjs = courseObjectives.length;
                      const courseCoverage = courseTotalObjs > 0 
                        ? Math.round(((courseCovered + (coursePartially * 0.5)) / courseTotalObjs) * 100) 
                        : 0;

                      return (
                        <div 
                          key={c.id} 
                          className="card" 
                          onClick={() => {
                            setSelectedCourseId(c.id);
                            setCourseTab('overview');
                          }}
                          style={{ cursor: 'pointer', transition: 'all 0.15s ease' }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <div>
                              <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--dark-text)' }}>{c.courseName}</h4>
                              <p style={{ fontSize: '12px' }}>{c.semester}</p>
                            </div>
                            <ChevronRight size={18} style={{ color: 'var(--secondary-text)' }} />
                          </div>

                          <div className="progress-bar-container">
                            <div className="progress-bar-label-row">
                              <span>Objectives Coverage</span>
                              <span>{courseCoverage}%</span>
                            </div>
                            <div className="progress-bar-bg">
                              <div className="progress-bar-fill success" style={{ width: `${courseCoverage}%` }}></div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '20px', fontSize: '12px', marginTop: '4px' }}>
                            <span><strong>{courseLectures.length}</strong> Lectures</span>
                            <span><strong>{openCourseFollowUps}</strong> Open Follow-ups</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent Activity Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3>Recent Lecture activities</h3>
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Lecture</th>
                          <th>Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {getRecentActivity().map(activity => (
                          <tr 
                            key={activity.id} 
                            onClick={() => setSelectedLectureId(activity.id)} 
                            style={{ cursor: 'pointer' }}
                          >
                            <td>
                              <div style={{ fontWeight: '600', color: 'var(--dark-text)' }}>{activity.lectureTitle.split(':')[0]}</div>
                              <div style={{ fontSize: '11px', color: 'var(--secondary-text)' }}>{activity.courseName.split(':')[0]}</div>
                            </td>
                            <td style={{ whiteSpace: 'nowrap' }}>{activity.date}</td>
                            <td>
                              <span className={`badge ${activity.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                                {activity.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          </>
        ) : activeTab === 'courses' ? (
          
          /* 4. COURSES DIRECTORY VIEW */
          <>
            <div className="dashboard-header">
              <div className="dashboard-title-area">
                <h2>Courses Catalogue</h2>
                <p>Review and create your active academic syllabi</p>
              </div>
              <button onClick={() => setIsCreateCourseOpen(true)} className="btn btn-primary">
                <Plus size={16} /> Create New Course
              </button>
            </div>

            <div className="dashboard-body">
              <div className="grid-2">
                {db.courses.map(c => {
                  const courseObjectives = db.objectives.filter(o => o.courseId === c.id);
                  const courseLectures = db.lectures.filter(l => l.courseId === c.id);
                  const courseFollowUps = db.followUps.filter(f => f.courseId === c.id);
                  const openCourseFollowUps = courseFollowUps.filter(f => f.status === 'Open').length;

                  const courseCovered = courseObjectives.filter(o => o.status === 'Covered').length;
                  const coursePartially = courseObjectives.filter(o => o.status === 'Partially Covered').length;
                  const courseTotalObjs = courseObjectives.length;
                  const courseCoverage = courseTotalObjs > 0 
                    ? Math.round(((courseCovered + (coursePartially * 0.5)) / courseTotalObjs) * 100) 
                    : 0;

                  return (
                    <div 
                      key={c.id} 
                      className="card"
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setSelectedCourseId(c.id);
                        setCourseTab('overview');
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span className="badge badge-neutral">{c.semester}</span>
                        <ChevronRight size={18} style={{ color: 'var(--border-focus)' }} />
                      </div>
                      <h3 style={{ marginBottom: '16px', color: 'var(--dark-text)' }}>{c.courseName}</h3>

                      <div className="progress-bar-container" style={{ marginBottom: '20px' }}>
                        <div className="progress-bar-label-row">
                          <span>Syllabus Objectives Met</span>
                          <span>{courseCoverage}%</span>
                        </div>
                        <div className="progress-bar-bg" style={{ height: '6px' }}>
                          <div className="progress-bar-fill success" style={{ width: `${courseCoverage}%` }}></div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '24px', borderTop: '1px solid var(--border)', paddingTop: '16px', fontSize: '13px' }}>
                        <div>
                          <strong style={{ color: 'var(--dark-text)' }}>{courseLectures.length}</strong> Lectures
                        </div>
                        <div>
                          <strong style={{ color: 'var(--dark-text)' }}>{courseObjectives.length}</strong> Objectives
                        </div>
                        <div>
                          <strong style={{ color: openCourseFollowUps > 0 ? 'var(--warning)' : 'var(--success)' }}>{openCourseFollowUps}</strong> Follow Ups
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : activeTab === 'reports' ? (
          
          /* 5. REPORTS ARCHIVE VIEW */
          <>
            <div className="dashboard-header">
              <div className="dashboard-title-area">
                <h2>Teaching Intelligence Reports</h2>
                <p>Comprehensive list of generated AI feedback and lecture logs</p>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="card">
                <h3>All Generated Reports</h3>
                <p style={{ marginBottom: '20px' }}>Select any past session to review speaking stats, learning gaps, student feedback, and objectives coverage evidence.</p>

                {db.lectures.length > 0 ? (
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Course Name</th>
                          <th>Lecture Session</th>
                          <th>Date Processed</th>
                          <th>Student Questions</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {db.lectures.map(l => {
                          const course = db.courses.find(c => c.id === l.courseId);
                          const report = db.reports.find(r => r.lectureId === l.id);
                          return (
                            <tr key={l.id}>
                              <td style={{ fontWeight: '500' }}>{course?.courseName}</td>
                              <td style={{ fontWeight: '600', color: 'var(--dark-text)' }}>
                                {l.lectureTitle}
                                {!l.videoPath && (
                                  <span className="badge badge-neutral" style={{ marginLeft: '8px', fontSize: '9px', textTransform: 'uppercase', backgroundColor: '#E5E7EB', color: '#374151' }}>
                                    Transcript Only
                                  </span>
                                )}
                              </td>
                              <td>{new Date(l.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                              <td>
                                <span className="badge badge-neutral">{report?.studentEngagement.questionsCount || 0} Questions</span>
                              </td>
                              <td>
                                <button 
                                  onClick={() => setSelectedLectureId(l.id)} 
                                  className="btn btn-primary btn-sm"
                                >
                                  Open Report
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div style={{ padding: '40px', textAlign: 'center', color: 'var(--secondary-text)' }}>
                    No lecture reports generated yet. Add your first recording to begin!
                  </div>
                )}
              </div>
            </div>
          </>
        ) : activeTab === 'roadmaps' ? (
          
          /* 6. MULTI-COURSE ROADMAPS VIEW */
          <>
            <div className="dashboard-header">
              <div className="dashboard-title-area">
                <h2>Academic Roadmaps</h2>
                <p>Visual semester objectives coverage timelines across all catalog courses</p>
              </div>
            </div>

            <div className="dashboard-body" style={{ gap: '40px' }}>
              {db.courses.map(course => {
                const objectives = db.objectives.filter(o => o.courseId === course.id);
                const lectures = db.lectures.filter(l => l.courseId === course.id);
                
                const covered = objectives.filter(o => o.status === 'Covered').length;
                const partial = objectives.filter(o => o.status === 'Partially Covered').length;
                const coverage = objectives.length > 0 ? Math.round(((covered + partial * 0.5) / objectives.length) * 100) : 0;

                return (
                  <div key={course.id} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                      <div>
                        <h3 style={{ color: 'var(--dark-text)' }}>{course.courseName}</h3>
                        <p style={{ fontSize: '12px' }}>{course.semester} Timeline</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '11px', color: 'var(--secondary-text)' }}>TOTAL METRIC</div>
                          <div style={{ fontWeight: '700', color: 'var(--primary-blue)' }}>{coverage}% Alignment</div>
                        </div>
                        <button 
                          onClick={() => {
                            setSelectedCourseId(course.id);
                            setCourseTab('roadmap');
                          }}
                          className="btn btn-secondary btn-sm"
                        >
                          Focus Timeline
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '12px 0' }}>
                      {lectures.map((l, index) => (
                        <div 
                          key={l.id} 
                          onClick={() => setSelectedLectureId(l.id)}
                          style={{
                            minWidth: '220px',
                            border: '1px solid var(--border)',
                            padding: '16px',
                            backgroundColor: 'var(--section-bg)',
                            cursor: 'pointer',
                            transition: 'border-color 0.15s ease'
                          }}
                          className="roadmap-node-card"
                        >
                          <div style={{ fontSize: '10px', color: 'var(--primary-blue)', fontWeight: '700' }}>LECTURE {index + 1}</div>
                          <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--dark-text)', margin: '6px 0', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }} title={l.lectureTitle}>
                            {l.lectureTitle.split(':')[1] || l.lectureTitle}
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--secondary-text)' }}>
                            {new Date(l.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </div>
                          <span className="badge badge-success" style={{ marginTop: '8px', fontSize: '9px' }}>COMPLETED</span>
                        </div>
                      ))}
                      
                      {objectives.filter(o => o.status === 'Not Covered').map((obj) => (
                        <div 
                          key={obj.id} 
                          style={{
                            minWidth: '220px',
                            border: '1px dashed var(--border)',
                            padding: '16px',
                            opacity: 0.6
                          }}
                        >
                          <div style={{ fontSize: '10px', color: 'var(--secondary-text)', fontWeight: '700' }}>PLANNED LECTURE</div>
                          <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--secondary-text)', margin: '6px 0', height: '36px', overflow: 'hidden' }}>
                            {obj.objective.slice(0, 50)}...
                          </div>
                          <span className="badge badge-neutral" style={{ fontSize: '9px' }}>PLANNED</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          
          /* 7. SETTINGS & GCP ARCHITECTURE CONTROLS */
          <>
            <div className="dashboard-header">
              <div className="dashboard-title-area">
                <h2>Platform Settings</h2>
                <p>Configure Google Cloud infrastructure, vector models, and general data options</p>
              </div>
            </div>

            <div className="dashboard-body">
              {/* Google Cloud Platform Integration config */}
              <div className="card">
                <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Cpu size={20} style={{ color: 'var(--primary-blue)' }} /> Google Cloud Architecture Config (Mock Integrated)
                </h3>
                <p style={{ marginBottom: '24px' }}>Professor360 utilizes Vertex AI and Google Speech to Text to generate lecture transcribing and vector alignments in Cloud Run containers.</p>

                <div className="grid-2">
                  <div className="input-group">
                    <label className="input-label">Large Language Model Engine</label>
                    <select 
                      className="input-field"
                      value={llmModel}
                      onChange={(e) => setLlmModel(e.target.value)}
                    >
                      <option value="gemini-2.5-pro">Gemini 2.5 Pro (Optimal for educational reasoning)</option>
                      <option value="gemini-2.5-flash">Gemini 2.5 Flash (Optimized latency)</option>
                      <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                    </select>
                  </div>

                  <div className="input-group">
                    <label className="input-label">Speech-To-Text Language Model</label>
                    <select 
                      className="input-field"
                      value={sttLanguage}
                      onChange={(e) => setSttLanguage(e.target.value)}
                    >
                      <option value="en-US">English (United States)</option>
                      <option value="es-ES">Spanish (Spain)</option>
                      <option value="fr-FR">French (France)</option>
                      <option value="zh-CN">Chinese (Simplified)</option>
                    </select>
                  </div>

                  <div className="input-group">
                    <label className="input-label">Vertex AI Vector Search Index</label>
                    <input 
                      type="text" 
                      className="input-field"
                      disabled
                      value={vectorSearchIndexStatus}
                    />
                  </div>

                  <div className="input-group">
                    <label className="input-label">Google Cloud Storage bucket</label>
                    <input 
                      type="text" 
                      className="input-field"
                      value={gcsBucketName}
                      onChange={(e) => setGcsBucketName(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Faculty profile settings */}
              <div className="card">
                <h3>Professor Profile Settings</h3>
                <p style={{ marginBottom: '20px' }}>Manage personal details and notifications thresholds.</p>
                
                <div className="grid-2">
                  <div className="input-group">
                    <label className="input-label">Faculty Name</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      value={db.user.name}
                      onChange={(e) => {
                        const updated = { ...db, user: { ...db.user!, name: e.target.value } };
                        saveDB(updated);
                        setDb(updated);
                      }}
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Faculty Email Address</label>
                    <input 
                      type="email" 
                      className="input-field" 
                      value={db.user.email}
                      onChange={(e) => {
                        const updated = { ...db, user: { ...db.user!, email: e.target.value } };
                        saveDB(updated);
                        setDb(updated);
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Hard Database resets */}
              <div className="card" style={{ borderColor: 'var(--error)' }}>
                <h3 style={{ color: 'var(--error)' }}>Destructive Actions</h3>
                <p style={{ marginBottom: '20px' }}>Clear the current database instance. This deletes all custom courses, processed lectures, and follow-ups, restoring the dashboard seed layout.</p>
                <button 
                  onClick={handleResetDB} 
                  className="btn btn-danger"
                  style={{ width: 'fit-content' }}
                >
                  <Database size={16} /> Reset local Storage Database
                </button>
              </div>
            </div>
          </>
        )}

      </main>

      {/* ================= MODAL DIALOGS ================= */}

      {/* 1. MODAL: CREATE COURSE */}
      {isCreateCourseOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '560px' }}>
            <div className="modal-header">
              <span className="modal-title">Create New Faculty Course</span>
              <button onClick={() => setIsCreateCourseOpen(false)} className="modal-close">
                ×
              </button>
            </div>

            <form onSubmit={handleCreateCourse}>
              <div className="modal-body">
                <div className="input-group">
                  <label className="input-label">Course Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CS 301: Advanced Software Engineering"
                    className="input-field"
                    value={newCourseName}
                    onChange={(e) => setNewCourseName(e.target.value)}
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Academic Semester</label>
                  <select
                    className="input-field"
                    value={newCourseSemester}
                    onChange={(e) => setNewCourseSemester(e.target.value)}
                  >
                    <option value="Spring 2026">Spring 2026</option>
                    <option value="Fall 2026">Fall 2026</option>
                    <option value="Summer 2026">Summer 2026</option>
                  </select>
                </div>

                <div className="input-group">
                  <label className="input-label">Paste Syllabus Objectives (Optional - Agent Mapper Context)</label>
                  <textarea
                    placeholder="Paste textbook lines or syllabus objectives. E.g.&#10;1. Design scalable microservices.&#10;2. Apply secure authorization patterns."
                    className="input-field"
                    style={{ height: '120px', resize: 'none', fontFamily: 'var(--font-sans)', fontSize: '13px' }}
                    value={newCourseSyllabus}
                    onChange={(e) => setNewCourseSyllabus(e.target.value)}
                  />
                  <span className="caption" style={{ marginTop: '2px' }}>
                    Agent 1 (Course Mapper) will automatically compile this into distinct progress objectives.
                  </span>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setIsCreateCourseOpen(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. MODAL: UPLOAD LECTURE RECORDING WIZARD */}
      {isUploadLectureOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '640px', maxWidth: '95%' }}>
            <div className="modal-header">
              <span className="modal-title">AI Processing Pipeline Wizard</span>
              <button 
                onClick={() => {
                  if (isPipelineRunning) {
                    if (window.confirm('The AI pipeline is running. Canceling will interrupt transcribing processes. Are you sure?')) {
                      setIsPipelineRunning(false);
                      setIsUploadLectureOpen(false);
                      setUploadStep(1);
                    }
                  } else {
                    setIsUploadLectureOpen(false);
                    setUploadStep(1);
                  }
                }} 
                className="modal-close"
              >
                ×
              </button>
            </div>

            <div className="modal-body" style={{ minHeight: '380px' }}>
              
              {/* Steps indicator bar */}
              <div className="steps-container">
                <div className={`step-indicator ${uploadStep === 1 ? 'active' : uploadStep > 1 ? 'completed' : ''}`}>
                  <span className="step-num">Step 1</span>
                  <span className="step-name">Course selection</span>
                </div>
                <div className={`step-indicator ${uploadStep === 2 ? 'active' : uploadStep > 2 ? 'completed' : ''}`}>
                  <span className="step-num">Step 2</span>
                  <span className="step-name">Video file</span>
                </div>
                <div className={`step-indicator ${uploadStep === 3 ? 'active' : uploadStep > 3 ? 'completed' : ''}`}>
                  <span className="step-num">Step 3</span>
                  <span className="step-name">Syllabus context</span>
                </div>
                <div className={`step-indicator ${uploadStep === 4 ? 'active' : ''}`}>
                  <span className="step-num">Step 4</span>
                  <span className="step-name">Processing</span>
                </div>
              </div>

              {/* STEP 1: SELECT COURSE */}
              {uploadStep === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <h3>Identify the Course & Lecture Title</h3>
                  <p>Select which syllabus this lecture aligns to, and name the session.</p>

                  <div className="input-group">
                    <label className="input-label">Select Course</label>
                    <select
                      className="input-field"
                      value={uploadCourseId}
                      onChange={(e) => setUploadCourseId(e.target.value)}
                    >
                      <option value="">-- Choose Course --</option>
                      {db.courses.map(c => (
                        <option key={c.id} value={c.id}>{c.courseName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group">
                    <label className="input-label">Lecture Session Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lec 4: Microservices & Event Architecture"
                      className="input-field"
                      value={lectureTitle}
                      onChange={(e) => setLectureTitle(e.target.value)}
                    />
                  </div>

                  <button
                    onClick={() => {
                      if (uploadCourseId && lectureTitle.trim()) {
                        setUploadStep(2);
                      } else {
                        alert('Please select a course and provide a lecture title.');
                      }
                    }}
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-end', marginTop: '16px' }}
                  >
                    Select Lecture Video <ArrowRight size={14} />
                  </button>
                </div>
              )}

              {/* STEP 2: UPLOAD RECORDING FILE OR TRANSCRIPT */}
              {uploadStep === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <h3>Source Lecture Content</h3>
                  <p>Provide the classroom media recording or direct text transcription.</p>

                  {/* Mode switcher tabs */}
                  <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: '10px' }}>
                    <button
                      type="button"
                      onClick={() => setUploadType('video')}
                      className="btn"
                      style={{ 
                        padding: '10px 16px', 
                        fontSize: '13px', 
                        borderBottom: uploadType === 'video' ? '2px solid var(--primary-blue)' : 'none',
                        color: uploadType === 'video' ? 'var(--primary-blue)' : 'var(--secondary-text)',
                        fontWeight: '600',
                        background: 'none',
                        cursor: 'pointer',
                        borderRadius: 0
                      }}
                    >
                      <Video size={14} style={{ marginRight: '6px' }} /> Classroom Recording File
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadType('transcript')}
                      className="btn"
                      style={{ 
                        padding: '10px 16px', 
                        fontSize: '13px', 
                        borderBottom: uploadType === 'transcript' ? '2px solid var(--primary-blue)' : 'none',
                        color: uploadType === 'transcript' ? 'var(--primary-blue)' : 'var(--secondary-text)',
                        fontWeight: '600',
                        background: 'none',
                        cursor: 'pointer',
                        borderRadius: 0
                      }}
                    >
                      <FileText size={14} style={{ marginRight: '6px' }} /> Raw Lecture Transcript
                    </button>
                  </div>

                  {uploadType === 'video' ? (
                    selectedVideoName ? (
                      <div style={{ border: '1px solid var(--border)', padding: '24px', textAlign: 'center', backgroundColor: 'var(--section-bg)' }}>
                        <Video size={40} style={{ color: 'var(--primary-blue)', marginBottom: '8px' }} />
                        <div style={{ fontWeight: '600', color: 'var(--dark-text)' }}>{selectedVideoName}</div>
                        <div style={{ fontSize: '11px', color: 'var(--secondary-text)' }}>File ready for cloud chunk transcribing</div>
                        <button 
                          onClick={() => setSelectedVideoName('')} 
                          className="btn btn-secondary btn-sm"
                          style={{ marginTop: '16px' }}
                        >
                          Remove file
                        </button>
                      </div>
                    ) : (
                      <div 
                        className="upload-dropzone"
                        onClick={() => {
                          const name = prompt('Select Mock Video File (e.g. CS301_Lec4_Mon Dec.mp4):');
                          if (name) {
                            setSelectedVideoName(name.endsWith('.mp4') || name.endsWith('.mov') ? name : `${name}.mp4`);
                          }
                        }}
                      >
                        <Upload size={32} style={{ color: 'var(--secondary-text)' }} />
                        <div style={{ fontWeight: '600', color: 'var(--dark-text)' }}>Drag and drop classroom video here</div>
                        <p className="caption">Accepts MP4, MOV up to 2GB • Click to select mock file</p>
                      </div>
                    )
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {selectedTranscriptName ? (
                        <div style={{ border: '1px solid var(--border)', padding: '24px', textAlign: 'center', backgroundColor: 'var(--section-bg)', marginBottom: '8px' }}>
                          <FileText size={40} style={{ color: 'var(--primary-blue)', marginBottom: '8px' }} />
                          <div style={{ fontWeight: '600', color: 'var(--dark-text)' }}>{selectedTranscriptName}</div>
                          <div style={{ fontSize: '11px', color: 'var(--secondary-text)' }}>Transcript file loaded successfully</div>
                          <button 
                            onClick={() => {
                              setSelectedTranscriptName('');
                              setCustomTranscript('');
                            }} 
                            className="btn btn-secondary btn-sm"
                            style={{ marginTop: '16px' }}
                          >
                            Remove file
                          </button>
                        </div>
                      ) : (
                        <div 
                          className="upload-dropzone"
                          onClick={() => {
                            const name = prompt('Select Mock Transcript File (e.g. CS301_Lec4_Transcript.txt):');
                            if (name) {
                              const fileName = name.endsWith('.txt') || name.endsWith('.vtt') ? name : `${name}.txt`;
                              setSelectedTranscriptName(fileName);
                              setCustomTranscript(TRANSCRIPT_TEMPLATES[0].transcript);
                              setTranscriptType('custom');
                            }
                          }}
                        >
                          <Upload size={32} style={{ color: 'var(--secondary-text)' }} />
                          <div style={{ fontWeight: '600', color: 'var(--dark-text)' }}>Drag and drop transcript file (.txt, .vtt) here</div>
                          <p className="caption">Click to select mock transcript file</p>
                        </div>
                      )}

                      <div className="input-group">
                        <label className="input-label" style={{ fontSize: '12px', fontWeight: '600' }}>Or Paste Raw Transcript text directly</label>
                        <textarea
                          placeholder="Paste the classroom discussion text here..."
                          className="input-field"
                          style={{ height: '110px', resize: 'none', fontSize: '13px', border: '1px solid var(--border)' }}
                          value={customTranscript}
                          onChange={(e) => {
                            setCustomTranscript(e.target.value);
                            setTranscriptType('custom');
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
                    <button onClick={() => setUploadStep(1)} className="btn btn-secondary">
                      Back
                    </button>
                    <button
                      onClick={() => {
                        if (uploadType === 'video') {
                          if (selectedVideoName) {
                            setUploadStep(3);
                          } else {
                            alert('Please select or upload a lecture recording file to proceed.');
                          }
                        } else {
                          if (selectedTranscriptName || customTranscript.trim()) {
                            setUploadStep(3);
                          } else {
                            alert('Please paste or upload a raw text transcript to proceed.');
                          }
                        }
                      }}
                      className="btn btn-primary"
                    >
                      Additional Context <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: OPTIONAL MATERIALS & TRANSCRIPT PRESETS */}
              {uploadStep === 3 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3>Context Materials & Transcript Templates</h3>
                  <p>Supplement the video with optional slides, or select which transcript template you'd like to test.</p>

                  <div className="grid-2">
                    {/* Slides upload */}
                    <div 
                      className="upload-dropzone" 
                      style={{ padding: '20px' }}
                      onClick={() => {
                        const name = prompt('Select Mock Slide Deck file (e.g. Lec4_Slides.pdf):');
                        if (name) setSelectedSlidesName(name);
                      }}
                    >
                      <FileSpreadsheet size={24} style={{ color: 'var(--secondary-text)' }} />
                      <div style={{ fontWeight: '500', fontSize: '13px', color: 'var(--dark-text)' }}>
                        {selectedSlidesName || 'Optional Slide Deck (PDF)'}
                      </div>
                    </div>

                    {/* Notes upload */}
                    <div className="upload-dropzone" style={{ padding: '20px', cursor: 'default' }}>
                      <FileText size={24} style={{ color: 'var(--secondary-text)' }} />
                      <div style={{ fontWeight: '500', fontSize: '13px', color: 'var(--secondary-text)' }}>Optional Reading list</div>
                    </div>
                  </div>

                  {/* Preset transcribing mock helper */}
                  <div className="input-group" style={{ marginTop: '12px' }}>
                    <label className="input-label">Select Audio Transcription Preset</label>
                    <select
                      className="input-field"
                      value={transcriptType}
                      onChange={(e) => setTranscriptType(e.target.value as any)}
                    >
                      <option value="preset-1">Template A: B7609 — Session 5: Building with the Claude API & RAG</option>
                      <option value="preset-2">Template B: B7609 — Session 6: AI Agent Design & Enterprise Governance</option>
                      <option value="custom">Paste Custom Raw Transcript text...</option>
                    </select>
                  </div>

                  {transcriptType === 'custom' && (
                    <div className="input-group">
                      <label className="input-label">Paste Raw Transcript Text</label>
                      <textarea
                        required
                        placeholder="Paste lecture transcript sentences here..."
                        className="input-field"
                        style={{ height: '80px', resize: 'none', fontSize: '12px' }}
                        value={customTranscript}
                        onChange={(e) => setCustomTranscript(e.target.value)}
                      />
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
                    <button onClick={() => setUploadStep(2)} className="btn btn-secondary">
                      Back
                    </button>
                    <button
                      onClick={triggerLecturePipeline}
                      className="btn btn-primary"
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--success)', borderColor: 'var(--success)' }}
                    >
                      <Sparkles size={16} /> Execute AI multi-Agent Pipeline
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: ACTIVE AI PIPELINE PROCESSOR LOG */}
              {uploadStep === 4 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3>AI Processing Pipeline Running</h3>
                    <span className="badge badge-warning" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div className="spinner"></div> Executing
                    </span>
                  </div>
                  
                  <div className="progress-bar-container">
                    <div className="progress-bar-label-row">
                      <span>Total transcribing & reasoning alignment progress</span>
                      <span>{pipelineProgress}%</span>
                    </div>
                    <div className="progress-bar-bg" style={{ height: '10px' }}>
                      <div className="progress-bar-fill success" style={{ width: `${pipelineProgress}%` }}></div>
                    </div>
                  </div>

                  {/* Agents visualization grid */}
                  <div className="pipeline-container">
                    <div className={`pipeline-agent ${activeAgent === 1 ? 'active' : ''}`} style={{ borderLeft: activeAgent === 1 ? '3px solid var(--primary-blue)' : '1px solid var(--border)', opacity: activeAgent >= 1 ? 1 : 0.4 }}>
                      <div className="agent-icon">1</div>
                      <div className="agent-info">
                        <strong style={{ color: 'var(--dark-text)' }}>Agent 1: Course Mapper</strong>
                        <p style={{ fontSize: '12px' }}>Reviewing core syllabus constraints and target benchmarks.</p>
                      </div>
                      <div className="agent-status-indicator">
                        {activeAgent > 1 ? <Check size={16} style={{ color: 'var(--success)' }} /> : activeAgent === 1 ? <div className="spinner"></div> : <span style={{ fontSize: '11px' }}>Waiting</span>}
                      </div>
                    </div>

                    <div className={`pipeline-agent ${activeAgent === 2 ? 'active' : ''}`} style={{ borderLeft: activeAgent === 2 ? '3px solid var(--primary-blue)' : '1px solid var(--border)', opacity: activeAgent >= 2 ? 1 : 0.4 }}>
                      <div className="agent-icon">2</div>
                      <div className="agent-info">
                        <strong style={{ color: 'var(--dark-text)' }}>Agent 2: Lecture Analyzer</strong>
                        <p style={{ fontSize: '12px' }}>Extracting key conversational segments and time stamps.</p>
                      </div>
                      <div className="agent-status-indicator">
                        {activeAgent > 2 ? <Check size={16} style={{ color: 'var(--success)' }} /> : activeAgent === 2 ? <div className="spinner"></div> : <span style={{ fontSize: '11px' }}>Waiting</span>}
                      </div>
                    </div>

                    <div className={`pipeline-agent ${activeAgent === 3 ? 'active' : ''}`} style={{ borderLeft: activeAgent === 3 ? '3px solid var(--primary-blue)' : '1px solid var(--border)', opacity: activeAgent >= 3 ? 1 : 0.4 }}>
                      <div className="agent-icon">3</div>
                      <div className="agent-info">
                        <strong style={{ color: 'var(--dark-text)' }}>Agent 3: Objective Alignment Agent</strong>
                        <p style={{ fontSize: '12px' }}>Matching discussed transcript concepts with target course goals.</p>
                      </div>
                      <div className="agent-status-indicator">
                        {activeAgent > 3 ? <Check size={16} style={{ color: 'var(--success)' }} /> : activeAgent === 3 ? <div className="spinner"></div> : <span style={{ fontSize: '11px' }}>Waiting</span>}
                      </div>
                    </div>

                    <div className={`pipeline-agent ${activeAgent === 4 ? 'active' : ''}`} style={{ borderLeft: activeAgent === 4 ? '3px solid var(--primary-blue)' : '1px solid var(--border)', opacity: activeAgent >= 4 ? 1 : 0.4 }}>
                      <div className="agent-icon">4</div>
                      <div className="agent-info">
                        <strong style={{ color: 'var(--dark-text)' }}>Agent 4: Learning Gap Agent</strong>
                        <p style={{ fontSize: '12px' }}>Analyzing student inquiries and flagging conceptual confusion bottlenecks.</p>
                      </div>
                      <div className="agent-status-indicator">
                        {activeAgent > 4 ? <Check size={16} style={{ color: 'var(--success)' }} /> : activeAgent === 4 ? <div className="spinner"></div> : <span style={{ fontSize: '11px' }}>Waiting</span>}
                      </div>
                    </div>

                    <div className={`pipeline-agent ${activeAgent === 5 ? 'active' : ''}`} style={{ borderLeft: activeAgent === 5 ? '3px solid var(--primary-blue)' : '1px solid var(--border)', opacity: activeAgent >= 5 ? 1 : 0.4 }}>
                      <div className="agent-icon">5</div>
                      <div className="agent-info">
                        <strong style={{ color: 'var(--dark-text)' }}>Agent 5: Commitment Tracker</strong>
                        <p style={{ fontSize: '12px' }}>Isolating classroom verbal promises and scheduled items.</p>
                      </div>
                      <div className="agent-status-indicator">
                        {activeAgent > 5 ? <Check size={16} style={{ color: 'var(--success)' }} /> : activeAgent === 5 ? <div className="spinner"></div> : <span style={{ fontSize: '11px' }}>Waiting</span>}
                      </div>
                    </div>

                    <div className={`pipeline-agent ${activeAgent === 6 ? 'active' : ''}`} style={{ borderLeft: activeAgent === 6 ? '3px solid var(--primary-blue)' : '1px solid var(--border)', opacity: activeAgent >= 6 ? 1 : 0.4 }}>
                      <div className="agent-icon">6</div>
                      <div className="agent-info">
                        <strong style={{ color: 'var(--dark-text)' }}>Agent 6: Teaching Coach</strong>
                        <p style={{ fontSize: '12px' }}>Scoring vocal pace and content structure delivery flow.</p>
                      </div>
                      <div className="agent-status-indicator">
                        {activeAgent > 6 ? <Check size={16} style={{ color: 'var(--success)' }} /> : activeAgent === 6 ? <div className="spinner"></div> : <span style={{ fontSize: '11px' }}>Waiting</span>}
                      </div>
                    </div>
                  </div>

                  {/* Terminal console log */}
                  <div style={{ backgroundColor: '#111827', color: '#10B981', padding: '16px', fontFamily: 'monospace', fontSize: '12px', height: '110px', overflowY: 'auto' }}>
                    {pipelineLog.map((log, i) => (
                      <div key={i} style={{ marginBottom: '4px' }}>{log}</div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Interactive Tour Overlays */}
      {tourStep > 0 && activeTab === 'dashboard' && !selectedCourseId && !selectedLectureId && (
        <>
          {/* Glow highlight bounds for step elements */}
          {(() => {
            let style: React.CSSProperties = {};
            if (tourStep === 1) {
              style = { top: '90px', left: '260px', width: 'calc(100vw - 280px)', height: '170px' };
            } else if (tourStep === 2) {
              style = { top: '300px', left: '260px', width: '510px', height: '450px' };
            } else if (tourStep === 3) {
              style = { top: '300px', left: '790px', width: 'calc(100vw - 820px)', height: '375px' };
            } else if (tourStep === 4) {
              style = { top: '80px', left: '10px', width: '220px', height: '350px' };
            } else if (tourStep === 5) {
              style = { top: '20px', right: '20px', width: '420px', height: '64px' };
            }

            return <div className="tour-overlay-highlight" style={style} />;
          })()}

          {/* Interactive Tooltip Card */}
          {(() => {
            let style: React.CSSProperties = {};
            let title = '';
            let body = '';
            
            if (tourStep === 1) {
              style = { top: '275px', left: '380px' };
              title = '📊 Step 1: Semester Overview';
              body = 'Welcome to Professor360! This dashboard tracks total courses, processed lecture recordings, outstanding follow-up commitments, and overall syllabus objectives coverage in real-time.';
            } else if (tourStep === 2) {
              style = { top: '420px', left: '560px' };
              title = '📚 Step 2: Course Catalog';
              body = 'Here are your active courses. Clicking on a card opens its Course Detail view, where you manage syllabus objectives, view timelines, access checklists, and explore student insights.';
            } else if (tourStep === 3) {
              style = { top: '340px', left: '520px' };
              title = '🎙 Step 3: Recent Activity & Reports';
              body = 'Every uploaded lecture undergoes transcription and alignment. Clicking on a row here takes you directly to its generated AI Teaching Report containing detailed feedbacks.';
            } else if (tourStep === 4) {
              style = { top: '200px', left: '260px' };
              title = '⚙ Step 4: Persistent Left Sidebar';
              body = 'Easily navigate between your Dashboard, Courses list, full Reports archives, semester Roadmaps, and Vertex AI system developer settings from here.';
            } else if (tourStep === 5) {
              style = { top: '95px', right: '40px' };
              title = '✨ Step 5: Process Lecture recording';
              body = 'Ready to analyze a class? Click here to launch the 4-step AI Wizard! You can upload either Zoom/Echo360 video files or paste a raw text transcript directly.';
            }

            return (
              <div className="tour-tooltip-card" style={style}>
                <div className="tour-tooltip-header">
                  <span className="tour-tooltip-title">{title}</span>
                  <button onClick={() => setTourStep(0)} className="tour-tooltip-close">×</button>
                </div>
                <div className="tour-tooltip-body">{body}</div>
                <div className="tour-tooltip-footer">
                  <span className="tour-tooltip-step-indicator">Step {tourStep} of 5</span>
                  <div className="tour-tooltip-buttons">
                    <button 
                      onClick={() => setTourStep(0)} 
                      className="btn btn-secondary btn-sm"
                      style={{ color: '#9CA3AF', borderColor: 'rgba(255,255,255,0.2)' }}
                    >
                      Skip
                    </button>
                    <button 
                      onClick={() => {
                        if (tourStep < 5) {
                          setTourStep(tourStep + 1);
                        } else {
                          setTourStep(0);
                        }
                      }} 
                      className="btn btn-primary btn-sm"
                    >
                      {tourStep === 5 ? 'Finish' : 'Next →'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </>
      )}

    </div>
  );
}
