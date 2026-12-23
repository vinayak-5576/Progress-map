/**
 * Single editable content file for the Guidance and Timeline reference pages.
 * To add future guidance, simply append a new section object to `guidanceSections`.
 */

export type GuidanceBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'callout'; label: string; text: string }
  | { type: 'list'; ordered?: boolean; items: Array<{ lead?: string; text: string }> }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'links'; items: Array<{ label: string; url: string }> }
  | { type: 'phase4Flowchart' }
  | { type: 'continuousLearningFlowchart' };

export interface GuidanceSubSection {
  id: string;
  title: string;
  blocks: GuidanceBlock[];
}

export interface GuidanceSection {
  id: string;
  number: string;
  title: string;
  blocks?: GuidanceBlock[];
  subsections?: GuidanceSubSection[];
}

export interface TimelinePhaseRow {
  period: string;
  focus: string;
  whatToDo: string;
}

export interface WeeklySplitRow {
  area: string;
  share: number;
}

export const guidanceIntro =
  'Practical principles for building portfolio-worthy software with AI, proving ownership in interviews, and choosing what to focus on.';

export const guidanceSections: GuidanceSection[] = [
  {
    id: 'what-does-a-project-prove',
    number: '1',
    title: 'What does a project prove when AI can build it?',
    blocks: [
      {
        type: 'paragraph',
        text: 'A polished demo shows what the software does. A recruiter still needs to understand what **you** can do. Your strongest evidence is a decision you made, a failure you investigated and a result you can reproduce.',
      },
      {
        type: 'paragraph',
        text: 'Employers test this differently. GoStudio’s internship application asks what went wrong in an AI-assisted build and what the applicant would change. Box has asked university candidates to extend a take-home project live. Anthropic’s candidate guidance generally requires independent assessment work unless AI is explicitly allowed. Practise both ways and check the rules for each round.',
      },
      {
        type: 'links',
        items: [
          {
            label: 'GoStudio',
            url: 'https://www.gostudio.ai/careers/product-engineering-intern',
          },
          {
            label: 'Box hiring case study',
            url: 'https://coderpad.io/case-study/how-box-found-stronger-hiring-signals-with-coderpad-and-ai/',
          },
          {
            label: 'Anthropic',
            url: 'https://www.anthropic.com/candidate-ai-guidance',
          },
        ],
      },
    ],
  },
  {
    id: 'generate-whole-app-and-learn-later',
    number: '2',
    title: 'Can I generate the whole app and learn the architecture later?',
    blocks: [
      {
        type: 'paragraph',
        text: 'Yes, you can start with an AI-generated prototype. Studying its architecture may get you to Level 2. Find out how much you understand by changing a requirement and seeing whether you can predict what breaks.',
      },
      {
        type: 'table',
        headers: ['Level', 'What I can do'],
        rows: [
          ['1 · Familiarity', 'Explain who uses the app and what it does.'],
          ['2 · Architecture', 'Draw the components and explain how data moves between them.'],
          ['3 · Implementation', 'Trace a real input through the important functions and predict the output.'],
          ['4 · Modification', 'Change a feature independently and verify the result.'],
          ['5 · Engineering judgment', 'Diagnose a failure, compare alternatives and defend a redesign.'],
        ],
      },
      {
        type: 'callout',
        label: 'Target Ownership',
        text: '**Aim for Levels 4–5 in the parts you claim to own.** For the rest, understand how they fit together and be clear about who built them.',
      },
    ],
  },
  {
    id: 'learning-and-resume-projects',
    number: '3',
    title: 'Learning projects and résumé projects',
    blocks: [
      {
        type: 'table',
        headers: ['', 'Learning project', 'Résumé project'],
        rows: [
          ['Purpose', 'Learn one skill from the ground up.', 'Show you can solve a meaningful problem.'],
          ['Scope', 'One small, repeatable exercise.', 'A complete feature or system with a technical challenge.'],
          ['Your work', 'Write the first version, debug it and repeat it with a change.', 'Own the design, important logic, validation and trade-offs.'],
          ['AI’s role', 'Hints, explanations and review after your attempt.', 'Generate useful portions, propose alternatives and help investigate failures.'],
          ['Example', 'Write an API that saves an expense.', 'Make retries safe and prove that one purchase is recorded only once.'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Do both in parallel. When the larger project exposes a gap, isolate that skill in a small exercise, then bring what you learned back into the project.',
      },
    ],
  },
  {
    id: 'how-to-build-with-ai',
    number: '4',
    title: 'How to build a project with AI',
    subsections: [
      {
        id: 'phase-1',
        title: 'Phase 1 · Identify a meaningful problem',
        blocks: [
          {
            type: 'paragraph',
            text: 'Who faces it? How do they handle it today? What goes wrong? Pick one technical challenge and define what success looks like before generating code.',
          },
          {
            type: 'callout',
            label: 'Example',
            text: 'A user taps “Save expense” twice after a slow response. Both requests reach the server. The balance should change only once.',
          },
        ],
      },
      {
        id: 'phase-2',
        title: 'Phase 2 · Research and design',
        blocks: [
          {
            type: 'paragraph',
            text: 'Look at existing solutions. Sketch the input, API, business logic, storage and result. Decide what must always be true. Compare two approaches and ask AI to challenge your assumptions.',
          },
          {
            type: 'callout',
            label: 'Example',
            text: 'Disabling the button helps with double taps. A network retry can still reach the server. How would the server recognise that both requests refer to the same purchase? How would it distinguish two genuine purchases of the same amount?',
          },
        ],
      },
      {
        id: 'phase-3',
        title: 'Phase 3 · Decide what to implement yourself',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              {
                lead: 'Practise independently',
                text: 'Git, your first API endpoint, SQL queries, core algorithms and a small version of the most important logic.',
              },
              {
                lead: 'Collaborate with AI',
                text: 'Explore architecture, integrations, model pipelines, debugging and deployment. Trace the critical code yourself.',
              },
              {
                lead: 'Delegate when useful',
                text: 'Repetitive UI work, boilerplate, documentation formatting and extra test cases.',
              },
              {
                lead: 'Keep responsibility for',
                text: 'Expected behaviour, technical decisions, checking results and every claim on your résumé.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'There is no ideal percentage of hand-written code. When the purpose of an exercise is to learn SQL, write the query yourself. When you’re testing duplicate handling, AI can draft the surrounding form.',
          },
        ],
      },
      {
        id: 'phase-4',
        title: 'Phase 4 · Build one feature at a time',
        blocks: [
          { type: 'phase4Flowchart' },
          {
            type: 'callout',
            label: 'After each change, ask',
            text: 'What changed? How does it work internally? Why this approach? What else could work? Where can it fail? How do I know it works?',
          },
          {
            type: 'callout',
            label: 'Example prompt',
            text: '“Work only on duplicate submissions. Explain your proposed change and its trade-offs first. Keep the API response format intact. Show me the changed files and how to test a retry and two separate purchases.”',
          },
        ],
      },
      {
        id: 'phase-5',
        title: 'Phase 5 · Validate, improve and change it independently',
        blocks: [
          {
            type: 'paragraph',
            text: 'Test an ordinary case, a boundary case and a failure. Inspect the stored data. For the expense example, retry the same request, send two simultaneous copies, then submit two genuine purchases of equal value. Expect one record in each duplicate scenario and two in the last.',
          },
          {
            type: 'paragraph',
            text: 'Measure before and after an improvement under the same conditions. If an API takes 800 ms, find out where the time goes before adding caching. Save the input, observed result, cause, fix and retest.',
          },
          {
            type: 'callout',
            label: 'Final exercise',
            text: 'Turn off the agent. Modify one requirement, diagnose an error or rewrite a core function. Explain your change and demonstrate that earlier behaviour still works.',
          },
        ],
      },
    ],
  },
  {
    id: 'hassans-approach',
    number: '5',
    title: 'Learning Software Development in the AI Era (Hassan Aziz)',
    blocks: [
      {
        type: 'paragraph',
        text: 'Based on Hassan Aziz — How I Would Learn to Code in 2026. Rather than avoiding AI or delegating blindly, treat every generated feature as an entry point to learn architecture, debugging, and engineering trade-offs.',
      },
    ],
    subsections: [
      {
        id: 'hassan-why-engineering-matters',
        title: '5.1 Why engineering knowledge still matters',
        blocks: [
          {
            type: 'paragraph',
            text: 'AI can generate entire applications, but building reliable, maintainable, secure and efficient software requires engineering knowledge.',
          },
          {
            type: 'paragraph',
            text: 'Beginners traditionally learn through mistakes, debugging and experimentation. Excessive delegation to AI can remove these learning opportunities. The challenge is learning effectively while using AI.',
          },
        ],
      },
      {
        id: 'hassan-senior-vs-junior',
        title: '5.2 Senior vs Junior Developers Using AI',
        blocks: [
          {
            type: 'paragraph',
            text: 'Experienced developers can often spot unnecessary complexity, poor architecture, security risks and bottlenecks in generated code. AI amplifies existing engineering knowledge — as a student, deliberately practise that judgment.',
          },
          {
            type: 'table',
            headers: ['Senior Developer', 'Inexperienced Junior Developer'],
            rows: [
              ['Understands architecture', 'Depends on generated architecture'],
              ['Specifies technical constraints', 'Gives vague instructions'],
              ['Anticipates edge cases', 'Discovers issues after implementation'],
              ['Evaluates generated solutions', 'Accepts generated solutions blindly'],
              ['Uses AI to accelerate execution', 'Risks becoming dependent on AI'],
            ],
          },
          {
            type: 'subheading',
            text: 'Example of prompt quality',
          },
          {
            type: 'callout',
            label: 'Basic prompt',
            text: '“Build a backend for my application.”',
          },
          {
            type: 'callout',
            label: 'Engineering-oriented prompt',
            text: '“Design a FastAPI backend using PostgreSQL. Explain the database schema, relationships, validation requirements, concurrency considerations and potential failure cases before implementing it.”',
          },
          {
            type: 'paragraph',
            text: 'Better engineering knowledge enables better instructions.',
          },
        ],
      },
      {
        id: 'hassan-continuous-learning-loop',
        title: '5.3 The Continuous Learning Loop',
        blocks: [
          {
            type: 'paragraph',
            text: 'Follow this process for every significant feature. Predict what a snippet does before asking AI to explain it, and if you recognise the explanation but freeze when the input changes, repeat the exercise on a smaller example.',
          },
          { type: 'continuousLearningFlowchart' },
          {
            type: 'subheading',
            text: 'Maintain a mental map of the codebase as it grows',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              { text: 'Where each feature is implemented.' },
              { text: 'How different files communicate.' },
              { text: 'How data flows through the application.' },
              { text: 'Why particular technologies were selected.' },
              { text: 'Where failures are likely to occur.' },
            ],
          },
        ],
      },
      {
        id: 'hassan-case-study-phantom-editor',
        title: '5.4 Case Study — Phantom Editor',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hassan built an automated video editor containing approximately 19,000 lines of AI-generated code. His learning came from continuously questioning generated implementations and investigating unfamiliar concepts across four domains:',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              { text: 'Video and audio processing' },
              { text: 'FFmpeg' },
              { text: 'Browser automation' },
              { text: 'Social media APIs' },
            ],
          },
          {
            type: 'subheading',
            text: 'Performance optimisation example',
          },
          {
            type: 'callout',
            label: 'Problem',
            text: 'Video encoding was taking too long — giving Hassan a concrete reason to investigate the pipeline, question suggested changes, and learn how the system worked.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              { text: 'Ask AI to analyse the bottleneck and propose improvements.' },
              { text: 'Understand every recommendation and its internal working.' },
              { text: 'Direct AI to implement the selected improvements.' },
              { text: 'Retest and verify performance improvements.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Apply this methodology whenever encountering technical limitations in a project.',
          },
        ],
      },
      {
        id: 'hassan-what-to-prioritise',
        title: '5.5 What to prioritise while learning',
        blocks: [
          {
            type: 'paragraph',
            text: 'Spend less time memorising syntax and more time tracing behaviour and engineering fundamentals.',
          },
          {
            type: 'subheading',
            text: 'Reduce time spent on',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              { text: 'Memorising syntax and language-specific quirks' },
              { text: 'Repetitive boilerplate' },
              { text: 'Blindly following tutorials' },
              { text: 'Building identical tutorial clones' },
              { text: 'Memorising generated documentation' },
            ],
          },
          {
            type: 'subheading',
            text: 'Develop expertise in',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              { text: 'Software architecture' },
              { text: 'System design' },
              { text: 'Codebase organisation' },
              { text: 'Database design' },
              { text: 'Performance optimisation' },
              { text: 'Debugging and root-cause analysis' },
              { text: 'Security fundamentals' },
              { text: 'Testing and validation' },
              { text: 'Technical decision-making' },
              { text: 'Understanding engineering trade-offs' },
            ],
          },
        ],
      },
      {
        id: 'hassan-personal-learning-principle',
        title: '5.6 Personal learning principle',
        blocks: [
          {
            type: 'paragraph',
            text: 'Use AI to accelerate implementation while actively developing independent engineering competence. For every important generated feature, ask:',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              { text: 'What does this code do?' },
              { text: 'How does it work internally?' },
              { text: 'Why was this approach chosen?' },
              { text: 'What alternatives exist?' },
              { text: 'What could go wrong?' },
              { text: 'How can I improve it?' },
              { text: 'Can I independently modify it?' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Continue practising independent programming, particularly DSA, core development concepts and debugging.',
          },
          {
            type: 'links',
            items: [
              {
                label: 'Hassan Aziz — Full Video',
                url: 'https://www.youtube.com/watch?v=GloEbjj45Oo',
              },
              {
                label: 'Phantom Editor example',
                url: 'https://youtu.be/GloEbjj45Oo?t=346',
              },
              {
                label: 'Investigating slow encoding',
                url: 'https://youtu.be/GloEbjj45Oo?t=576',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'what-to-build-2026-27',
    number: '6',
    title: 'What should I build in 2026–27?',
    blocks: [
      {
        type: 'paragraph',
        text: 'Choose one central problem that fits the role you want to explore. A familiar app can work well if you can demonstrate a failure, a decision and a measurable improvement.',
      },
      {
        type: 'table',
        headers: ['Project idea', 'Engineering question to answer'],
        rows: [
          ['Collaborative editor', 'Do simultaneous edits converge after a user reconnects?'],
          ['Placement readiness analyser', 'Can it justify a skill-gap claim and admit when evidence is missing?'],
          ['Pull-request preview environments', 'What removes unused resources if a deployment fails?'],
          ['Transaction dashboard', 'Can the pipeline handle duplicates and messy timestamps without distorting totals?'],
          ['Payment event processor', 'Can a repeated event trigger a second refund after a restart?'],
        ],
      },
      {
        type: 'paragraph',
        text: 'A useful campus tool, a developer utility or a focused open-source fix also works. Pick a challenge whose result you can test. Treat video timelines as estimates. Budget time for investigation and independent practice.',
      },
      {
        type: 'links',
        items: [
          {
            label: 'Role-specific project examples',
            url: 'https://youtu.be/piCP0mMzQco',
          },
        ],
      },
    ],
  },
  {
    id: 'how-recruiters-evaluate',
    number: '7',
    title: 'How recruiters can evaluate my contribution',
    blocks: [
      {
        type: 'callout',
        label: 'Stage 1 · Résumé screening',
        text: 'State what you personally did, the technical difficulty and the evidence. Link a runnable repository or demo. Use a claim like “Tested concurrent retries and verified that each purchase created one record” only after running that test.',
      },
      {
        type: 'callout',
        label: 'Stage 2 · Project discussion',
        text: 'Expect questions about your role, architecture, alternatives, hardest bug, AI’s contribution and limitations. Prepare one real decision and one failure you can explain from memory. Identify the work done by teammates and by AI.',
      },
      {
        type: 'callout',
        label: 'Stage 3 · Technical verification',
        text: 'An interviewer may ask you to trace a request, write a query, diagnose a bug or change a requirement. Practise answering “What if the server restarts between the first request and the retry?” Then show where the code would need to change.',
      },
    ],
  },
  {
    id: 'which-role-to-prepare-for',
    number: '8',
    title: 'Which role should I prepare for?',
    blocks: [
      {
        type: 'callout',
        label: 'Working direction',
        text: 'Start with general SDE preparation, go deeper in Python backend development and explore applied AI/ML through one evaluation exercise. Revisit the choice after you’ve tried the work.',
      },
      {
        type: 'table',
        headers: ['Role', 'What to practise'],
        rows: [
          ['Software developer', 'DSA, problem-solving, reading unfamiliar code and testing changes.'],
          ['Backend developer', 'Python, HTTP, APIs, SQL, transactions, concurrency and reliability.'],
          ['Full-stack developer', 'HTML, CSS, JavaScript, UI state and connecting the browser to APIs.'],
          ['AI/ML engineer', 'Data preparation, statistics, baseline models, leakage and error analysis.'],
          ['AI application engineer', 'Model APIs, retrieval, tool use, grounded answers, latency and evaluation.'],
          ['Data engineer', 'SQL, data modelling, repeatable pipelines and data quality checks.'],
          ['DevOps engineer', 'Linux, networking, containers, automated deployment, monitoring and recovery.'],
        ],
      },
    ],
  },
];

export const timelineConfig = {
  targetHeadline:
    'Aim to be interview-ready by **30 June 2027**. August is an estimated start for internship drives. Apply whenever eligible openings appear.',
  schedule: [
    {
      period: 'Dec 2026 – Jan 2027',
      focus: 'Exams and continuity',
      whatToDo:
        'Prioritise semester exams. Keep two short Python DSA revision sessions when possible.',
    },
    {
      period: 'Feb – Mar 2027',
      focus: 'Independent development',
      whatToDo:
        'Continue DSA. Learn Git, HTTP, FastAPI, SQL and basic JavaScript. Build a small feature, test it and fix it yourself. Prepare a first résumé.',
    },
    {
      period: 'Apr – May 2027',
      focus: 'One substantial project',
      whatToDo:
        'Follow the five phases in Guidance. Record a baseline, a failure, an improvement and an independent change. Start mixed timed assessments.',
    },
    {
      period: 'Jun – Jul 2027',
      focus: 'Interview practice',
      whatToDo:
        'Have the résumé and project evidence ready by June end. Use July for mock interviews, timed coding, live project changes and OS, DBMS, OOP and networking revision.',
    },
    {
      period: 'Aug 2027 onward',
      focus: 'Drives and follow-up',
      whatToDo:
        'Track deadlines and applications. Use each round to identify one weakness to practise. Keep examples of work you can discuss at final placements.',
    },
  ] as TimelinePhaseRow[],
  weeklySplitTitle: 'Suggested weekly split after exams',
  weeklySplit: [
    { area: 'Python DSA and problem-solving', share: 45 },
    { area: 'Development fundamentals', share: 25 },
    { area: 'AI-assisted project work', share: 20 },
    { area: 'CS fundamentals and interview practice', share: 10 },
  ] as WeeklySplitRow[],
  weeklySplitNote:
    'Use AI tools inside development and project sessions. During exam weeks, reduce the workload. Each Sunday, choose one DSA topic, one development skill and one project outcome for the coming week.',
};
