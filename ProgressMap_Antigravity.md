# ProgressMap · Guidance and Timeline

**Instruction for Antigravity** — Use this file as the complete replacement for the earlier proposal. Add two separate main navigation links, **Guidance** and **Timeline**, to the existing website. Use the existing page style. Both are simple reference pages. The earlier HTML preview and extra tracking features are out of scope.

Use the text below as the page copy. On Guidance, show a short list of linked section headings at the top. Keep each section in the same editable content file so future guidance can be appended easily. Render the Phase 4 diagram visually, including its retry loop, using the app’s existing UI tools. On Timeline, display the short schedule and weekly split. End the implementation there.

---

# Guidance

## 1. What does a project prove when AI can build it?

A polished demo shows what the software does. A recruiter still needs to understand what **you** can do. Your strongest evidence is a decision you made, a failure you investigated and a result you can reproduce.

Employers test this differently. GoStudio’s internship application asks what went wrong in an AI-assisted build and what the applicant would change. Box has asked university candidates to extend a take-home project live. Anthropic’s candidate guidance generally requires independent assessment work unless AI is explicitly allowed. Practise both ways and check the rules for each round.

[GoStudio](https://www.gostudio.ai/careers/product-engineering-intern) · [Box hiring case study](https://coderpad.io/case-study/how-box-found-stronger-hiring-signals-with-coderpad-and-ai/) · [Anthropic](https://www.anthropic.com/candidate-ai-guidance)

## 2. Can I generate the whole app and learn the architecture later?

Yes, you can start with an AI-generated prototype. Studying its architecture may get you to Level 2. Find out how much you understand by changing a requirement and seeing whether you can predict what breaks.

| Level | What I can do |
|---|---|
| 1 · Familiarity | Explain who uses the app and what it does. |
| 2 · Architecture | Draw the components and explain how data moves between them. |
| 3 · Implementation | Trace a real input through the important functions and predict the output. |
| 4 · Modification | Change a feature independently and verify the result. |
| 5 · Engineering judgment | Diagnose a failure, compare alternatives and defend a redesign. |

**Aim for Levels 4–5 in the parts you claim to own.** For the rest, understand how they fit together and be clear about who built them.

## 3. Learning projects and résumé projects

| | Learning project | Résumé project |
|---|---|---|
| Purpose | Learn one skill from the ground up. | Show you can solve a meaningful problem. |
| Scope | One small, repeatable exercise. | A complete feature or system with a technical challenge. |
| Your work | Write the first version, debug it and repeat it with a change. | Own the design, important logic, validation and trade-offs. |
| AI’s role | Hints, explanations and review after your attempt. | Generate useful portions, propose alternatives and help investigate failures. |
| Example | Write an API that saves an expense. | Make retries safe and prove that one purchase is recorded only once. |

Do both in parallel. When the larger project exposes a gap, isolate that skill in a small exercise, then bring what you learned back into the project.

## 4. How to build a project with AI

### Phase 1 · Identify a meaningful problem

Who faces it? How do they handle it today? What goes wrong? Pick one technical challenge and define what success looks like before generating code.

**Example** — A user taps “Save expense” twice after a slow response. Both requests reach the server. The balance should change only once.

### Phase 2 · Research and design

Look at existing solutions. Sketch the input, API, business logic, storage and result. Decide what must always be true. Compare two approaches and ask AI to challenge your assumptions.

**Example** — Disabling the button helps with double taps. A network retry can still reach the server. How would the server recognise that both requests refer to the same purchase? How would it distinguish two genuine purchases of the same amount?

### Phase 3 · Decide what to implement yourself

- **Practise independently** — Git, your first API endpoint, SQL queries, core algorithms and a small version of the most important logic.
- **Collaborate with AI** — Explore architecture, integrations, model pipelines, debugging and deployment. Trace the critical code yourself.
- **Delegate when useful** — Repetitive UI work, boilerplate, documentation formatting and extra test cases.
- **Keep responsibility for** — Expected behaviour, technical decisions, checking results and every claim on your résumé.

There is no ideal percentage of hand-written code. When the purpose of an exercise is to learn SQL, write the query yourself. When you’re testing duplicate handling, AI can draft the surrounding form.

### Phase 4 · Build one feature at a time

```mermaid
flowchart TD
    A["Choose one feature"] --> B["Define expected behaviour"]
    B --> C["Plan the change"]
    C --> D["Implement with AI where useful"]
    D --> E["Read the important changes"]
    E --> F["Run your own tests"]
    F --> G{"Does it work as expected?"}
    G -->|No| H["Isolate the failure and fix it"]
    H --> E
    G -->|Yes| I["Commit the verified change"]
    I --> J["Choose the next feature"]
```

**After each change, ask** — What changed? How does it work internally? Why this approach? What else could work? Where can it fail? How do I know it works?

**Example prompt** — “Work only on duplicate submissions. Explain your proposed change and its trade-offs first. Keep the API response format intact. Show me the changed files and how to test a retry and two separate purchases.”

### Phase 5 · Validate, improve and change it independently

Test an ordinary case, a boundary case and a failure. Inspect the stored data. For the expense example, retry the same request, send two simultaneous copies, then submit two genuine purchases of equal value. Expect one record in each duplicate scenario and two in the last.

Measure before and after an improvement under the same conditions. If an API takes 800 ms, find out where the time goes before adding caching. Save the input, observed result, cause, fix and retest.

**Final exercise** — Turn off the agent. Modify one requirement, diagnose an error or rewrite a core function. Explain your change and demonstrate that earlier behaviour still works.

## 5. What to take from Hassan’s approach

Hassan’s video-editor example is useful because of what happened after generation. Slow encoding gave him a concrete reason to investigate the pipeline, question suggested changes and learn how the system worked.

Experienced developers can often spot unnecessary complexity, poor architecture, security risks and bottlenecks in generated code. As a student, deliberately practise that judgment.

1. Predict what a snippet does before asking AI to explain it.
2. Ask why the implementation works and where it could fail.
3. Change one input or assumption and run it.
4. Close the explanation and try a small variation independently.

Spend less time memorising syntax and more time tracing behaviour. If you recognise the explanation but freeze when the input changes, repeat the exercise on a smaller example.

[Hassan’s project example](https://youtu.be/GloEbjj45Oo?t=346) · [Investigating slow encoding](https://youtu.be/GloEbjj45Oo?t=576)

## 6. What should I build in 2026–27?

Choose one central problem that fits the role you want to explore. A familiar app can work well if you can demonstrate a failure, a decision and a measurable improvement.

| Project idea | Engineering question to answer |
|---|---|
| Collaborative editor | Do simultaneous edits converge after a user reconnects? |
| Placement readiness analyser | Can it justify a skill-gap claim and admit when evidence is missing? |
| Pull-request preview environments | What removes unused resources if a deployment fails? |
| Transaction dashboard | Can the pipeline handle duplicates and messy timestamps without distorting totals? |
| Payment event processor | Can a repeated event trigger a second refund after a restart? |

A useful campus tool, a developer utility or a focused open-source fix also works. Pick a challenge whose result you can test. Treat video timelines as estimates. Budget time for investigation and independent practice.

[Role-specific project examples](https://youtu.be/piCP0mMzQco)

## 7. How recruiters can evaluate my contribution

**Stage 1 · Résumé screening**  
State what you personally did, the technical difficulty and the evidence. Link a runnable repository or demo. Use a claim like “Tested concurrent retries and verified that each purchase created one record” only after running that test.

**Stage 2 · Project discussion**  
Expect questions about your role, architecture, alternatives, hardest bug, AI’s contribution and limitations. Prepare one real decision and one failure you can explain from memory. Identify the work done by teammates and by AI.

**Stage 3 · Technical verification**  
An interviewer may ask you to trace a request, write a query, diagnose a bug or change a requirement. Practise answering “What if the server restarts between the first request and the retry?” Then show where the code would need to change.

## 8. Which role should I prepare for?

**Working direction** — Start with general SDE preparation, go deeper in Python backend development and explore applied AI/ML through one evaluation exercise. Revisit the choice after you’ve tried the work.

| Role | What to practise |
|---|---|
| Software developer | DSA, problem-solving, reading unfamiliar code and testing changes. |
| Backend developer | Python, HTTP, APIs, SQL, transactions, concurrency and reliability. |
| Full-stack developer | HTML, CSS, JavaScript, UI state and connecting the browser to APIs. |
| AI/ML engineer | Data preparation, statistics, baseline models, leakage and error analysis. |
| AI application engineer | Model APIs, retrieval, tool use, grounded answers, latency and evaluation. |
| Data engineer | SQL, data modelling, repeatable pipelines and data quality checks. |
| DevOps engineer | Linux, networking, containers, automated deployment, monitoring and recovery. |

---

# Timeline

Aim to be interview-ready by **30 June 2027**. August is an estimated start for internship drives. Apply whenever eligible openings appear.

| Period | Focus | What to do |
|---|---|---|
| Dec 2026 – Jan 2027 | Exams and continuity | Prioritise semester exams. Keep two short Python DSA revision sessions when possible. |
| Feb – Mar 2027 | Independent development | Continue DSA. Learn Git, HTTP, FastAPI, SQL and basic JavaScript. Build a small feature, test it and fix it yourself. Prepare a first résumé. |
| Apr – May 2027 | One substantial project | Follow the five phases in Guidance. Record a baseline, a failure, an improvement and an independent change. Start mixed timed assessments. |
| Jun – Jul 2027 | Interview practice | Have the résumé and project evidence ready by June end. Use July for mock interviews, timed coding, live project changes and OS, DBMS, OOP and networking revision. |
| Aug 2027 onward | Drives and follow-up | Track deadlines and applications. Use each round to identify one weakness to practise. Keep examples of work you can discuss at final placements. |

## Suggested weekly split after exams

| Area | Share |
|---|---:|
| Python DSA and problem-solving | 45% |
| Development fundamentals | 25% |
| AI-assisted project work | 20% |
| CS fundamentals and interview practice | 10% |

Use AI tools inside development and project sessions. During exam weeks, reduce the workload. Each Sunday, choose one DSA topic, one development skill and one project outcome for the coming week.
