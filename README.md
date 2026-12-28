# LineByLine

**You question the repo, it questions you.**

LineByLine is a web app for college students. It helps you understand your own project code and practise for vivas and interviews.

> **Status:** Planning stage. The features below are what I plan to build. They are not ready yet.

## The problem

Many of us build projects but get stuck when someone asks how they work. Some code may come from a tutorial, a teammate or an AI tool. Common question banks don't help much, because they know nothing about your project.

## The solution

LineByLine reads your own project and helps you in two ways: it answers your questions about the code, and it asks you questions about it.

You paste the link of a public GitHub repository. You can also upload your project report. Then you pick a mode.

**Explore mode: you ask.**
Ask something like "Where is login handled?" The app answers and shows the file and line numbers, so you can check it yourself.

**Viva mode: the app asks.**
It asks questions about your code, listens to your answer, asks follow-up questions and gives a score. At the end, it lists the topics you should revise.

You will type your answers at first. Spoken answers will come later.

## How it works

1. The app reads your Python files.
2. It cuts the code into small pieces, such as functions and classes.
3. It turns each piece into a list of numbers that captures its meaning. This is called an *embedding*.
4. When there is a question, it finds the pieces that match, using both meaning and keywords.
5. It gives only those pieces to an AI model and asks it to answer from them.

This method is called **RAG** (retrieval-augmented generation). In simple words: find first, then answer.

## Workflow

```mermaid
flowchart TD
    A[Paste GitHub link] --> B{Public, Python and within limits?}
    B -- No --> C[Show a clear message]
    B -- Yes --> D[Read and split the code]
    D --> E[Create embeddings and store them]
    E --> F{Choose a mode}
    F -- Explore --> G[You ask a question]
    G --> H[Answer with file and line numbers]
    F -- Viva --> I[App asks a question]
    I --> J[You type an answer]
    J --> K[Follow-up questions and score]
    K --> L[Topics to revise]
```

## Tech stack

| Tool | What it does here |
| --- | --- |
| React | Builds the screens you see |
| FastAPI | Runs the server |
| Tree-sitter | Finds functions and classes in the code |
| PostgreSQL with pgvector | Stores the code pieces and searches them |
| Language model API | Writes answers and viva questions |

## Limitations

- Public repositories only
- Python code only
- Up to 100 Python files and 20 MB in total
- Typed answers only at first
- AI answers can be wrong, so check the file and line shown
- The AI API has rate limits, so you may sometimes have to wait


