// What is different on one city's Software Testing page, keyed by city slug.
// A field set here replaces the template's value for that page only; `undefined`
// removes it. `use` picks a shared version from ../variants/software-testing.ts.
// Cities with nothing different are not listed.

import type { CityOverrides } from "../types";

export const softwareTestingOverrides: CityOverrides = {
  mumbai: {
    specializations: [
      "Manual Software Testing",
      "API Testing using POSTMAN and RestAPIs",
      "Database Management System using MySQL",
      "ETL Testing Course",
      "Advanced Software Testing",
      "Advanced Automation Testing",
      "Advanced Manual & Automation Testing - Master Program",
    ],
    metadata: {
      title: "Software Testing Course in Mumbai - Fees & Placement | CDPL",
      description: "Software testing course in Mumbai with classroom batches at our Mira Road centre and live online options. Get fees, batch dates, syllabus and placement support.",
    },
    heroContent: { title: "Software Testing Course in Mumbai with Fees, Placement Support & ISTQB Prep" },
    use: { "curriculumContent.tracks": "v3" },
  },
  "mira-road": {
    curriculumContent: {
      tracks: [
        {
          id: "manual-testing",
          title: "Manual Software Testing",
          weeks: [
            {
              number: "01",
              title: "Testing Fundamentals & SDLC",
              description: "Principles of testing, SDLC/STLC, test levels & types, QA vs QC.",
              deliverables: ["Glossary & notes", "mini quiz"],
            },
            {
              number: "02",
              title: "Requirements & Test Design",
              description: "SRS/BRD review, equivalence partitioning, boundary analysis, decision tables.",
              deliverables: ["15+ test cases", "review checklist"],
            },
            {
              number: "03",
              title: "Test Execution & Defect Lifecycle",
              description: "Test execution, defect reporting (JIRA), severity vs priority, RCA basics.",
              deliverables: ["Defect log", "RCA report"],
            },
            {
              number: "04",
              title: "Regression, UAT & Test Reporting",
              description: "Regression planning, UAT coordination, metrics & exit criteria.",
              deliverables: ["Test summary report", "UAT sign-off template"],
            },
          ],
        },
        {
          id: "api-postman-rest",
          title: "API Testing using POSTMAN and RestAPIs",
          weeks: [
            {
              number: "01",
              title: "HTTP & REST Basics",
              description: "HTTP verbs, status codes, headers, REST constraints, Postman setup.",
              deliverables: ["Workspace setup", "collection skeleton"],
            },
            {
              number: "02",
              title: "Postman Collections & Scripts",
              description: "Params, envs, pre-request scripts, assertions, Newman CLI runs.",
              deliverables: ["Parameterized collection", "CLI run report"],
            },
            {
              number: "03",
              title: "Auth, Chaining & Mock Servers",
              description: "Bearer/OAuth2, chaining requests, mock servers, data-driven testing.",
              deliverables: ["Auth-enabled suite", "Mock-based tests"],
            },
            {
              number: "04",
              title: "Contract & Negative Testing",
              description: "JSON schema validation, error handling, rate limits, retries.",
              deliverables: ["Schema files", "negative test pack"],
            },
          ],
        },
        {
          id: "dbms-mysql",
          title: "Database Management System using MySQL",
          weeks: [
            {
              number: "01",
              title: "SQL Foundations",
              description: "DDL, DML, DQL; SELECT, WHERE, ORDER BY, LIMIT; NULL handling.",
              deliverables: ["Practice queries set-1"],
            },
            {
              number: "02",
              title: "Joins & Aggregations",
              description: "INNER/LEFT/RIGHT joins, GROUP BY, HAVING, window functions basics.",
              deliverables: ["Join exercises", "analytics queries"],
            },
            {
              number: "03",
              title: "Constraints & Transactions",
              description: "PK/FK, indexes, ACID, transactions, isolation & locking.",
              deliverables: ["Schema with constraints", "TX scripts"],
            },
            {
              number: "04",
              title: "DB Testing",
              description: "Test data design, DB assertions from API/UI, backups & restores.",
              deliverables: ["DB test cases", "backup checklist"],
            },
          ],
        },
        {
          id: "etl-testing",
          title: "ETL Testing Course",
          weeks: [
            {
              number: "01",
              title: "ETL Concepts & Architecture",
              description: "Source-to-target mapping, staging, dimensional modeling (star/snowflake).",
              deliverables: ["STM document", "mapping sheet"],
            },
            {
              number: "02",
              title: "Data Validation Techniques",
              description: "Record counts, duplicates, constraints, referential integrity.",
              deliverables: ["Validation queries pack"],
            },
            {
              number: "03",
              title: "Transformations & SCD",
              description: "Common transforms, SCD types, incremental loads & CDC testing.",
              deliverables: ["SCD test suite"],
            },
            {
              number: "04",
              title: "Performance & Job Orchestration",
              description: "Batch windows, job dependency checks, error handling & re-runs.",
              deliverables: ["Runbook", "perf report"],
            },
          ],
        },
        {
          id: "advanced-software-testing",
          title: "Advanced Software Testing",
          weeks: [
            {
              number: "01",
              title: "Test Strategy & Risk-Based Testing",
              description: "Product risks, priority matrices, coverage heuristics.",
              deliverables: ["Risk register", "strategy doc"],
            },
            {
              number: "02",
              title: "Exploratory & Session-Based Testing",
              description: "Charters, time-boxing, debriefs, mind-maps.",
              deliverables: ["Session notes", "mind-map"],
            },
            {
              number: "03",
              title: "Non-Functional Testing Deep Dive",
              description: "Security, performance, reliability, accessibility overview for testers.",
              deliverables: ["NFR checklist"],
            },
            {
              number: "04",
              title: "Metrics, Dashboards & Storytelling",
              description: "Meaningful metrics, dashboards, stakeholder comms.",
              deliverables: ["QA dashboard", "weekly report"],
            },
          ],
        },
        {
          id: "advanced-automation",
          title: "Advanced Automation Testing",
          weeks: [
            {
              number: "01-02",
              title: "Framework Design",
              description: "POM, data-driven, modular, logging, reporting (Allure/JUnit).",
              deliverables: ["Starter framework repo"],
            },
            {
              number: "03",
              title: "Parallelism & CI/CD",
              description: "Grid/cloud runs, retries, flakiness control, CIintegration.",
              deliverables: ["CI pipeline", "parallel suite"],
            },
            {
              number: "04",
              title: "API & Component Automation",
              description: "Hybrid UI+API strategies, contract tests, test pyramids.",
              deliverables: ["Hybrid suite", "pyramid doc"],
            },
          ],
        },
        {
          id: "master-program",
          title: "Advanced Manual and Automation Testing - Master Program",
          weeks: [
            {
              number: "01-02",
              title: "Testing Fundamentals & SDLC",
              description: "Introduction to software testing, SDLC models, testing types, and QA principles.",
              deliverables: ["Understanding of SDLC", "Testing concepts mastery", "First test case creation"],
            },
            {
              number: "03-04",
              title: "Manual Testing Mastery",
              description: "Deep dive into test design, execution, and defect lifecycle with JIRA.",
              deliverables: ["50+ test cases", "Defect reports", "Testing documentation"],
            },
            {
              number: "05-06",
              title: "Automation with Selenium",
              description: "WebDriver, waits, page objects, framework design, reporting.",
              deliverables: ["Automation framework", "20+ automated scripts", "Test execution reports"],
            },
            {
              number: "07-08",
              title: "API & Database Testing",
              description: "REST testing with Postman/Newman and DB assertions with MySQL.",
              deliverables: ["API test suite", "Database test cases", "Integration testing"],
            },
            {
              number: "09-10",
              title: "Performance & Security Basics",
              description: "Load/stress testing with JMeter and OWASP top 10 awareness.",
              deliverables: ["Performance report", "Security assessment"],
            },
            {
              number: "11-12",
              title: "Capstone & Interview Prep",
              description: "End-to-end project, portfolio, mock interviews & resume workshop.",
              deliverables: ["Capstone project", "Portfolio", "Interview preparation"],
            },
          ],
        },
      ],
    },
    use: { "heroContent.stats": "v2" },
  },
  thane: {
    heroContent: { landmarks: ["Viviana Mall", "Upvan Lake", "Talao Pali", "Sanjay Gandhi National Park"] },
    use: {
      "metadata.title": "v2",
      "heroContent.stats": "v2",
      "courseOverviewContent.modules": "v2",
      "curriculumContent.tracks": "v2",
      "ctaContent.subtitle": "v3",
    },
  },
};
