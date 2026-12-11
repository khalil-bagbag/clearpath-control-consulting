import type { Service } from "./site";

/** English catalogue, from the "English" sheet of the owner's service catalogue workbook. */
export const SERVICES_EN: Service[] = [
  {
    code: "01",
    slug: "financial-performance",
    title: "Financial Performance & Management Control",
    summary:
      "Strengthen financial performance management through reliable insights into profitability, cost control and business results, supporting better decisions.",
    groups: [
      {
        title: null,
        items: [
          {
            title: "Management Control Function Design & Transformation",
            text: "Structure the function, clarify responsibilities and streamline budgeting, rolling forecasts, monthly closing, multi-site consolidation and financial data processes.",
          },
          {
            title: "Management Accounting & Costing Model",
            text: "Design or improve cost allocation structures and costing methods to provide a clear view of performance by business activity.",
          },
          {
            title: "Strategic Planning & Business Plans",
            text: "Develop three- to five-year strategic plans, build business plans and model alternative scenarios to support strategic decisions.",
          },
          {
            title: "Product, Customer & Portfolio Profitability",
            text: "Assess margins by product and customer, measure product-mix effects and identify opportunities to improve EBITDA.",
          },
          {
            title: "Executive Reporting & Performance Analysis",
            text: "Build executive dashboards and scorecards, analyze variances and translate operational and industrial KPIs into financial insights.",
          },
          {
            title: "Cash Flow Forecasting & Working Capital Management",
            text: "Develop cash flow forecasts, monitor cash movements and identify opportunities to optimize working capital.",
          },
          {
            title: "CAPEX Investment Performance Management",
            text: "Assess investment projects, measure return on investment (ROI), prioritize initiatives and track expected benefits.",
          },
        ],
      },
    ],
  },
  {
    code: "02",
    slug: "hr-cost-management",
    title: "HR Cost & Workforce Performance Management",
    summary:
      "Provide HR teams and business leaders with reliable visibility over headcount, payroll costs and workforce indicators to improve planning and cost control.",
    groups: [
      {
        title: null,
        items: [
          {
            title: "Payroll Cost Management",
            text: "Analyze and manage personnel costs, monitor trends and identify the key drivers of payroll changes.",
          },
          {
            title: "HR Budgeting & Workforce Forecasting",
            text: "Build headcount and payroll budgets, prepare forecasts and model the financial impact of organizational changes.",
          },
          {
            title: "HR Reporting & Cost management",
            text: "Develop HR reports and Power BI dashboards to monitor headcount, workforce costs and HR KPIs.",
          },
        ],
      },
    ],
  },
  {
    code: "03",
    slug: "inventory-management",
    title: "Inventory Management & Stock Accuracy",
    summary:
      "Improve inventory accuracy and visibility to reduce discrepancies, release working capital and strengthen multi-site stock management.",
    groups: [
      {
        title: null,
        items: [
          {
            title: "Inventory Excellence Program",
            text: "Improve stock data reliability through cycle counts, clear procedures, internal controls and structured variance analysis.",
          },
          {
            title: "Working Capital & Slow-Moving Stock Optimization",
            text: "Reduce cash tied up in inventory, identify obsolete and excess stock, and define actions to improve working capital.",
          },
          {
            title: "Digital Inventory Performance Management",
            text: "Automate reporting and deploy Power BI dashboards to monitor inventory levels, stock movements and key indicators across sites.",
          },
        ],
      },
    ],
  },
  {
    code: "04",
    slug: "project-financial-control",
    title: "Project Financial Control & Industrialization",
    summary:
      "Secure development and investment decisions by integrating financial analysis from the design stage and monitoring project costs through industrial launch.",
    groups: [
      {
        title: null,
        items: [
          {
            title: "Product Feasibility & Business Case",
            text: "Assess the economic viability of new products through feasibility studies, business cases and profitability scenarios.",
          },
          {
            title: "Cost Modeling & Cost Optimization",
            text: "Estimate future product costs, establish standard costs and compare Make-or-Buy options to support sound decisions.",
          },
          {
            title: "R&D and Development Financial Control",
            text: "Monitor development spending, build industrialization budgets and control project costs throughout the development cycle.",
          },
          {
            title: "Industrialization Financial Management",
            text: "Track CAPEX, pre-industrialization costs, product launch and ramp-up to keep project costs under control.",
          },
          {
            title: "Post-Launch Financial Performance",
            text: "Measure actual profitability, analyze variances against the business case and implement performance dashboards.",
          },
        ],
      },
    ],
  },
  {
    code: "05",
    slug: "operational-excellence",
    title: "Operational Excellence & Industrial Transformation",
    summary:
      "Drive sustainable improvement in industrial operations by enhancing productivity, equipment reliability, material flows and performance management.",
    groups: [
      {
        title: "Manufacturing Excellence",
        items: [
          {
            title: "Manufacturing Performance & Operating Model",
            text: "Assess the production organization, clarify accountabilities, structure processes and strengthen workforce flexibility.",
          },
          {
            title: "Standard Work & Process Control",
            text: "Define and deploy standard work, operating procedures and production instructions to harmonize practices.",
          },
          {
            title: "OEE & Productivity Improvement",
            text: "Improve Overall Equipment Effectiveness by reducing breakdowns, minor stops and speed losses while optimizing team productivity and resource utilization.",
          },
          {
            title: "Lean Manufacturing Deployment",
            text: "Deploy Lean methods — 5S, Kaizen, Lean Six Sigma, SMED, TPM, Kanban, visual management and root-cause analysis — to eliminate waste.",
          },
        ],
      },
      {
        title: "Maintenance Excellence & Asset Reliability",
        items: [
          {
            title: "Maintenance Organization & Asset Performance",
            text: "Assess the maintenance operating model, clarify responsibilities and structure processes to improve equipment availability.",
          },
          {
            title: "Preventive Maintenance Optimization",
            text: "Build and optimize preventive maintenance plans and job routines to reduce breakdowns and unplanned interventions.",
          },
          {
            title: "Predictive Maintenance Deployment",
            text: "Develop a predictive approach based on equipment condition monitoring and failure analysis to anticipate issues.",
          },
          {
            title: "Equipment Reliability Improvement",
            text: "Track MTBF and MTTR indicators and reduce equipment failures to increase availability.",
          },
          {
            title: "CMMS & Spare Parts Optimization",
            text: "Structure the CMMS and work orders, optimize contracts and external interventions, and right-size spare parts inventory.",
          },
        ],
      },
      {
        title: "Supply Chain Flow & Inventory Excellence",
        items: [
          {
            title: "Supply Chain Flow Optimization",
            text: "Improve end-to-end Supply Chain processes, from planning to delivery, to streamline flows and strengthen performance.",
          },
          {
            title: "Production Planning & Scheduling Optimization",
            text: "Improve production planning, scheduling and capacity utilization to balance workloads and available resources.",
          },
          {
            title: "Procurement & Supplier Performance",
            text: "Optimize purchasing and replenishment, manage supplier lead times and strengthen supplier performance monitoring.",
          },
          {
            title: "Warehouse & Internal Logistics Optimization",
            text: "Improve receiving, storage, picking, material handling and shipping to reduce logistics costs and lead times.",
          },
          {
            title: "Customer Service & OTIF Improvement",
            text: "Improve customer service and delivery reliability by increasing on-time and in-full order fulfillment.",
          },
        ],
      },
      {
        title: "Industrial Performance & Digital Transformation",
        items: [
          {
            title: "Industrial KPI & Performance Framework",
            text: "Define key performance indicators, targets and measurement rules to create a shared view of industrial performance.",
          },
          {
            title: "Industrial Performance Dashboards",
            text: "Design dashboards for production, maintenance, quality and Supply Chain to support performance reviews and decisions.",
          },
          {
            title: "Industrial Data Reliability & Integration",
            text: "Structure and validate data from ERP, MES, CMMS and operational files to create a consistent source of information.",
          },
          {
            title: "Daily Performance Management",
            text: "Deploy daily management routines, SQCDP meetings and visual management practices to accelerate issue resolution.",
          },
          {
            title: "Industrial Cost & Productivity Management",
            text: "Monitor costs, analyze productivity variances and quantify operational gains.",
          },
          {
            title: "Continuous Improvement Roadmap",
            text: "Build and manage a transformation roadmap with measurable objectives, clear owners, milestones and benefits tracking.",
          },
        ],
      },
    ],
  },
];
