# 10 Questions to Understand Any Repository with Copilot

Use these questions to investigate an unfamiliar codebase before changing it. Copilot is a conversational guide, not a substitute for reading the code: ask for paths and function names, follow up when an answer is unclear, and check important claims against the actual source.

## Your 10-minute investigation

1. Open the intended local repository in the GitHub Copilot App. If you cannot access it, pair with a participant who can or follow the instructor's shared screen.
2. Choose **two or three** questions below that interest you; you do not need to use all ten. Replace any `[placeholder]` with a feature, function, or action from the repository. For Mona Bank, try `Support case search`, `filterIssues`, or `typing in the Support search field`.
3. Keep the conversation **read-only**. Ask at least one focused follow-up, such as “Where is that function called?” or “Which line supports that claim?”
4. Open at least one referenced source file and verify a claim yourself. Note anything you could not verify or that Copilot got wrong.
5. Prepare to share one useful discovery and how you checked it.

## Pick your questions

### 1. Purpose and capabilities

```text
I'm new to this repository. In plain language, what does this application or project do, who is it for, and what are its main capabilities? Cite the files that support your answer, and distinguish verified facts from assumptions. Do not modify files.
```

### 2. Languages, frameworks, and dependencies

```text
What programming languages, frameworks, and important dependencies does this repository use? Where are they declared or used, and which commands help me run or test the project? Cite the relevant files. Do not modify files.
```

### 3. Application entry point

```text
Where does this application start, and what happens from the entry point until its main functionality is available? Reference the actual files and function names in order, and identify any uncertainty. Do not modify files.
```

### 4. Architecture and folder structure

```text
Create a concise map of the most important directories and files in this repository. Explain their responsibilities and how they connect, using actual paths. Focus on the pieces a new contributor should understand first. Do not modify files.
```

### 5. Data flow through a feature

```text
Trace [feature] from its original data source through the relevant functions and components to the behavior a user sees. Cite actual files, definitions, and call sites, and identify anything you cannot verify. Do not modify files.
```

*Mona Bank example:* Replace `[feature]` with `Support case search`.

### 6. Function definitions and callers

```text
Explain [function] for a developer who is new to this code. Where is it defined, what inputs does it receive, what does it return, and where is it called? Reference the relevant source and explain how to verify your answer. Do not modify files.
```

*Mona Bank example:* Replace `[function]` with `filterIssues`.

### 7. User interactions and state

```text
What happens when a user performs [user action]? Trace the input or event through any state changes, functions, and resulting behavior. Cite the files and code that support the explanation. Do not modify files.
```

*Mona Bank example:* Replace `[user action]` with `typing in the Support search field`.

### 8. Testing structure and coverage

```text
Where are the tests for [feature or module], how can I run them, and what behavior do they verify? Identify meaningful gaps in the existing tests without claiming that untested behavior is broken. Cite the test and source files. Do not modify files.
```

### 9. Component or module dependencies

```text
What other components or modules does [component or module] depend on, and where is it used? Explain the most important relationships using imports and call sites as evidence. Note any relationships you could not verify. Do not modify files.
```

### 10. Knowledge gaps and next investigations

```text
Based on what we have verified so far, what are the three most useful questions to investigate next about [feature or repository]? Explain why each matters, identify relevant starting files, and separate known facts from uncertainty. Do not modify files.
```

## Reflection

- **Which prompt was most useful?** ______________________________________
- **What did you learn about the repository?** _____________________________
- **How did you verify Copilot's answer?** _________________________________
- **What would you investigate next?** ____________________________________
