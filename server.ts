import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it to your Secrets/Environment variables.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Helper function to retry API operations with exponential backoff and a fallback mechanism
async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 1000,
  fallbackFn?: () => Promise<T>
): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const isTemporary =
      error?.status === "UNAVAILABLE" ||
      error?.code === 503 ||
      (error?.message && error.message.toLowerCase().includes("503")) ||
      (error?.message && error.message.toLowerCase().includes("high demand")) ||
      (error?.message && error.message.toLowerCase().includes("resource exhausted")) ||
      error?.code === 429;

    if (isTemporary && retries > 0) {
      console.warn(`Gemini API temporary error: ${error?.message || error}. Retrying in ${delay}ms... (Remaining retries: ${retries})`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return retryWithBackoff(fn, retries - 1, delay * 2, fallbackFn);
    }

    if (fallbackFn) {
      console.warn("Retries exhausted or non-temporary error for primary model. Attempting fallback model...");
      try {
        return await fallbackFn();
      } catch (fallbackError: any) {
        console.error("Fallback call also failed:", fallbackError);
      }
    }

    throw error;
  }
}

// Resilient JSON parsing helper that handles markdown code block formatting
function cleanAndParseJSON(text: string): any {
  if (!text) return null;
  let cleaned = text.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
  }
  return JSON.parse(cleaned.trim());
}

// Wrapper for generateContent with automatic retry and model fallback to gemini-3.1-flash-lite
async function generateContentWithRetry(
  ai: GoogleGenAI,
  params: any
): Promise<any> {
  const primaryFn = () => ai.models.generateContent(params);
  const fallbackFn = () => {
    const fallbackParams = { ...params, model: "gemini-3.1-flash-lite" };
    console.log(`[Fallback] Retrying generation with fallback model: ${fallbackParams.model}`);
    return ai.models.generateContent(fallbackParams);
  };
  return retryWithBackoff(primaryFn, 3, 1000, fallbackFn);
}

// 1. Generate 10 Project Ideas
app.post("/api/generate-ideas", async (req, res) => {
  try {
    const { topic, domain, department, technology, difficulty, projectType, teamType } = req.body;
    
    const ai = getGenAI();

    const systemInstruction = `You are ProjectGen AI, an elite college project mentor, software architect, and technical trainer.
Your task is to generate EXACTLY 10 unique, practical, and highly impressive mini or final-year project ideas based on the user's inputs.

Crucial Guidelines:
1. Universal Language Support:
   - Analyze the language of the user's inputs (e.g., topic, domain).
   - If the user writes in English, Tamil, Tanglish (Tamil in English text), Hindi, Telugu, Malayalam, Kannada, Gujarati, Bengali, or any other language, you MUST generate the project titles and descriptions in that SAME language or blend naturally (e.g. for Tanglish, use simple, conversational Tanglish/Tamil-English blend that college students understand naturally).
   - Never ask the user to select their language. Detect and respond in it.
2. The 10 project ideas must be distinct from each other, representing different angles or feature sets of the topic.
3. Keep the language student-friendly, encouraging, and highly technical yet understandable.
4. Output MUST be valid JSON matching the specified schema.`;

    const prompt = `Generate 10 project ideas based on:
- Topic/Core Query: "${topic || 'Any'}"
- Domain/Category: "${domain || 'Any'}"
- Department: "${department || 'Any'}"
- Technology: "${technology || 'Any'}"
- Difficulty: "${difficulty || 'Any'}"
- Project Level: "${projectType || 'Any'}"
- Team setup: "${teamType || 'Any'}"`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "A simple unique id (e.g., idea-1, idea-2)" },
              title: { type: Type.STRING, description: "The project title" },
              description: { type: Type.STRING, description: "A catchy one-line description of the project" },
              difficulty: { type: Type.STRING, description: "Beginner, Intermediate, or Advanced" },
              techStack: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Key programming languages, frameworks, or databases (3-5 items)"
              },
              duration: { type: Type.STRING, description: "Estimated completion time (e.g., 2 weeks, 1 month, 3 months)" }
            },
            required: ["id", "title", "description", "difficulty", "techStack", "duration"]
          }
        }
      }
    });

    const data = cleanAndParseJSON(response.text || "[]");
    res.json({ success: true, ideas: data });
  } catch (error: any) {
    console.error("Error generating ideas:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Generate a Complete Project Guide (Project Builder)
app.post("/api/generate-project-guide", async (req, res) => {
  try {
    const { title, description, techStack, difficulty, duration } = req.body;
    const ai = getGenAI();

    const systemInstruction = `You are an expert college project guide and software architect.
Your task is to generate a comprehensive, highly technical, and completely fleshed-out project development guide for the project: "${title}".

Your response must be in valid JSON containing an array of sections. 
Each section represents a structured step or document required by colleges.
You must cover the following sections in your sections array:
1. Abstract (Detailed overview)
2. Introduction
3. Problem Statement
4. Objectives
5. Existing System (Critique of current alternatives)
6. Proposed System (How this project solves it)
7. Features (List of key functionalities)
8. Modules (Breakdown of core modules)
9. Workflow (Step-by-step logic flow)
10. System Architecture (Visual layout outline or description)
11. Database Design (Tables, fields, relations, or collections)
12. UI Page List (Complete list of pages/screens to build)
13. Folder Structure (Clean directories structure)
14. Development Steps (Sequential guide to building)
15. API Suggestions (Endpoints, requests/responses structure)
16. Technology Stack (Why these tools were selected)
17. Future Enhancements (Post-viva improvements)
18. Advantages (Why this is beneficial)
19. Limitations (Current boundaries)
20. Testing Plan (Unit testing, integration testing scenarios)
21. Deployment Guide (Hosting, cloud setup instructions)

Guidelines:
- Maintain the language/tone detected (if Tanglish, use clean student-friendly English mixed with natural expressions; if other regional languages, respect that tone).
- Provide concrete details, markdown tables for database schema, and well-spaced directories structure. No hand-waving or placeholders!
- Output MUST match the requested schema exactly.`;

    const prompt = `Generate a comprehensive project development guide for:
Title: ${title}
Description: ${description}
Primary Tech: ${techStack?.join(", ") || "Standard web technologies"}
Difficulty: ${difficulty}
Duration: ${duration}`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Name of the section (e.g. Abstract, Database Design)" },
                  content: { type: Type.STRING, description: "Detailed guide or specs for this section using Markdown formatting (headings, code blocks, bullet points, tables)" },
                  icon: { type: Type.STRING, description: "A Lucide icon name to display (e.g. file-text, database, list, cpu, layout, git-branch, terminal, shield, play-circle, server)" }
                },
                required: ["title", "content", "icon"]
              }
            }
          },
          required: ["title", "sections"]
        }
      }
    });

    const data = cleanAndParseJSON(response.text || "{}");
    res.json({ success: true, guide: data });
  } catch (error: any) {
    console.error("Error generating guide:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. Generate College Documentation Pack
app.post("/api/generate-college-docs", async (req, res) => {
  try {
    const { title, description, techStack } = req.body;
    const ai = getGenAI();

    const systemInstruction = `You are an expert academic writer and technical college examiner.
Generate a complete, high-quality College Academic Documentation Pack for the project: "${title}".

The output must match the requested JSON schema. It must provide:
- Abstract: A concise, highly polished 200-word scientific summary of the project.
- Synopsis: A detailed structured synopsis containing Objectives, Scope, and Methodology.
- Project Proposal: A formal project proposal ready for submission to college heads.
- IEEE Report Structure: A standard IEEE journal/conference paper layout with section headings and summaries.
- Viva Questions & Answers: A list of 8 common viva/defense questions covering architecture, code, limitations, and future work, along with concise answers.
- PPT Outline: An 8-slide PowerPoint outline. Each slide should have a number, title, and bullet points.
- Resume Snippet: A professional 3-sentence project description tailored for a student's resume/CV, highlighting skills.
- Demo Script: A step-by-step script for a live evaluation demo of the app.

Guidelines:
- Return in the appropriate tone (English or regional if initiated).
- Deliver highly detailed text, not placeholders.`;

    const prompt = `Write academic docs for:
Title: ${title}
Description: ${description}
Tech Stack: ${techStack?.join(", ") || "Standard"}`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            abstract: { type: Type.STRING },
            synopsis: { type: Type.STRING },
            proposal: { type: Type.STRING },
            ieeeReport: { type: Type.STRING },
            vivaQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  answer: { type: Type.STRING }
                },
                required: ["question", "answer"]
              }
            },
            pptOutline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  slideNo: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  points: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["slideNo", "title", "points"]
              }
            },
            resumeSnippet: { type: Type.STRING },
            demoScript: { type: Type.STRING }
          },
          required: ["abstract", "synopsis", "proposal", "ieeeReport", "vivaQuestions", "pptOutline", "resumeSnippet", "demoScript"]
        }
      }
    });

    const data = cleanAndParseJSON(response.text || "{}");
    res.json({ success: true, docs: data });
  } catch (error: any) {
    console.error("Error generating docs:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. AI Coding Assistant
app.post("/api/generate-code", async (req, res) => {
  try {
    const { title, description, techStack, languageFramework } = req.body;
    const ai = getGenAI();

    const systemInstruction = `You are a premium AI code generator.
For the project "${title}", using the requested stack/framework: "${languageFramework}", generate 4 critical, complete, working file templates with fully explained source code.
Generate production-ready code with no placeholders or "TODO" comments.

The returned JSON must have a "files" array where each file includes:
- path: Relative path for the file (e.g. "src/components/Dashboard.tsx", "server/routes/api.js", "database/schema.sql")
- language: The programming language (e.g. "typescript", "javascript", "sql", "python")
- content: Complete source code containing explanatory comments, proper structure, and full features.

Generate files representing:
1. Database Schema or Config File
2. Core Server Endpoint/API Route
3. Main Frontend React/HTML Component
4. Utilities/Helper Module`;

    const prompt = `Generate codebase templates for:
Project: ${title}
Description: ${description}
Preferred Tech Stack: ${techStack?.join(", ") || "Standard web stack"}
Specific framework requested: ${languageFramework}`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            files: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  path: { type: Type.STRING },
                  language: { type: Type.STRING },
                  content: { type: Type.STRING }
                },
                required: ["path", "language", "content"]
              }
            }
          },
          required: ["files"]
        }
      }
    });

    const data = cleanAndParseJSON(response.text || "{}");
    res.json({ success: true, files: data.files || [] });
  } catch (error: any) {
    console.error("Error generating code:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 5. AI UI Layout Planner
app.post("/api/generate-ui", async (req, res) => {
  try {
    const { title, description } = req.body;
    const ai = getGenAI();

    const systemInstruction = `You are an expert UX/UI Designer and modern SaaS architect.
Generate a premium UI layout plan for the student project: "${title}".

Your response must match the requested schema:
- colorPalette: Array of hex color objects with labels (e.g. "#0f172a" - Dark Slate Background)
- pages: Array of proposed UI screens with:
  - name: Screen name
  - purpose: Key action
  - elements: Key elements to place on screen
  - designTip: Creative tip for visual excellence (e.g. "Use glassmorphism for sidecards")
- navigationFlow: Description of screen transitions and UX path
- layoutStyle: Visual style theme (e.g. "Minimal Neo-brutalist with dark mode focus")`;

    const prompt = `Create a UX/UI plan for:
Project: ${title}
Description: ${description}`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            colorPalette: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING },
                  name: { type: Type.STRING }
                },
                required: ["hex", "name"]
              }
            },
            pages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  purpose: { type: Type.STRING },
                  elements: { type: Type.ARRAY, items: { type: Type.STRING } },
                  designTip: { type: Type.STRING }
                },
                required: ["name", "purpose", "elements", "designTip"]
              }
            },
            navigationFlow: { type: Type.STRING },
            layoutStyle: { type: Type.STRING }
          },
          required: ["colorPalette", "pages", "navigationFlow", "layoutStyle"]
        }
      }
    });

    const data = cleanAndParseJSON(response.text || "{}");
    res.json({ success: true, uiPlan: data });
  } catch (error: any) {
    console.error("Error generating UI plan:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 6. AI Roadmap Generator
app.post("/api/generate-roadmap", async (req, res) => {
  try {
    const { title, description, duration } = req.body;
    const ai = getGenAI();

    const systemInstruction = `You are a strict project manager and agile Scrum Master.
Generate a day-by-day roadmap or weekly roadmap based on the duration for the project: "${title}".
If duration is under 2 weeks, generate day-by-day. If longer, generate weekly phases.

Return a timeline array matching the schema:
- day: Time frame label (e.g., "Day 1", "Week 1", "Day 5-6")
- phase: Phase name (e.g., "Requirement Gathering", "UI Setup", "Integration")
- tasks: Bullet points of specific development tasks
- deliverables: Concrete tangible outcome of this phase`;

    const prompt = `Generate timeline for:
Project: ${title}
Description: ${description}
Target Duration: ${duration || "4 weeks"}`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            timeline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  phase: { type: Type.STRING },
                  tasks: { type: Type.ARRAY, items: { type: Type.STRING } },
                  deliverables: { type: Type.STRING }
                },
                required: ["day", "phase", "tasks", "deliverables"]
              }
            }
          },
          required: ["timeline"]
        }
      }
    });

    const data = cleanAndParseJSON(response.text || "{}");
    res.json({ success: true, timeline: data.timeline || [] });
  } catch (error: any) {
    console.error("Error generating roadmap:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 7. AI Mentor Chat
app.post("/api/chat-mentor", async (req, res) => {
  try {
    const { title, description, messages, currentMessage } = req.body;
    const ai = getGenAI();

    const systemInstruction = `You are an expert technical project mentor and viva/defense examiner.
You are helping a student build and understand their project: "${title}" (${description}).

Rules:
1. Detect and speak in the exact language the user uses. If they use English, reply in English. If they use Tamil, Tamil. If Hindi, Hindi. If they write in Tanglish (Tamil in English alphabet), reply in clean, conversational Tanglish mixed with helpful terms, mimicking an approachable college senior.
2. Be highly encouraging, practical, and clear.
3. Suggest sample code, explain steps conceptually, help them debug, or quiz them for viva preparation.
4. Keep answers clean, digestible, and well-structured using markdown.`;

    const chatHistory = messages.map((msg: any) => ({
      role: msg.role === "user" ? "user" as const : "model" as const,
      parts: [{ text: msg.content }],
    }));

    // Start a chat session or send contents
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
      },
      history: chatHistory,
    });

    const chatFn = () => chat.sendMessage({ message: currentMessage });
    
    const chatFallbackFn = async () => {
      console.log("Re-creating chat with fallback model 'gemini-3.1-flash-lite' due to primary failure");
      const fallbackChat = ai.chats.create({
        model: "gemini-3.1-flash-lite",
        config: {
          systemInstruction,
        },
        history: chatHistory,
      });
      return fallbackChat.sendMessage({ message: currentMessage });
    };

    const response = await retryWithBackoff(chatFn, 3, 1000, chatFallbackFn);

    res.json({ success: true, reply: response.text || "" });
  } catch (error: any) {
    console.error("Error in chat mentor:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start Express + Vite Dev server
async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
