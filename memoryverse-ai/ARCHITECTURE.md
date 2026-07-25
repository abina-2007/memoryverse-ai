# AI Workflow & Architecture Diagram — MemoryVerse AI

This document details the system workflow and AI processing pipeline for the **MemoryVerse AI Digital Identity System**.

---

## 🏗️ System Architecture Flowchart

```mermaid
flowchart TD
    subgraph Data_Ingestion [Module 1: Data Ingestion]
        A[Uploaded Files / Links] --> B[PDF/Image Parser & Text Extractor]
    end

    subgraph Intelligence_Layer [Modules 2 & 3: AI Categorization & Relationship Engine]
        B --> C[Entity Extractor & Tagging]
        C --> D{Classifier}
        D -->|Projects| E1[Projects Domain]
        D -->|Skills| E2[Skills Domain]
        D -->|Certifications| E3[Certifications Domain]
        D -->|Internships| E4[Internships Domain]
        D -->|Achievements| E5[Achievements Domain]
        D -->|Academics| E6[Academics Domain]
        
        E1 & E2 & E3 & E4 & E5 & E6 --> F[Relationship Engine / Graph Mapper]
        F -->|Maps Linkages| G[(Structured Knowledge Graph & Store)]
    end

    subgraph Application_Layer [Modules 4 & 5: Visual Presentation]
        G --> H[Digital Journey Timeline UI]
        G --> I[Relationship Graph Canvas]
        G --> J[Smart Natural Language Search]
    end
```

---

## 🔄 Step-by-Step AI Processing Pipeline

1. **Ingestion & Data Normalization**:
   - Accepts diverse document formats (PDF certificates, resumes, project reports, internship letters).
   - Extracts raw content, dates, issuing entities, and metadata.

2. **Semantic Categorization**:
   - Evaluates key content indicators to route documents into one of the 6 core taxonomy categories: *Projects, Skills, Certifications, Internships, Achievements, Academics*.

3. **Relationship Mapping**:
   - Identifies cross-domain links:
     - `Certification → Skill` (e.g. *Python for Data Science → Python Skill*)
     - `Skill → Project` (e.g. *PyTorch → Computer Vision Project*)
     - `Project → Internship` (e.g. *Computer Vision Project → AI Research Intern*)
     - `Internship → Career Path` (e.g. *AI Research Intern → ML Engineer Path*)

4. **Natural Query & Retrieval**:
   - Matches free-form queries against title, category, summary, and tag fields.
   - Provides instant preview access to original documents without needing manual folder navigation.
