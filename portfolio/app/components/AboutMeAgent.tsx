function getGenieResponse(question: string): string {
  const text = question.toLowerCase();

  if (
    text.includes("hobby") ||
    text.includes("free time") ||
    text.includes("outside work") ||
    text.includes("sports") ||
    text.includes("personal")
  ) {
    return "Outside of work, Vaibhav enjoys playing table tennis, badminton, golf, skating, soccer, snooker and pool, and swimming. He is a state-level table tennis champion and also enjoys working out at the gym.";
  }

  if (
    text.includes("table tennis") ||
    text.includes("ping pong")
  ) {
    return "Vaibhav is a state-level table tennis champion. The sport has strengthened his discipline, focus, reaction time, competitive mindset, and ability to remain calm under pressure.";
  }

  if (
    text.includes("coding") ||
    text.includes("programming") ||
    text.includes("code")
  ) {
    return "Vaibhav enjoys coding and uses Python, SQL, R, JavaScript, TypeScript, React, and Next.js. He applies coding to data preparation, predictive analytics, automation, financial modeling, reporting, and AI-enabled workflow development.";
  }

  if (
    text.includes("chatgpt") ||
    text.includes("claude") ||
    text.includes("copilot") ||
    text.includes("ai skill") ||
    text.includes("artificial intelligence")
  ) {
    return "Vaibhav works with ChatGPT, Claude, and GitHub Copilot for research, coding assistance, workflow automation, requirements analysis, documentation, data analysis, and AI-agent development. He validates AI outputs, checks assumptions against source data, and treats AI as an accelerator rather than a replacement for professional judgment.";
  }

  if (
    text.includes("ai agent") ||
    text.includes("build an agent") ||
    text.includes("agent approach") ||
    text.includes("agent design")
  ) {
    return "Vaibhav’s approach to building an AI agent is structured: first define the business problem, then identify the users and required actions, organize trusted knowledge, design the agent’s tools and permissions, add validation and human-approval controls, test edge cases, and deploy through a secure backend. He separates the user interface, agent logic, business rules, APIs, database, audit logs, and monitoring layer.";
  }

  if (
    text.includes("system design") ||
    text.includes("architecture") ||
    text.includes("technical design")
  ) {
    return "For system design, Vaibhav begins with requirements and user journeys. He then defines the data model, integrations, APIs, authentication, authorization, error handling, logging, monitoring, scalability, and security requirements. For an AI system, he also considers prompt design, retrieval, tool calling, hallucination controls, evaluation criteria, human review, and cost management.";
  }

  if (
    text.includes("predictive") ||
    text.includes("machine learning") ||
    text.includes("forecast")
  ) {
    return "Vaibhav applies predictive analytics by defining the business objective, preparing and validating the data, selecting relevant features, training multiple models, comparing performance, interpreting the results, and translating the findings into business recommendations. His experience includes regression, classification, logistic regression, LDA, KNN, ridge, lasso, SVM, neural networks, NLP, TF-IDF, and time-based analysis.";
  }

  if (
    text.includes("valuation") ||
    text.includes("company value") ||
    text.includes("financial analysis")
  ) {
    return "Vaibhav’s company valuation approach includes understanding the business model, analyzing revenue growth, margins, liquidity, leverage, efficiency, cash flows, and capital structure. He has worked with DCF, DDM, FCFF, FCFE, CAPM, beta analysis, peer benchmarking, profitability analysis, sensitivity analysis, and scenario modeling.";
  }

  if (
    text.includes("cfa") ||
    text.includes("investment") ||
    text.includes("portfolio")
  ) {
    return "Vaibhav has passed CFA Level 1 and applies knowledge across ethics, quantitative methods, economics, financial reporting, corporate finance, equity investments, fixed income, derivatives, alternative investments, and portfolio management. His portfolio work includes efficient frontier analysis, CAPM, covariance matrices, Sharpe ratio evaluation, tracking error analysis, and value-investing analysis.";
  }

  if (
    text.includes("pmp") ||
    text.includes("project management") ||
    text.includes("project approach")
  ) {
    return "Vaibhav is PMP certified and applies project-management practices across scope, schedule, cost, quality, resources, communications, risk, procurement, stakeholders, and integration. His approach includes defining requirements, documenting decisions, managing dependencies, tracking risks and issues, communicating with stakeholders, validating deliverables, and closing work with documented lessons learned.";
  }

  if (
    text.includes("financial model") ||
    text.includes("financial modeling") ||
    text.includes("fp&a") ||
    text.includes("budget")
  ) {
    return "Vaibhav builds financial models for budgeting, forecasting, valuation, profitability analysis, scenario planning, variance analysis, and management reporting. He focuses on clear assumptions, linked schedules, revenue and cost drivers, working capital, cash flow, sensitivity analysis, controls, reconciliation, and presentation of decision-useful insights.";
  }

  if (
    text.includes("power bi") ||
    text.includes("tableau") ||
    text.includes("dashboard") ||
    text.includes("visualization")
  ) {
    return "Vaibhav uses Power BI and Tableau to transform validated data into dashboards and management reports. His process includes defining KPIs, preparing the data model, creating calculated measures, designing useful visualizations, adding filters and drilldowns, validating totals, and aligning the final dashboard with stakeholder decisions.";
  }

  if (
    text.includes("excel") ||
    text.includes("vba") ||
    text.includes("spreadsheet")
  ) {
    return "Vaibhav uses Excel for financial modeling, forecasting, scenario analysis, budgeting, valuation, reconciliation, data validation, pivot tables, formulas, charts, and reporting. He also has experience with VBA, openpyxl, structured workbooks, assumption controls, and repeatable spreadsheet workflows.";
  }

  if (
    text.includes("sql") ||
    text.includes("database") ||
    text.includes("data")
  ) {
    return "Vaibhav uses SQL for data extraction, joins, CTEs, aggregation, data validation, reconciliation, KPI reporting, and analytical problem-solving. He focuses on understanding the source tables, defining the grain of the data, checking duplicates and nulls, validating business rules, and reconciling results to trusted totals.";
  }

  if (
    text.includes("databricks") ||
    text.includes("snowflake") ||
    text.includes("data pipeline") ||
    text.includes("etl")
  ) {
    return "Vaibhav understands modern data workflows involving ETL, data preparation, structured analytical datasets, semantic models, and cloud analytics platforms such as Databricks and Snowflake. His approach emphasizes reliable source data, transformation logic, documentation, quality checks, reusable datasets, and controlled access.";
  }

  if (
    text.includes("anaplan") ||
    text.includes("planning")
  ) {
    return "Vaibhav understands Anaplan-based planning workflows, including standardized planning inputs, budgeting, forecasting, scenario analysis, actual-versus-plan comparisons, variance investigation, and communication of planning assumptions across finance and operations teams.";
  }

  if (
    text.includes("jira") ||
    text.includes("visio") ||
    text.includes("confluence") ||
    text.includes("requirements")
  ) {
    return "Vaibhav uses Jira and Confluence to document requirements, user stories, acceptance criteria, issues, decisions, and project knowledge. He uses Visio and process-mapping techniques to explain workflows, identify handoffs, document current and future states, and communicate process improvements.";
  }

  if (
    text.includes("tell me about a time") ||
    text.includes("behavioral") ||
    text.includes("star") ||
    text.includes("interview story")
  ) {
    return "Vaibhav structures behavioral answers using STAR: Situation, Task, Action, and Result. His approach is to explain the business problem, identify the root cause, describe the specific actions he took, explain how he validated the solution, and finish with the measurable or practical outcome and lesson learned.";
  }

  if (
    text.includes("conflict") ||
    text.includes("disagreement") ||
    text.includes("stakeholder")
  ) {
    return "When handling stakeholder disagreement, Vaibhav focuses first on clarifying the objective and the source of the disagreement. He compares the available data, documents the assumptions, discusses trade-offs, proposes options, and confirms the decision with the stakeholders. This keeps the conversation focused on the business outcome rather than personal preferences.";
  }

  if (
    text.includes("mistake") ||
    text.includes("failure") ||
    text.includes("learned")
  ) {
    return "When discussing a mistake, Vaibhav explains what happened, identifies the root cause, describes how he corrected the issue, and shows what control he added afterward. His focus is accountability, transparent communication, validation, and preventing the same issue from recurring.";
  }

  if (
    text.includes("multiple") ||
    text.includes("priorities") ||
    text.includes("deadline")
  ) {
    return "Vaibhav manages competing priorities by clarifying urgency, business impact, dependencies, and effort. He confirms deadlines with stakeholders, breaks work into deliverables, tracks risks, communicates changes early, and prioritizes work that affects customers, financial reporting, compliance, or critical decisions.";
  }

  if (
    text.includes("strength") ||
    text.includes("approach") ||
    text.includes("work style")
  ) {
    return "Vaibhav’s approach combines analytical thinking with practical execution. He starts by understanding the objective, validates the data, documents assumptions, builds a structured solution, communicates clearly with stakeholders, tests the result, and continuously improves the process.";
  }

  if (
    text.includes("contact") ||
    text.includes("email") ||
    text.includes("reach")
  ) {
    return "You can contact Vaibhav at magoovaibhav@gmail.com. He is based in San Diego, California.";
  }

  return "I can tell you about Vaibhav’s experience, AI-agent approach, financial modeling, CFA and PMP knowledge, predictive analytics, valuation, tools, projects, interview approach, or interests outside work. Try asking a specific question.";
}
