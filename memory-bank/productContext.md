# 🎯 Product Context

> This document explains the "why" behind the project, the problems we are solving, and the intended user experience for the Multi-Agent Sales Assistant.

---

## Problem Statement

Small and Medium Enterprises (SMEs) lack the specialized expertise and integrated tools to effectively manage their end-to-end sales and marketing funnels. This gap results in inefficient lead generation, inconsistent qualification processes, and long sales cycles, which ultimately limits their growth potential. The Multi-Agent Sales Assistant is designed to solve this by acting as a strategic and operational AI partner, automating complex workflows from initial customer contact to the final sale.

---

## Target Audience

The system is designed for all types of companies, with a primary focus on **Small and Medium Enterprises (SMEs)**. This requires a multi-user architecture with distinct roles:

* **Managers**: Business decision-makers who need to define strategy, approve campaigns, and monitor key performance indicators (KPIs). They are responsible for the initial knowledge base setup and overseeing the overall commercial performance through a central dashboard.
* **Sales Team**: The operators who receive qualified leads from the AI agents. They need clear, concise summaries of lead interactions to efficiently take over conversations and close sales.

---

## Core User Stories

* **As a Manager, I want to onboard my company's knowledge through an AI-assisted audit, providing existing documents and using templates to define our marketing mix, positioning, and personas.**
* **As a Manager, I want to create a top-of-funnel campaign for Facebook/Instagram where an AI agent suggests target audiences, generates ad copy, creates visual briefings, and proposes a budget for my approval.**
* **As a Manager, I want to monitor the performance of our commercial operations through a dashboard displaying key metrics like CPL, conversion rate, sales cycle, and ROI.**
* **As a Salesperson, I want to receive a handoff from an AI agent with a complete summary of a qualified lead, including their needs and conversation history.**
* **As a System, I want to proactively engage new leads with a conversational "Qualification Agent," using advanced sales methodologies like SPIN Selling to identify their needs.**
* **As a System, I want to deploy a "Transactional Agent" for direct sales campaigns that can guide a customer through the entire purchase process to payment.**

---

## User & Data Workflow

The system orchestrates the entire customer acquisition journey, from initial strategy to the final sale.

1.  **Onboarding (AI-Assisted)**: A Manager initiates the process by feeding the system company documents and completing guided templates (4Ps, Personas, etc.). An "Ingestion Agent" audits this information, asks clarifying questions, and builds a robust knowledge base.
2.  **Campaign Creation (AI-Human Collaboration)**: Based on a selected goal (e.g., "Lead Generation"), a Manager uses a hybrid "Steps + Chat" interface to guide an AI agent in creating a marketing campaign. The AI generates audiences, copy, and briefings for approval.
3.  **Lead Engagement (Automated)**: Once a campaign generates a new lead, the system initiates a hybrid engagement strategy: an email nurturing sequence begins, while a "Qualification Agent" proactively starts a conversation.
4.  **Qualification & Handoff (AI-Powered)**: The agent uses methodologies like SPIN Selling or The Challenger Sale to qualify the lead. If the lead is qualified and requires human intervention, the system performs a handoff, providing a complete summary to a human salesperson.
5.  **Monitoring (Dashboard)**: The Manager monitors all stages of the funnel through a central dashboard, tracking KPIs from ad spend to revenue generated.