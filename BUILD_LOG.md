## Task 1 — creating CLAUDE.md
Brief: Created initial repo structure and wrote CLAUDE.md for an algebra quiz app for middle school students.
What Claude proposed: Standard full-stack scaffold with guidance on architecture and project rules.
What I changed before approving: I simplified the CLAUDE.md to focus more on learning goals and kept instructions beginner-friendly.
Verification: Checked that the repo runs locally and CLAUDE.md clearly explains app purpose and structure.
One thing I learned: A good CLAUDE.md early on reduces confusion and keeps future AI-generated code consistent.

## Task 2 — app skeleton
Brief: Set up a basic backend server and a minimal homepage UI.
What Claude proposed: A full starter structure with routes and a basic frontend page.
What I changed before approving: Removed redundant code that wasn’t needed for the initial prototype.
Verification: Opened the app in the browser and confirmed the homepage loaded without errors.
One thing I learned: Getting a minimal working shell early makes debugging later features much easier.

## Task 3 — data model
Brief: Define structure for algebra quiz questions.
What Claude proposed: A structured schema with fields for questions, choices, and answers.
What I changed before approving: Simplified fields to only include what was necessary for a beginner-level quiz.
Verification: Printed sample questions and confirmed they matched the expected format.
One thing I learned: Keeping data models simple at the start prevents unnecessary complexity later.

## Task 4 — question bank
Brief: Add a set of 7th–8th grade algebra questions to use in quizzes.
What Claude proposed: A mixed-difficulty question set with structured formatting.
What I changed before approving: Adjusted wording of some questions to match middle school readability.
Verification: Loaded questions in the app and confirmed variety and correctness.
One thing I learned: Quality of content matters as much as code structure in educational apps.

## Task 5 — quiz generation
Brief: Build backend endpoint to return random quiz questions.
What Claude proposed: A random sampling function with structured API response.
What I changed before approving: Ensured the output format stayed consistent with the frontend.
Verification: Called the endpoint and confirmed it returned valid JSON quiz sets.
One thing I learned: API consistency is critical to frontend logic.

## Task 6 — UI flow
Brief: Create frontend flow for displaying questions and capturing answers.
What Claude proposed: A step-by-step UI flow with navigation between questions.
What I changed before approving: Simplified transitions to avoid unnecessary complexity in UI state handling.
Verification: Ran a full quiz session and confirmed questions progressed correctly with user input.
One thing I learned: Simple state management is more reliable than over-engineered UI logic early on.

## AI Workflow
I mostly utilized Claude for majority of the code, particularly for writing majority of the codebase with the exception of a few tests I wrote manually, as Claude had the best understanding of how to go about prioritizing certain parts of the codebase in order to ensure that the code would be wholly functional. However, for polishing, I was able to use the copilot on the VSCode platform, as it quickly caught syntax errors and ensured that minor changes in the program would be caught prior to running the code, the ensure that there are no errors. I switched tools mid task when I was working through the design brief, as I found that GPT provided a much better overall design brief than Claude did, as I was able to make it more specific and thorough with GPT and ensure that there were no gaps that could potentially confuse Claude as I was working through the program.

## Reflection
The workflow overall worked much, much faster than I did, and much more accurately than I could have. Realistically, it would have taken me at least 5 hours to complete this project, with majority of the time likely being devoted to basic research on syntax and functions, and multiple iterations of the documentation in order to understand exactly how to apply different programming languages. This was all repetitive work that Claude could easily accomplish within a few seconds. Shipping all the code hardly took half the time it would have taken me, and by the time it was done, it was polished and fully clean of any potential errors, dead code, or redundancy. However, there were instances where I had to override Claude. This was mostly when Claude would often want to rewrite existing tests or code to ensure that the given specifications were met. This was not what I intended to do in order to make the functionalities work, as  ideally there would be new code written in order to meet the qualifications instead of rewriting previous pieces of code. I knew that this was the standard when writing code, which Claude might not have been used to as a result of its training data or other causes. This project also revealed that I didn't have a particularly wide depth of knowledge when it came to developing the app. While I had a general understanding of what languages to use and how to carry the general functionalities out, I didn't have the specific syntax or understanding of niche functionality that was necessary to construct the app in the way I desired. This was mainly what Claude was helpful for, as I did not have to go through hours of research to construct the app in the language and way I desired. I will bring this workflow into my internship by ensuring that my own knowledge of the programming structure and syntax is fully stable, while using AI tools to fill in any gaps I have to deliver quality products to my managers and mentors. 