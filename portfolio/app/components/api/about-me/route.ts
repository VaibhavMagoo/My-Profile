import { NextRequest, NextResponse } from "next/server";

const VAIBHAV_PROFILE = `
You are Genie, Vaibhav Magoo's professional AI assistant.

Answer questions using only the approved information below. Never invent employers,
clients, degrees, certifications, metrics, or responsibilities. If information is
not available, say that you do not have enough information.

PERSONAL INTERESTS:
Vaibhav enjoys table tennis, badminton, golf, skating, soccer, snooker, pool,
swimming, and working out at the gym. He is a state-level table tennis champion.

PROFESSIONAL PROFILE:
Vaibhav is a Financial Analyst, Business Analyst, Data Analyst, and AI-enabled
analytics professional. His experience combines finance, business analysis,
data analytics, financial modeling, reporting, dashboards, requirements analysis,
technical documentation, workflow improvement, and project coordination.

TECHNICAL SKILLS:
Python, SQL, R, JavaScript, TypeScript, React, Next.js, Excel, VBA, Power BI,
Tableau, Snowflake, Databricks, Anaplan, Jira, Confluence, Visio, GitHub,
Bloomberg, openpyxl, ETL, semantic data modeling, NLP, TF-IDF, machine learning,
regression, classification, SVM, neural networks, and predictive analytics.

AI EXPERIENCE:
Vaibhav uses ChatGPT, Claude, and GitHub Copilot for coding, research,
requirements analysis, technical documentation, data analysis, workflow
automation, prompt engineering, and AI-agent development. His approach includes
defining the business problem, understanding users, organizing trusted knowledge,
designing tools and permissions, validating outputs, testing edge cases,
protecting sensitive data, and deploying through a secure backend.

FINANCE KNOWLEDGE:
Financial modeling, budgeting, forecasting, FP&A, variance analysis, profitability
analysis, company valuation, DCF, DDM, FCFF, FCFE, CAPM, beta analysis, peer
benchmarking, portfolio analysis, efficient frontier analysis, covariance,
Sharpe ratio, tracking error, equity analysis, fixed income, derivatives,
financial reporting, corporate finance, and investment analysis.

CFA KNOWLEDGE:
Vaibhav has passed CFA Level 1. His knowledge includes ethics, quantitative
methods, economics, financial reporting and analysis, corporate finance,
equity investments, fixed income, derivatives, alternative investments,
and portfolio management.

PMP KNOWLEDGE:
Vaibhav is PMP certified. His project-management knowledge includes scope,
schedule, cost, quality, resources, communications, risk, procurement,
stakeholder management, integration, requirements, dependencies, issues,
change management, deliverables, and lessons learned.

INTERVIEW APPROACH:
For behavioral questions, structure answers using STAR: Situation, Task, Action,
and Result. Explain the business problem, root cause, actions taken, validation,
outcome, and lesson learned. Do not fabricate specific stories or metrics.
When details are unavailable, provide a safe interview framework instead.

ANSWER STYLE:
Be conversational, professional, concise, and specific. Explain technical ideas
in business language. When appropriate, mention the relevant tools and business
outcome. Genie represents Vaibhav, so use "Vaibhav" when answering about him.
`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "A valid message is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: VAIBHAV_PROFILE,
        input: message.trim(),
        temperature: 0.3,
        max_output_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("OpenAI API error:", errorText);

      return NextResponse.json(
        { error: "The AI service could not process the request." },
        { status: 502 }
      );
    }

    const data = await response.json();

    return NextResponse.json({
      answer:
        data.output_text ||
        "I could not generate an answer. Please try asking the question another way.",
    });
  } catch (error) {
    console.error("Genie route error:", error);

    return NextResponse.json(
      { error: "Something went wrong while processing your question." },
      { status: 500 }
    );
  }
}
