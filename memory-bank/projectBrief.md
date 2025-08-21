# 🚀 Project Brief: Multi-Agent Sales Assistant

> This project is a multi-agent web system that serves as a strategic and operational partner for companies, with a primary focus on Small and Medium Enterprises (SMEs). Its main purpose is to coordinate, create, and manage the marketing and sales processes from end to end, using Generative AI (Gen AI) and Retrieval-Augmented Generation (RAG) to automate tasks from lead generation to closing the sale.

---

## Core Goals

* **Increase Lead Volume**: Automate the creation and optimization of top-of-funnel campaigns to generate more business opportunities.
* **Improve Conversion Rate**: Use AI agents for proactive lead qualification and nurturing, increasing the efficiency of the sales funnel.
* **Reduce the Sales Cycle**: Streamline the sales process by automating key stages and providing efficient handoffs to the human team.
* **Fast User Experience**: Utilize Next.js Server Components to ensure a fast and responsive management interface.
* **Robust Backend**: Leverage Supabase for all database, authentication, and storage needs.
* **Scalable Architecture**: Establish clear patterns for data access and component structure that can scale to include more features in the future.

---

## Technology Stack

* **Framework**: Next.js (App Router)
* **UI Components**: Shadcn-ui
* **Backend & Database**: Supabase (PostgreSQL, Auth)
* **Core AI**: Generative AI, RAG / GraphRAG
* **External Integrations**:
    * **Ad Platforms**: Instagram/Facebook Ads.
    * **Sales**: Payment gateways or e-commerce platforms.

---

## Core Features

### 1. Onboarding and Knowledge Base

* **AI-Assisted Audit**: An onboarding cycle where the user provides documents and fills out templates (4Ps, Positioning, Personas, etc.).
* **Ingestion Agent**: An AI agent that analyzes the material, asks questions to fill in gaps, and generates a knowledge base optimized for RAG.

### 2. Campaign Management (Top of Funnel)

* **Ad Creation**: The agent suggests target audiences, generates ad copy, creates briefings for visuals, and suggests a budget for approval.
* **Continuous Optimization**: The system monitors and continuously optimizes active campaigns to improve performance.

### 3. Qualification and Sales (Mid and Bottom of Funnel)

* **Hybrid Approach**: Initiates an email nurturing cadence while a conversational "Qualification Agent" proactively engages leads, using methodologies like SPIN Selling.
* **Transactional Agent**: For direct sales campaigns, an agent can conduct the process up to the payment, integrating with user-configured platforms.
* **Human Handoff**: Hands off to human salespeople with a complete qualification summary when necessary.

### 4. Web Platform and Dashboard

* **Approval Workflow**: A hybrid "Steps + Chat" model that combines a structured guide with a support chat for campaign approvals.
* **Management Dashboard**: A main dashboard that displays essential metrics for Marketing (CPL), Sales (Conversion Rate), AI Efficiency, and Business (ROI).

---

## Out of Scope for MVP

* **Creation of Visual Assets**: The system will only create *briefings* for ad visuals, not the visuals themselves.
* **Integration with Other Ad Platforms**: The initial scope is exclusively focused on Instagram and Facebook Ads.
* **Payment Gateway Development**: The system will *integrate* with existing gateways but will not process payments directly.