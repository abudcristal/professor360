export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Course {
  id: string;
  userId: string;
  courseName: string;
  semester: string;
}

export interface CourseMaterial {
  id: string;
  courseId: string;
  fileName: string;
  fileType: string;
  storagePath: string;
}

export interface Lecture {
  id: string;
  courseId: string;
  lectureTitle: string;
  uploadDate: string;
  videoPath?: string;
  transcript?: string;
}

export interface CourseObjective {
  id: string;
  courseId: string;
  objective: string;
  status: 'Covered' | 'Partially Covered' | 'Not Covered';
}

export interface FollowUp {
  id: string;
  courseId: string;
  lectureId: string;
  lectureTitle: string;
  description: string;
  dateIdentified: string;
  status: 'Open' | 'Completed';
}

export interface LectureReport {
  id: string;
  lectureId: string;
  summary: string;
  objectivesCovered: {
    objectiveId: string;
    objective: string;
    status: 'Covered' | 'Partially Covered' | 'Not Covered';
    evidence: string;
  }[];
  topicsDiscussed: {
    topic: string;
    timeSpent: string;
  }[];
  studentEngagement: {
    questionsCount: number;
    discussionMoments: number;
    participationIndicator: 'High' | 'Medium' | 'Low';
    questions: string[];
  };
  learningGaps: {
    concept: string;
    evidence: string;
    recommendation: string;
  }[];
  commitmentsMade: {
    description: string;
    status: 'Open' | 'Completed';
  }[];
  nextLectureRecommendations: string[];
  teachingFeedback: {
    content: { strengths: string[]; opportunities: string[] };
    delivery: { strengths: string[]; opportunities: string[] };
    engagement: { strengths: string[]; opportunities: string[] };
    structure: { strengths: string[]; opportunities: string[] };
  };
}

// ─── Seed Data ───────────────────────────────────────────────────────────────

const initialUser: User = {
  id: 'user-1',
  email: 'malek.bensliman@columbia.edu',
  name: 'Malek Ben Sliman'
};

const initialCourses: Course[] = [
  {
    id: 'course-1',
    userId: 'user-1',
    courseName: 'B7609: Generative AI for Business',
    semester: 'Summer 2026'
  }
];

const initialCourseObjectives: CourseObjective[] = [
  {
    id: 'obj-101',
    courseId: 'course-1',
    objective: 'Analyze the technical architecture of LLMs and generative AI systems to evaluate their capabilities and limitations for business applications',
    status: 'Covered'
  },
  {
    id: 'obj-102',
    courseId: 'course-1',
    objective: 'Evaluate business viability, competitive dynamics, and monetization strategies in the generative AI ecosystem',
    status: 'Partially Covered'
  },
  {
    id: 'obj-103',
    courseId: 'course-1',
    objective: 'Apply APIs and prompt engineering to build functional AI-powered prototypes and business productivity tools',
    status: 'Not Covered'
  },
  {
    id: 'obj-104',
    courseId: 'course-1',
    objective: 'Assess ethical, legal, and societal risks of AI deployment including bias, copyright, and labor market displacement',
    status: 'Partially Covered'
  },
  {
    id: 'obj-105',
    courseId: 'course-1',
    objective: 'Design and lead AI transformation initiatives through strategic stakeholder alignment and build-vs-buy decision frameworks',
    status: 'Not Covered'
  },
  {
    id: 'obj-106',
    courseId: 'course-1',
    objective: 'Critically evaluate emerging AI agent architectures and multi-modal systems for enterprise integration',
    status: 'Not Covered'
  }
];

const initialCourseMaterials: CourseMaterial[] = [
  {
    id: 'mat-1',
    courseId: 'course-1',
    fileName: 'B7609_Syllabus_GenAI_Summer2026.pdf',
    fileType: 'application/pdf',
    storagePath: 'materials/b7609_syllabus.pdf'
  },
  {
    id: 'mat-2',
    courseId: 'course-1',
    fileName: 'Session1_TheBrightSide_Slides.pdf',
    fileType: 'application/pdf',
    storagePath: 'materials/session1_slides.pdf'
  },
  {
    id: 'mat-3',
    courseId: 'course-1',
    fileName: 'Session2_HowAIWorks_Slides.pdf',
    fileType: 'application/pdf',
    storagePath: 'materials/session2_slides.pdf'
  },
  {
    id: 'mat-4',
    courseId: 'course-1',
    fileName: 'Mindspan_AgentFleet_TechnicalReference.pdf',
    fileType: 'application/pdf',
    storagePath: 'materials/mindspan_agents.pdf'
  }
];

const initialLectures: Lecture[] = [
  {
    id: 'lec-101',
    courseId: 'course-1',
    lectureTitle: 'Session 1: The Bright Side of GenAI',
    uploadDate: '2026-05-10T09:00:00-04:00',
    transcript: `SPEAKER 1 (Malek Ben Sliman): All right, everybody, we'll get started. Hi, everybody. So I'm Malek Ben Sliman. I want to talk a bit about AI to get us started. You're here to learn about AI, and one thing you learn in the next month and a half is that things happen very quickly in this space. I'm curious—did you hear any news you found exciting in the world of AI in the past 1 or 2 weeks?

SPEAKER 0: Yes, the model is going to create cybersecurity problems, right?

SPEAKER 1: The Mythos model is supposedly state-of-the-art, trained a little differently. There are questions about cybersecurity, but also about capacity constraints. Yes, Claude has a new financial analysis tool.

SPEAKER 0: So they can do the job of finance.

SPEAKER 1: Fantastic. You see this big movement among players in the industry. Claude is very big on productivity—going at Excel, PowerPoint, and now financial modeling. That's some of the strategy Anthropic is taking. Anything else? The SpaceX and Anthropic deal—two deals, the Cursor deal and the big Anthropic one. That tells you how well Anthropic is doing and how constrained they are by capacity. About OpenAI's IPO—I have a hot take: I don't think OpenAI will survive. It used to be a hot take a year ago; now everybody agrees. I need a new one.

[Course overview discussion]

SPEAKER 1: Let me introduce the arc of this course. We start with the roots—how the tools are built, the dark side of AI. Then we deep-dive on what it means to actually build AI. What does it mean when somebody tells you "I have an API wrapper"? We go through what it means to build an agent. Then we finish thinking big about the ecosystem, monetization, labor market impacts.

The key mindset: we try to strike a good balance between enthusiasm and skepticism. My goal is not to tell you AI is awesome and will change the world, nor that we are doomed. The goal is a measured, nuanced view of the technology.

On the business angle: when it comes to AI for individuals, it's about personal productivity—how can I do more things well enough. But for business, the questions are different. Who's going to pay for "good enough" across many different things? If everybody in the room will be good enough with AI, you still need to differentiate yourself—vertically (be the best) or horizontally (be unique).

[Neural network intuition exercise]

SPEAKER 1: Let's talk about what you're here for. Overall, AI usage has evolved. Initially there was excitement—"I can do a poem!"—but now it's being used much more in the workforce for productivity. Tutoring, research, communication, financial modeling, computer programming. Looking at your survey data: 84% of you consider yourselves business users. Half of you are on the entrepreneurship side. Some are consulting, some investing. I personally love the mix because you have customers, investors, and builders all in the same classroom.

SPEAKER 0: I work in cybersecurity. I've built co-pilots and different security agents to help assess the security of my customers.

SPEAKER 1: That's awesome. Very nice application.

SPEAKER 0: I work in finance—using Claude to parse SEC filings, dropping a 500-page SIM into a pre-built template that fills out half of it and then we iterate.

SPEAKER 1: Great. That's a very neat application.`
  },
  {
    id: 'lec-102',
    courseId: 'course-1',
    lectureTitle: 'Session 2: How AI Really Works — From Data to Transformers',
    uploadDate: '2026-05-11T09:00:00-04:00',
    transcript: `SPEAKER 1 (Malek Ben Sliman): So when we think about unstructured data, we need to convert it into something a model can understand. For images, each pixel becomes a cell in a spreadsheet—one number for each color channel (red, green, blue). So an image is really just 3 Excel spreadsheets. If you know how to do an image, you can do video—a video is just a succession of images, one matrix per frame. For audio, we've known how to convert it to numbers since the days of Fourier transformations. For text, things are more complex because of entropy—plural vs. singular, verb tenses, misspellings.

The key insight for text: we want to keep track of order and distance between words. A model needs to learn by itself how words connect within a sentence—this is what the attention layer does.

SPEAKER 1: Now—what is a neural network? The best way to think of it is: a lot of logistic regressions stacked on top of each other. A linear regression is a neural network. A logistic regression is a neural network. The blue layer is my input. Each green dot is one logistic regression with coefficients I don't know yet. The outputs of those logistic regressions feed into more logistic regressions. At the end I get my output—a word, a probability, a ranking.

Why stack them instead of one huge flat regression? Because one flat logistic regression only captures linear patterns. Stacking them captures non-linear, non-obvious relationships between variables.

SPEAKER 0: Is it a black box just because there are so many parameters, or is there something intrinsic about it?

SPEAKER 1: It's just the sheer number. With 1 trillion parameters, each coefficient has a marginal impact. We could fix every single parameter and change one—but we don't, because individually they don't tell a meaningful story. That's all a black box is.

SPEAKER 0: So when you fine-tune a model, are you choosing which parameters to consider?

SPEAKER 1: When you train the model, you let it run the feedback loop to find the best coefficients for your data. Fine-tuning takes a base model and modifies those coefficients—it's costly and time-consuming. Most models today are fixed. The cloud model everyone has is the same coefficients. The only difference is what prediction you're asking it to make. Context window inputs don't change the coefficients.

SPEAKER 0: So there's a right answer to get to—how is that different from "so many different likelihoods of different answers"?

SPEAKER 1: Great question. The model outputs a probability distribution over possible next tokens. The concept of temperature controls this. At temperature 0, you always take the highest probability word. Higher temperatures introduce randomness—you do a random draw weighted by probabilities. That's how you get creative variation.

[Attention mechanism and Transformers]

SPEAKER 1: The attention layer is how the model connects words within a sentence. For example: "companies often find LLMs difficult to use, but they are complex tools." We understand "they" refers to LLMs because of the word "tools." The model has no grammar instruction—it learns grammatical patterns from the data itself. That's the attention layer.

The Transformer architecture stacks 6 encoder-decoder blocks on top of each other. Each block learns something slightly different—one might focus on grammar, another on orthography, another on sentence structure.

When people say an LLM is "intelligent"—we should demystify that. We built a model large enough that it can infer grammatical patterns from the data. Those patterns are not taught; they're learned. It's not intelligence—it's learning very good patterns with the right ingredients.`
  },
  {
    id: 'lec-103',
    courseId: 'course-1',
    lectureTitle: 'Session 3: The Dark Side of AI & Building with APIs',
    uploadDate: '2026-05-24T09:00:00-04:00',
    transcript: `SPEAKER 1 (Malek Ben Sliman): Remember the class about striking a balance. Hopefully last session you remember the key element: we are trying to manage context—a prediction machine that takes context and predicts subsequent words. That's going to be true for LLMs, world models, video, any generative model out there.

We also had two guest speakers last session. One was on the hardware and data center side. The other, Sam, talked about synthetic data and digital twins—using models to predict and replicate human behavior.

Today we take the opposite side. Like any technology, there are amazing things we can do with it, but there are also things we need to pay attention to. We'll spend time on the dark side, and also start talking about tools at scale—what it means to use an API. We have another guest speaker today working with agents—he implemented a suite of agents and will explain how he built them.

[Dark side of AI discussion]

SPEAKER 1: The dark side covers a few key areas. First, bias. When you ask ChatGPT to visualize "a business user of GenAI," it generates the same person four times—a reflection of who was most represented in the training data. The same is true for Google. This is a classic thing you will see. Bias is not a bug; it's a property of the training data.

Second, copyright. When we train models on text—poetry, news articles, high-quality writing—these companies are using intellectual property to build a model that generates revenue. The copyright question is: by using my IP, you built a model worth billions. That's where the discussion lives.

Third, capacity and environmental cost. Data centers consume enormous amounts of electricity and water. The Anthropic deal with SpaceX tells you how constrained they are by physical compute capacity.

Fourth, reliability and hallucination. These models predict the most statistically likely next word—they don't "know" things. When a model confidently states a false fact, it's not lying; it's pattern-matching to what looked plausible in training data.

[Project introduction and team formation]

SPEAKER 1: Starting today you have almost one month to finish your project. We're not going to see each other for the next two weeks, so let's make sure we tackle this now. Three tracks—and if none of these fit, reach out to me. Track one: Tool Workshop—pick a tool you think is relevant to your work, become a power user, give us a demo, and critically assess it. Track two: Lead a Project—think about an organization and build an AI business case, thinking carefully about build versus buy. Track three: Build a Product—on the entrepreneurship side, prototype something.

All three are equally difficult. All require a demo. My advice: set yourself a goal of what you want to learn about AI in the next month. Use the project to reach that goal and teach us what you learned along the way.

[API teaser and guest speaker preview]

SPEAKER 1: We're also going to start talking today about how to use AI at scale—what an API is, what it means to call a model programmatically rather than through a chat interface. This is the foundation of everything we'll build. I have someone coming in who built a fleet of agents for his organization—not in theory, but in production. Pay close attention to what he found surprising, what broke, and what he had to rethink.`
  },
  {
    id: 'lec-104',
    courseId: 'course-1',
    lectureTitle: 'Session 4: AI Ecosystem, Agents & the Future of Work',
    uploadDate: '2026-06-07T09:00:00-04:00',
    transcript: `SPEAKER 1 (Malek Ben Sliman): All right, we'll get started. We haven't seen each other for the past two weeks, and a lot of things happened. I wanted to start talking about the news rather than going straight into the prepared material. What caught your attention in the world of AI?

SPEAKER 0: The CEOs of OpenAI and Anthropic are now changing their tone on the doom and gloom of an AI jobs apocalypse.

SPEAKER 1: I'll talk about this in about an hour. But yes—Anthropic started rethinking how AI will impact the workforce. I think there are a lot of changes in jobs, but it's not as pessimistic a view anymore. This started with Jan LeCun, who argued: too many people know the tech but don't understand economics. That caused a shift. Anthropic raised $65 billion—

SPEAKER 0: Which kind of tells you everything about demand.

SPEAKER 1: Exactly. And it tells you about constraints. Even with $65 billion, the bottleneck is physical compute—chips, data centers, electricity. The scarcest resource in AI right now is not capital. It's not talent. It's compute.

[Workforce and labor market discussion]

SPEAKER 1: Let me share a framework for thinking about the labor market. There are three categories of workers facing AI disruption. First, workers whose tasks are highly automatable—routine cognitive work, data entry, basic analysis. Second, workers who can use AI as a multiplier—they do the same job but 3-5x more productive, which means you need fewer of them. Third, workers who build and oversee AI—the demand there goes up. The question is: which category are you in, and how fast do you transition?

The more interesting question for this room is not "will my job be replaced" but "how do I make myself the person who can't be replaced by a model?" There are two answers. One: vertical depth—become so expert that the model still needs your judgment. Two: horizontal coordination—the ability to orchestrate multiple AI outputs into coherent business decisions. That's something current models do poorly.

[Agent frameworks and multi-modal systems]

SPEAKER 1: Last time we previewed agents. Today let's go deeper. An agent is not a chatbot. An agent is a system that can perceive, reason, plan, and act. The key components: a model for reasoning, tools the model can call (API calls, database reads, code execution), and memory across steps. The magic—and the danger—is when agents take actions in the real world.

For the enterprise, the questions are: how do you constrain what actions an agent can take? How do you audit what it did? How do you recover when it does something wrong? These are not technical questions—they're governance questions.

The guest speaker we had last session showed us that the hardest part is not building the agent. It's designing the guardrails. What can it do autonomously? What requires human approval? What gets logged? That governance layer is where most enterprise pilots fail.

[Ecosystem dynamics and competitive landscape]

SPEAKER 1: A few things I want you to take away about the competitive landscape. First, the model layer is commoditizing fast. GPT-4 vs. Claude vs. Gemini—the differences matter less every quarter. The durable value is in the application layer, in proprietary data, in workflow integration. Second, the infrastructure layer—compute, data centers, energy—is where the real scarcity is and where the real power is accumulating. Third, the regulation layer is coming. The EU AI Act, US executive orders—these will reshape what you can build and how.

For your projects: think about where your unique value lives in that stack. Are you bringing proprietary data? Domain expertise that the model can't replicate? A workflow so embedded in operations that switching costs are high? If none of those are true, you don't have a business—you have a feature.`
  }
];

const initialLectureReports: LectureReport[] = [
  {
    id: 'rep-101',
    lectureId: 'lec-101',
    summary: 'Session 1 launched the EMBA Generative AI for Business course with high energy and strong student engagement. Malek Ben Sliman opened by surveying the class on recent AI news—covering Anthropic\'s productivity push, the SpaceX deal, OpenAI\'s IPO trajectory, and cybersecurity concerns—establishing an immediate connection to current events that framed the course\'s scope.\n\nThe session covered the course structure (build-your-own-adventure grading model), four student personas (business user, general manager, builder, investor), and a thorough AI use case survey from the class. Malek concluded with a conceptual overview of neural networks using a relay-race and ranking feedback analogy that made technical foundations accessible to a non-engineering EMBA cohort. Participation was exceptionally high throughout.',
    objectivesCovered: [
      {
        objectiveId: 'obj-101',
        objective: 'Analyze the technical architecture of LLMs and generative AI systems to evaluate their capabilities and limitations for business applications',
        status: 'Partially Covered',
        evidence: 'Introduced conceptual neural network intuition through ranking feedback loops and the idea of prediction machines. Full technical deep dive deferred to Session 2.'
      },
      {
        objectiveId: 'obj-102',
        objective: 'Evaluate business viability, competitive dynamics, and monetization strategies in the generative AI ecosystem',
        status: 'Partially Covered',
        evidence: 'Discussed the emerging battle between OpenAI, Anthropic, and Google; touched on the "wrapper" startup question and what constitutes durable AI value. Full business model analysis deferred to later sessions.'
      }
    ],
    topicsDiscussed: [
      { topic: 'AI news roundup & current events discussion', timeSpent: '20 mins' },
      { topic: 'Course arc, grading model & student personas', timeSpent: '30 mins' },
      { topic: 'Student AI use case survey & live demos', timeSpent: '25 mins' },
      { topic: 'Neural network intuition — ranking feedback analogy', timeSpent: '20 mins' },
      { topic: 'Guest speaker previews & bingo game setup', timeSpent: '15 mins' }
    ],
    studentEngagement: {
      questionsCount: 8,
      discussionMoments: 6,
      participationIndicator: 'High',
      questions: [
        'Are new AI models going to create cybersecurity vulnerabilities we can\'t defend against?',
        'Claude now has a financial analysis tool — does that mean AI can do the job of finance?',
        'OpenAI is heading toward an IPO — is that a sign of stability or desperation?',
        'What do you think about Gemini\'s prospects relative to Claude and ChatGPT?',
        'If API pricing drops 50% year-over-year, where does the durable business value go?',
        'How do we as EMBA students differentiate ourselves if AI makes everyone "good enough"?'
      ]
    },
    learningGaps: [
      {
        concept: 'Fine-tuning vs. in-context prompting distinction',
        evidence: 'Several students used "training" and "prompting" interchangeably when discussing customization. One student asked if pasting a document into ChatGPT is the same as fine-tuning.',
        recommendation: 'Session 2 should include a crisp 5-minute explanation differentiating training (modifying model weights) from context (feeding input at inference time). A simple cost comparison will anchor the concept.'
      },
      {
        concept: 'What "model parameters" actually represent',
        evidence: 'Students were curious about headlines referencing "1 trillion parameters" but could not articulate what a parameter is in the context of prediction.',
        recommendation: 'Use the logistic regression analogy in Session 2 to make parameters tangible. Tie it back to the beta coefficient in regression they already know.'
      }
    ],
    commitmentsMade: [
      {
        description: 'Share the AI List tool link and instructions on Canvas before Session 2.',
        status: 'Completed'
      },
      {
        description: 'Distribute bingo cards and Canvas upload instructions for participation tracking.',
        status: 'Completed'
      }
    ],
    nextLectureRecommendations: [
      'Open Session 2 with a 10-minute recap explicitly contrasting "prompting" vs "fine-tuning" vs "training from scratch."',
      'Use the logistic regression analogy to define model parameters before introducing neural network diagrams.',
      'Bring in the transformer architecture paper ("Attention is All You Need") as an optional reading for technically curious students.'
    ],
    teachingFeedback: {
      content: {
        strengths: ['Outstanding relevance—opening with real AI news immediately connected theory to practice.', 'The four-persona framework gave every student a clear identity and learning lens for the semester.', 'Neural network intuition was explained through analogy rather than math, making it accessible to the full cohort.'],
        opportunities: ['The course grading breakdown was detailed but dense—a one-page visual summary on Canvas would reduce confusion later.', 'The distinction between individual AI use and business AI strategy deserves more explicit framing in the opening session.']
      },
      delivery: {
        strengths: ['Highly conversational pacing that matched the energy of the first class.', 'Excellent ability to riff on student examples (SEC filings, cybersecurity agents) and tie them back to course themes.'],
        opportunities: ['The bingo game explanation ran slightly long—streamline the instructions to 2 minutes max next time.', 'Microphone feedback was reported from the back row; confirm audio levels before the next session.']
      },
      engagement: {
        strengths: ['Cold-call style opening ("what AI news did you hear?") generated immediate participation from all corners of the room.', 'Students from finance, cybersecurity, and marketing all found relevant entry points into the discussion.'],
        opportunities: ['Several students with non-tech backgrounds went quiet during the neural network segment. Consider a quick check-in ("is this making sense?") before moving on.', 'Remote stream participants were not called on during the news discussion.']
      },
      structure: {
        strengths: ['Clean progression from current events → course arc → student context → technical foundations.', 'The flexible grading model was framed as empowering rather than confusing, which is a difficult balance to strike.'],
        opportunities: ['The guest speaker schedule for the day was mentioned but not written on the board—students were unclear about timing.', 'Allocate 5 more minutes to the neural network intuition segment; students were highly engaged when it ended.']
      }
    }
  },
  {
    id: 'rep-102',
    lectureId: 'lec-102',
    summary: 'Session 2 delivered a rigorous but accessible technical deep dive into how modern LLMs are built. Malek Ben Sliman walked the EMBA cohort from raw unstructured data (images, audio, text) through neural network fundamentals, the attention mechanism, and the Transformer architecture—without requiring any math beyond linear regression intuition.\n\nThe session was notable for the quality of student questions: several participants pushed on the black-box interpretability problem, the fine-tuning vs. prompt engineering distinction, and the role of temperature in generation. The class demonstrated strong alignment with Objective 1 by the end. A persistent learning gap around fine-tuning costs and when to actually do it was flagged for follow-up.',
    objectivesCovered: [
      {
        objectiveId: 'obj-101',
        objective: 'Analyze the technical architecture of LLMs and generative AI systems to evaluate their capabilities and limitations for business applications',
        status: 'Covered',
        evidence: 'Covered the full stack from data representation (pixels → matrices, text → tokens) through neural network architecture (stacked logistic regressions), attention mechanisms, Transformer encoder-decoder blocks, and embeddings. Students can now articulate what "1 trillion parameters" means and why LLMs are not retrieving stored facts but generating statistically likely continuations.'
      }
    ],
    topicsDiscussed: [
      { topic: 'Converting unstructured data to matrices (images, video, audio, text)', timeSpent: '25 mins' },
      { topic: 'Neural networks as stacked logistic regressions — the feedback loop', timeSpent: '30 mins' },
      { topic: 'Attention mechanism & how models connect words within a sentence', timeSpent: '20 mins' },
      { topic: 'Transformer architecture — 6 encoder-decoder blocks explained', timeSpent: '15 mins' },
      { topic: 'Embeddings, temperature, and generation mechanics', timeSpent: '15 mins' },
      { topic: 'Q&A: black box, fine-tuning, training from scratch', timeSpent: '15 mins' }
    ],
    studentEngagement: {
      questionsCount: 9,
      discussionMoments: 4,
      participationIndicator: 'High',
      questions: [
        'Is the "black box" just because there are too many parameters, or is there something intrinsic about it that prevents interpretation?',
        'When you fine-tune a model, are you choosing which parameters to update, or do you update all of them?',
        'If the model has multiple equally likely next tokens, how does it pick one — and can we control that?',
        'Are the inputs really just zeros and ones? How does the model know the order of words?',
        'What determines how many layers a transformer needs — is there a theoretical reason for 6 encoder-decoder blocks?',
        'If a model is trained on biased data, can fine-tuning fix the bias or just mask it?'
      ]
    },
    learningGaps: [
      {
        concept: 'Fine-tuning cost vs. value — when it is actually worth doing',
        evidence: 'Students understand that fine-tuning modifies weights and is expensive, but several asked follow-up questions suggesting they believe fine-tuning is the default path to customization. The spectrum from "system prompt → few-shot → RAG → fine-tune → train from scratch" was not yet clear.',
        recommendation: 'In Session 3, present a decision tree: start with prompt engineering → if insufficient, try RAG → fine-tune only if domain data is highly specialized and scale justifies cost. Quantify approximate costs at each level.'
      },
      {
        concept: 'Embeddings as a business artifact (not just a training byproduct)',
        evidence: 'The session introduced embeddings conceptually, but students did not connect them to real business applications like semantic search, recommendation engines, or RAG retrieval.',
        recommendation: 'In Session 3, show a concrete example: a law firm embedding its case library and retrieving semantically similar precedents. This bridges the technical concept to business value.'
      }
    ],
    commitmentsMade: [
      {
        description: 'Share the "Attention is All You Need" (Vaswani et al., 2017) paper as an optional reading for technically curious students.',
        status: 'Completed'
      }
    ],
    nextLectureRecommendations: [
      'Open Session 3 with a 5-minute "from model to product" bridge: given everything we now know about how models work, what does it mean to build something on top of one?',
      'Introduce the concepts of hallucination and reliability constraints before going into the dark side discussion—they flow naturally from the generation mechanics covered today.',
      'Consider a live demo in Session 3 where students adjust temperature settings and observe how generation changes. Makes the concept tangible immediately.'
    ],
    teachingFeedback: {
      content: {
        strengths: ['Exceptional scaffold: starting from images (everyone understands pixels) before moving to text made the abstraction accessible.', 'The "stacked logistic regressions" analogy was immediately understood by MBA students already familiar with regression.', 'Connecting the GAN architecture to Sotheby\'s AI pricing work gave the technical content immediate real-world credibility.'],
        opportunities: ['The embeddings section felt slightly rushed at the end. This concept is foundational for understanding RAG and vector search, which will appear throughout the semester.', 'The copyright discussion was teased but not fully explored—students wanted more on that topic.']
      },
      delivery: {
        strengths: ['Excellent pacing for dense technical material—frequent pauses for questions prevented cognitive overload.', 'The whiteboard diagrams of logistic regressions were clear and well-structured; the visual stayed on the board throughout the session.'],
        opportunities: ['When transitioning from neural networks to the Transformer architecture, the conceptual jump was abrupt. Add a one-sentence bridge: "all of this leads to one key innovation—the Transformer."', 'Speak slightly slower when explaining the attention mechanism; the "companies find LLMs difficult to use" example moved quickly.']
      },
      engagement: {
        strengths: ['The black box question prompted an authentic class-wide discussion rather than a lecture answer.', 'Students were visibly engaged during the GAN painting example—it made abstract neural network composition concrete and memorable.'],
        opportunities: ['The afternoon energy dipped slightly around the Transformer section. A brief stand-up stretch or pair discussion would re-energize the room.', 'Some students in the back row stopped asking questions after the first hour. Proactively call on them during the Q&A.']
      },
      structure: {
        strengths: ['Perfect logical flow: data → representation → prediction → architecture → generation mechanics.', 'Starting with what students already know (Excel, logistic regression) before extending to neural networks is an excellent constructivist approach.'],
        opportunities: ['The session ran 10 minutes over; the embeddings section was compressed as a result. Consider moving the GAN example to optional reading.', 'A one-page "mental model summary" distributed at the end of the session would help students consolidate the technical framework before Session 3.']
      }
    }
  },
  {
    id: 'rep-103',
    lectureId: 'lec-103',
    summary: 'Session 3 transitioned the cohort from understanding how AI works to examining its societal implications and practical construction. The first half covered the dark side of generative AI—bias in training data (the "same person four times" GPT experiment), copyright disputes, environmental costs of compute, and hallucination risks—establishing an intellectually honest framing for the semester.\n\nThe second half launched the group project, with students forming teams and selecting tracks (Tool Workshop, Lead a Project, Build a Product). A guest speaker working with enterprise agent deployments concluded the day, offering a practitioner\'s view on what breaks in real-world AI systems. Students left with clear project direction and a healthy skepticism about AI limitations.',
    objectivesCovered: [
      {
        objectiveId: 'obj-104',
        objective: 'Assess ethical, legal, and societal risks of AI deployment including bias, copyright, and labor market displacement',
        status: 'Partially Covered',
        evidence: 'Covered bias as a property of training data (with live ChatGPT demonstration), copyright as an IP dispute framework, and hallucination as a statistical generation problem. Labor market displacement was introduced but will receive full treatment in Session 4.'
      }
    ],
    topicsDiscussed: [
      { topic: 'AI bias — training data as a mirror of societal imbalance', timeSpent: '25 mins' },
      { topic: 'Copyright, IP, and the "data laundering" debate', timeSpent: '20 mins' },
      { topic: 'Hallucination, reliability, and the limits of next-token prediction', timeSpent: '15 mins' },
      { topic: 'Environmental cost — data centers, compute, and energy', timeSpent: '10 mins' },
      { topic: 'Project track overview, team formation & coordination', timeSpent: '40 mins' },
      { topic: 'Guest speaker: enterprise agent deployment — lessons from production', timeSpent: '30 mins' }
    ],
    studentEngagement: {
      questionsCount: 11,
      discussionMoments: 7,
      participationIndicator: 'High',
      questions: [
        'If bias comes from training data, can fine-tuning on curated data actually fix it or just relocate it?',
        'In the copyright cases, is there a meaningful legal difference between "inspired by" and "trained on"?',
        'Does a model "know" when it\'s hallucinating, or does it produce false information with the same confidence as true information?',
        'For the Build a Product track—do we need working code, or is a prototype with mocked outputs acceptable?',
        'The guest speaker mentioned 80% of enterprise AI pilots fail. What is the most common failure mode?',
        'How do we handle data privacy when building a project that uses company data in an LLM prompt?'
      ]
    },
    learningGaps: [
      {
        concept: 'Regulatory landscape for AI — EU AI Act, US executive orders, liability frameworks',
        evidence: 'Students asked several questions about legal liability (copyright, privacy) that went beyond what was covered. The session touched on copyright but did not provide a framework for understanding AI-specific regulation more broadly.',
        recommendation: 'Dedicate 15 minutes in Session 4 to a high-level AI regulatory map: EU AI Act risk tiers, US sectoral approach, key open questions on liability. Students building products need this before they finalize project scope.'
      },
      {
        concept: 'RAG vs. fine-tuning for handling proprietary company data',
        evidence: 'Multiple students asked about data privacy for their projects—they are unclear whether sending company data to an API endpoint is safe and what the alternatives are.',
        recommendation: 'Provide a one-pager on data handling options: (1) public API with data masking, (2) self-hosted open-source model, (3) enterprise API with DPA, (4) on-premise deployment. This will unblock several project teams.'
      }
    ],
    commitmentsMade: [
      {
        description: 'Send project team coordination spreadsheet link on Canvas so teams can register their track and topic.',
        status: 'Open'
      },
      {
        description: 'Provide API documentation and starter code for students on the Build track before the two-week gap.',
        status: 'Open'
      }
    ],
    nextLectureRecommendations: [
      'Open Session 4 with AI news from the two-week gap—students will have accumulated questions and the current events framework has been the highest-engagement opener each session.',
      'Dedicate the first 30 minutes of Session 4 to workforce and labor market analysis before moving to agent frameworks—this addresses the most asked question outside of class.',
      'Invite students who have made progress on their projects to share a 2-minute update at the start of Session 4.'
    ],
    teachingFeedback: {
      content: {
        strengths: ['The live ChatGPT bias demonstration was the most memorable moment of the day—seeing the "same person four times" made the concept visceral rather than abstract.', 'Framing hallucination as a statistical property (the model doesn\'t lie; it predicts plausibly) prevents students from anthropomorphizing AI failures.', 'The project track options were well-calibrated—genuinely different levels of technical depth without penalizing non-builders.'],
        opportunities: ['The environmental cost section felt like a checklist rather than a deep discussion. Students seemed interested but the topic moved quickly.', 'The copyright section would benefit from 1-2 specific pending court cases (e.g., The New York Times vs. OpenAI) to ground the legal discussion.']
      },
      delivery: {
        strengths: ['Excellent energy management: the heavy dark side content in the morning was balanced by the action-oriented project launch in the afternoon.', 'Guest speaker integration was seamless; the transition from theoretical risks to practitioner reality was well-timed.'],
        opportunities: ['The team formation segment was slightly chaotic—students were unsure whether to submit their group on Canvas or the spreadsheet. Clarify the submission method before the next session.', 'The guest speaker ran 10 minutes over, compressing the API teaser to 5 minutes. Protect that time next session.']
      },
      engagement: {
        strengths: ['The "does a model know when it\'s hallucinating?" question generated the best class debate of the semester so far.', 'Students were visibly animated during the project track selection—the ownership dynamic of choosing your own adventure is working as intended.'],
        opportunities: ['Remote stream participants were largely absent from the guest speaker Q&A. Set a norm at the start that remote participants are expected to ask at least one question.', 'The after-lunch energy dip during the project spreadsheet exercise was significant. Consider running team formation before lunch next time.']
      },
      structure: {
        strengths: ['Clean two-part structure (dark side → project launch) gave the day a clear narrative arc.', 'The guest speaker positioned at the end of the day worked well—it served as a real-world payoff after the theoretical content.'],
        opportunities: ['Start the API teaser earlier in the afternoon so it doesn\'t get cut by the guest speaker running over.', 'The project track summary table is helpful but should be distributed in advance so students can pre-read before class.']
      }
    }
  },
  {
    id: 'rep-104',
    lectureId: 'lec-104',
    summary: 'Session 4 opened after a two-week gap with a news roundup that generated exceptional engagement—covering Anthropic\'s $65B raise, OpenAI\'s IPO trajectory, and the shifting narrative from AI-doom to AI-as-workforce-multiplier. This framing led into a substantive analysis of labor market dynamics: Malek introduced a three-tier framework distinguishing automatable workers, AI-multiplied workers, and AI-oversight workers.\n\nThe second half covered agent architecture in depth—perception, reasoning, planning, and action—with particular emphasis on enterprise governance of autonomous agents. The session closed with an ecosystem landscape analysis mapping the model layer (commoditizing), infrastructure layer (scarce), and application/data layer (durable value). Students left with strong conceptual clarity on both the economic and technical dimensions of the competitive AI landscape.',
    objectivesCovered: [
      {
        objectiveId: 'obj-102',
        objective: 'Evaluate business viability, competitive dynamics, and monetization strategies in the generative AI ecosystem',
        status: 'Covered',
        evidence: 'Covered the three-layer ecosystem map (model → infrastructure → application/data), explained why the model layer is commoditizing, where scarcity lives (compute), and what constitutes durable competitive advantage (proprietary data, workflow integration, domain expertise). Students can now evaluate AI startup pitches against this framework.'
      },
      {
        objectiveId: 'obj-104',
        objective: 'Assess ethical, legal, and societal risks of AI deployment including bias, copyright, and labor market displacement',
        status: 'Covered',
        evidence: 'Labor market displacement received full treatment with the three-tier worker framework. Students analyzed which of their own roles fall in each tier and how the transition timeline varies by task type. Combined with Session 3 coverage of bias, copyright, and hallucination, this objective is now fully covered.'
      }
    ],
    topicsDiscussed: [
      { topic: 'AI news roundup — Anthropic $65B raise, OpenAI IPO, shifting workforce narrative', timeSpent: '25 mins' },
      { topic: 'Three-tier labor market framework — automatable vs. multiplied vs. oversight roles', timeSpent: '30 mins' },
      { topic: 'Agent architecture — perception, reasoning, planning, action, and memory', timeSpent: '25 mins' },
      { topic: 'Enterprise agent governance — constraints, audit trails, human-in-the-loop design', timeSpent: '20 mins' },
      { topic: 'AI ecosystem landscape — model, infrastructure, and application layers', timeSpent: '20 mins' }
    ],
    studentEngagement: {
      questionsCount: 10,
      discussionMoments: 6,
      participationIndicator: 'High',
      questions: [
        'If Anthropic raised $65B and still has compute constraints, how does a startup compete for GPU access?',
        'Is the three-tier framework static—can workers move between tiers, and what does that transition look like?',
        'When an agent takes a wrong action in production, who is legally liable—the developer, the organization, or the model provider?',
        'What does "human-in-the-loop" actually mean at scale? If a human reviews every agent action, you lose the efficiency gain.',
        'Is the model layer really commoditizing, or are we just in an early phase where GPT-4 and Claude 3 feel similar but future generations diverge?',
        'For our projects, if we build on top of an API that gets deprecated, how do we protect against that?'
      ]
    },
    learningGaps: [
      {
        concept: 'Build vs. buy decision framework — when to use an existing model API vs. build internally',
        evidence: 'Several students on the "Lead a Project" track asked nearly identical questions about whether to use an off-the-shelf API or explore hosting an open-source model. The decision framework (cost, latency, data privacy, customization need) was not yet internalized.',
        recommendation: 'Before the project presentations, provide a one-page build-vs-buy scorecard. Include columns for: data sensitivity, required customization level, volume/cost at scale, latency requirements, and vendor lock-in risk. Walk through one real example in class.'
      },
      {
        concept: 'Agent governance in practice — concrete design patterns for enterprise constraints',
        evidence: 'The governance discussion was conceptually clear but students wanted specific design patterns. Questions about "what does human-in-the-loop look like at scale" went partially unanswered.',
        recommendation: 'Curate 2-3 real enterprise agent case studies showing different governance models—full autonomy with logging, approval-gate for high-stakes actions, and fully supervised. The guest speaker from Session 3 could be referenced as a case.'
      }
    ],
    commitmentsMade: [
      {
        description: 'Share the guest speaker\'s agent framework implementation slides and the Mindspan Labs technical reference document on Canvas.',
        status: 'Open'
      },
      {
        description: 'Post the build-vs-buy decision scorecard on Canvas before project check-in period.',
        status: 'Open'
      }
    ],
    nextLectureRecommendations: [
      'Lead the next session with hands-on API exercises — students are ready to move from conceptual to applied. A structured 45-minute lab building a simple Claude API integration would anchor all the theory covered so far.',
      'Allocate 20 minutes for project team check-ins at the start of the next session; many teams have been working for two weeks and will have questions or pivots to surface.',
      'Consider bringing in a second guest speaker focused specifically on the regulation and compliance side—the EU AI Act question keeps surfacing and deserves dedicated treatment.'
    ],
    teachingFeedback: {
      content: {
        strengths: ['The three-tier labor market framework was the clearest and most actionable framework offered in the course so far—students could immediately place themselves in a tier.', 'The ecosystem layer map (model → infrastructure → application) provides a durable mental model for evaluating any AI investment or startup claim.', 'Connecting the Anthropic $65B raise to physical compute constraints and then to competitive dynamics was an excellent example of synthesizing news into strategic insight.'],
        opportunities: ['The agent governance discussion was strong conceptually but would benefit from a concrete failure case—an agent that did something wrong in production and what broke in the governance model.', 'The regulatory landscape still has not received dedicated treatment despite coming up in student questions across three sessions.']
      },
      delivery: {
        strengths: ['Excellent re-engagement technique after the two-week gap—the news roundup immediately reset the learning state and felt collaborative rather than didactic.', 'The three-tier framework was drawn on the board and stayed visible throughout the session, which is excellent anchoring for a complex concept.'],
        opportunities: ['The ecosystem landscape section came at the end of a long day and felt slightly rushed. Consider moving it earlier in the session when energy is higher.', 'Some visual aids for the agent architecture components (perception → memory → planning → action) would help visual learners.']
      },
      engagement: {
        strengths: ['The "who is legally liable when an agent makes a mistake?" question generated genuine disagreement and debate—this is exactly the kind of productive tension that characterizes the best sessions.', 'Students who shared project progress at the start voluntarily extended the discussion—an early sign that the project tracks are generating genuine ownership.'],
        opportunities: ['The students on the Tool Workshop track were less engaged during the agent architecture section—the content felt more relevant to builders. Consider framing agent concepts through the lens of tools they\'re evaluating.', 'Remote participants contributed more in this session but could still be more systematically included.']
      },
      structure: {
        strengths: ['The arc from news → workforce → agents → ecosystem created a satisfying intellectual journey that made the session feel like one coherent argument.', 'Ending with the "do you have a business or a feature?" challenge was a memorable close that students will carry into their projects.'],
        opportunities: ['The session ran 15 minutes over. The ecosystem section could be compressed or moved to pre-read given the dense preceding content.', 'A brief written reflection prompt at the end ("where do you sit in the three-tier framework and what\'s your plan?") would solidify individual learning before the project sprint begins.']
      }
    }
  }
];

const initialFollowUps: FollowUp[] = [
  {
    id: 'fup-1',
    courseId: 'course-1',
    lectureId: 'lec-101',
    lectureTitle: 'Session 1: The Bright Side of GenAI',
    description: 'Share the AI List tool link and setup instructions on Canvas before Session 2.',
    dateIdentified: '2026-05-10',
    status: 'Completed'
  },
  {
    id: 'fup-2',
    courseId: 'course-1',
    lectureId: 'lec-101',
    lectureTitle: 'Session 1: The Bright Side of GenAI',
    description: 'Distribute bingo cards and Canvas photo upload instructions for participation tracking.',
    dateIdentified: '2026-05-10',
    status: 'Completed'
  },
  {
    id: 'fup-3',
    courseId: 'course-1',
    lectureId: 'lec-102',
    lectureTitle: 'Session 2: How AI Really Works — From Data to Transformers',
    description: 'Share the "Attention is All You Need" (Vaswani et al., 2017) paper as optional reading for technically curious students.',
    dateIdentified: '2026-05-11',
    status: 'Completed'
  },
  {
    id: 'fup-4',
    courseId: 'course-1',
    lectureId: 'lec-103',
    lectureTitle: 'Session 3: The Dark Side of AI & Building with APIs',
    description: 'Send project team coordination spreadsheet link on Canvas so teams can register their track and topic.',
    dateIdentified: '2026-05-24',
    status: 'Open'
  },
  {
    id: 'fup-5',
    courseId: 'course-1',
    lectureId: 'lec-103',
    lectureTitle: 'Session 3: The Dark Side of AI & Building with APIs',
    description: 'Provide API documentation and starter code for students on the Build track before the two-week gap.',
    dateIdentified: '2026-05-24',
    status: 'Open'
  },
  {
    id: 'fup-6',
    courseId: 'course-1',
    lectureId: 'lec-104',
    lectureTitle: 'Session 4: AI Ecosystem, Agents & the Future of Work',
    description: 'Share the guest speaker\'s agent framework implementation slides and Mindspan Labs technical reference document on Canvas.',
    dateIdentified: '2026-06-07',
    status: 'Open'
  },
  {
    id: 'fup-7',
    courseId: 'course-1',
    lectureId: 'lec-104',
    lectureTitle: 'Session 4: AI Ecosystem, Agents & the Future of Work',
    description: 'Post the build-vs-buy decision scorecard on Canvas before the project check-in period.',
    dateIdentified: '2026-06-07',
    status: 'Open'
  }
];

const DB_VERSION = 'malek-emba-genai-v1';

export const initializeDatabase = () => {
  // If the stored version doesn't match, wipe and re-seed with new data
  if (localStorage.getItem('p360_db_version') !== DB_VERSION) {
    localStorage.removeItem('p360_user');
    localStorage.removeItem('p360_courses');
    localStorage.removeItem('p360_objectives');
    localStorage.removeItem('p360_materials');
    localStorage.removeItem('p360_lectures');
    localStorage.removeItem('p360_reports');
    localStorage.removeItem('p360_followups');
    localStorage.setItem('p360_db_version', DB_VERSION);
  }

  if (!localStorage.getItem('p360_user')) {
    localStorage.setItem('p360_user', JSON.stringify(initialUser));
  }
  if (!localStorage.getItem('p360_courses')) {
    localStorage.setItem('p360_courses', JSON.stringify(initialCourses));
  }
  if (!localStorage.getItem('p360_objectives')) {
    localStorage.setItem('p360_objectives', JSON.stringify(initialCourseObjectives));
  }
  if (!localStorage.getItem('p360_materials')) {
    localStorage.setItem('p360_materials', JSON.stringify(initialCourseMaterials));
  }
  if (!localStorage.getItem('p360_lectures')) {
    localStorage.setItem('p360_lectures', JSON.stringify(initialLectures));
  }
  if (!localStorage.getItem('p360_reports')) {
    localStorage.setItem('p360_reports', JSON.stringify(initialLectureReports));
  }
  if (!localStorage.getItem('p360_followups')) {
    localStorage.setItem('p360_followups', JSON.stringify(initialFollowUps));
  }
};

export const getDB = () => {
  initializeDatabase();
  return {
    user: JSON.parse(localStorage.getItem('p360_user') || 'null') as User | null,
    courses: JSON.parse(localStorage.getItem('p360_courses') || '[]') as Course[],
    objectives: JSON.parse(localStorage.getItem('p360_objectives') || '[]') as CourseObjective[],
    materials: JSON.parse(localStorage.getItem('p360_materials') || '[]') as CourseMaterial[],
    lectures: JSON.parse(localStorage.getItem('p360_lectures') || '[]') as Lecture[],
    reports: JSON.parse(localStorage.getItem('p360_reports') || '[]') as LectureReport[],
    followUps: JSON.parse(localStorage.getItem('p360_followups') || '[]') as FollowUp[]
  };
};

export const saveDB = (db: {
  user: User | null;
  courses: Course[];
  objectives: CourseObjective[];
  materials: CourseMaterial[];
  lectures: Lecture[];
  reports: LectureReport[];
  followUps: FollowUp[];
}) => {
  localStorage.setItem('p360_user', JSON.stringify(db.user));
  localStorage.setItem('p360_courses', JSON.stringify(db.courses));
  localStorage.setItem('p360_objectives', JSON.stringify(db.objectives));
  localStorage.setItem('p360_materials', JSON.stringify(db.materials));
  localStorage.setItem('p360_lectures', JSON.stringify(db.lectures));
  localStorage.setItem('p360_reports', JSON.stringify(db.reports));
  localStorage.setItem('p360_followups', JSON.stringify(db.followUps));
};

export const resetDatabase = () => {
  localStorage.removeItem('p360_user');
  localStorage.removeItem('p360_courses');
  localStorage.removeItem('p360_objectives');
  localStorage.removeItem('p360_materials');
  localStorage.removeItem('p360_lectures');
  localStorage.removeItem('p360_reports');
  localStorage.removeItem('p360_followups');
  initializeDatabase();
};
