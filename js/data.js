// Data structures for the compliance framework application

const executiveData = {
    ceo: {
        title: "CEO - Strategic Vision & Leadership",
        responsibilities: [
            "Set organizational quality policy and objectives",
            "Ensure resources for compliance programs",
            "Drive culture of continuous improvement",
            "Own enterprise risk management strategy"
        ],
        complianceImpact: {
            'ISO 9001': "Defines quality policy, ensures customer focus, leads management reviews",
            'ISO 27001': "Information security risk owner, sets security culture tone",
            'SCRM/CSCRM': "Strategic decisions on supply chain partners and risk tolerance",
            'CMMC L2': "Accountable for DoD contract compliance and strategic alignment"
        },
        keyQuestions: [
            "How do our compliance frameworks support our strategic objectives?",
            "What is the ROI of our integrated quality program?",
            "How does compliance differentiate us in the market?"
        ]
    },
    coo: {
        title: "COO - Operational Excellence",
        responsibilities: [
            "Implement quality processes across operations",
            "Ensure service delivery meets standards",
            "Manage operational risks and controls",
            "Drive process improvement initiatives"
        ],
        complianceImpact: {
            'ISO 9001': "Process owner for operational procedures, efficiency metrics",
            'ISO 20000-1': "Service delivery and operational management",
            'CMMI-DEV': "Development operations and delivery processes",
            'SCRM/CSCRM': "Vendor management and operational supply chain"
        },
        keyQuestions: [
            "How do compliance requirements affect our operational efficiency?",
            "What processes need integration across standards?",
            "How do we measure and improve operational maturity?"
        ]
    },
    cfo: {
        title: "CFO - Financial Stewardship",
        responsibilities: [
            "Budget for compliance initiatives",
            "Quantify risk and compliance ROI",
            "Financial controls and audit oversight",
            "Cost-benefit analysis of standards"
        ],
        complianceImpact: {
            'ISO 27001': "Financial data security and fraud prevention",
            'SCRM/CSCRM': "Financial risk from supply chain disruptions",
            'CMMC L2': "Investment requirements and contract revenue impact",
            'ISO 20000-1': "Service delivery cost management"
        },
        keyQuestions: [
            "What is the financial impact of non-compliance?",
            "How do we optimize compliance spending?",
            "What financial risks do these standards mitigate?"
        ]
    },
    cgo: {
        title: "Chief Growth Officer - Market Expansion",
        responsibilities: [
            "Leverage compliance for competitive advantage",
            "Customer satisfaction and requirements",
            "Market access through certifications",
            "Growth strategy alignment with standards"
        ],
        complianceImpact: {
            'ISO 9001': "Customer satisfaction and quality perception",
            'ISO 20000-1': "Service level agreements and customer experience",
            'CMMC L1/L2': "Access to federal contracts and regulated markets",
            'CMMI-DEV': "Product quality and time-to-market"
        },
        keyQuestions: [
            "Which certifications open new market opportunities?",
            "How does compliance affect customer acquisition?",
            "What compliance requirements do our target customers have?"
        ]
    },
    cao: {
        title: "CAO - Administrative Excellence",
        responsibilities: [
            "HR processes and training programs",
            "Policy development and governance",
            "Contract and legal compliance",
            "Organizational change management"
        ],
        complianceImpact: {
            'ISO 9001': "HR processes, training, and competency management",
            'ISO 27001': "Security awareness training and policy enforcement",
            'SCRM/CSCRM': "Vendor contracts and legal requirements",
            'All Standards': "Documentation control and records management"
        },
        keyQuestions: [
            "How do we ensure staff competency across standards?",
            "What training programs support compliance?",
            "How do we manage organizational change for compliance?"
        ]
    },
    cto: {
        title: "CTO - Technology, Quality & Security Leadership",
        responsibilities: [
            "Technical implementation of all standards",
            "Quality assurance program integration",
            "Information security architecture",
            "Technology risk management"
        ],
        complianceImpact: {
            'All Standards': "Technical implementation and integration lead",
            'ISO 27001': "Security controls and technical measures",
            'CMMI-SW/DEV': "Software development maturity and processes",
            'CMMC L1/L2': "Technical security controls and assessment"
        },
        keyQuestions: [
            "How do we create a unified compliance architecture?",
            "What tools and systems support integrated compliance?",
            "How do we demonstrate continuous compliance?"
        ]
    }
};

const complianceData = {
    'iso9001': {
        title: "ISO 9001:2015 - Quality Management System",
        description: "International standard for quality management systems focusing on customer satisfaction and continuous improvement.",
        keyRequirements: [
            "Leadership commitment and quality policy",
            "Risk-based thinking and process approach",
            "Customer focus and satisfaction measurement",
            "Continuous improvement culture"
        ],
        executiveImpact: {
            'CEO': "Quality policy, management review, strategic direction",
            'COO': "Process management, operational control, performance",
            'CFO': "Resource allocation, cost of quality, financial processes",
            'CGO': "Customer requirements, satisfaction, market feedback",
            'CAO': "Competency management, documentation control",
            'CTO': "Technical processes, measurement systems, improvement"
        },
        integrationPoints: [
            "Process approach aligns with ISO 20000-1 and CMMI",
            "Risk management integrates with ISO 27001 and SCRM",
            "Documentation requirements support all standards"
        ]
    },
    'iso27001': {
        title: "ISO 27001:2022 - Information Security Management",
        description: "Information security management system standard protecting confidentiality, integrity, and availability.",
        keyRequirements: [
            "Risk assessment and treatment",
            "Security controls implementation (Annex A)",
            "Incident management processes",
            "Business continuity planning"
        ],
        executiveImpact: {
            'CEO': "Security governance, risk appetite, incident accountability",
            'COO': "Operational security controls, incident response",
            'CFO': "Financial data protection, fraud prevention, cyber insurance",
            'CGO': "Customer data protection, trust building",
            'CAO': "Security policies, awareness training, access control",
            'CTO': "Technical controls, architecture, vulnerability management"
        },
        integrationPoints: [
            "Risk management framework shared with ISO 9001",
            "Controls align with CMMC requirements",
            "Incident management supports ISO 20000-1"
        ]
    },
    'iso20000': {
        title: "ISO 20000-1:2018 - Service Management System",
        description: "IT service management standard ensuring consistent, quality service delivery.",
        keyRequirements: [
            "Service management system planning",
            "Service delivery processes",
            "Relationship and agreement management",
            "Service continuity and availability"
        ],
        executiveImpact: {
            'CEO': "Service strategy alignment with business",
            'COO': "Service delivery and operational management",
            'CFO': "Service cost optimization and budgeting",
            'CGO': "SLA management and customer satisfaction",
            'CAO': "Service desk and support processes",
            'CTO': "Service design and technical management"
        },
        integrationPoints: [
            "Process approach from ISO 9001",
            "Incident/problem management with ISO 27001",
            "Change management across all standards"
        ]
    },
    'cmmi-sw': {
        title: "CMMI for Software - Capability Maturity",
        description: "Framework for improving software development processes and capability.",
        keyRequirements: [
            "Process standardization and optimization",
            "Measurement and analysis",
            "Risk management",
            "Continuous process improvement"
        ],
        executiveImpact: {
            'CEO': "Innovation and competitive advantage",
            'COO': "Delivery predictability and quality",
            'CFO': "Development ROI and cost control",
            'CGO': "Product quality and customer satisfaction",
            'CAO': "Team capability and training",
            'CTO': "Technical excellence and innovation"
        },
        integrationPoints: [
            "Process improvement aligns with ISO 9001",
            "Risk management supports ISO 27001",
            "Measurement framework supports all standards"
        ]
    },
    'cmmi-dev': {
        title: "CMMI for Development - Process Maturity",
        description: "Comprehensive framework for product and service development excellence.",
        keyRequirements: [
            "Requirements development and management",
            "Project planning and monitoring",
            "Product integration and verification",
            "Process and product quality assurance"
        ],
        executiveImpact: {
            'CEO': "Strategic product development",
            'COO': "Development operations efficiency",
            'CFO': "Project cost management",
            'CGO': "Time to market and quality",
            'CAO': "Resource planning and allocation",
            'CTO': "Development process ownership"
        },
        integrationPoints: [
            "Quality assurance with ISO 9001",
            "Configuration management with ISO 27001",
            "Service transition with ISO 20000-1"
        ]
    },
    'scrm': {
        title: "SCRM/CSCRM - Supply Chain Risk Management",
        description: "Framework for managing risks in supply chain and cyber supply chain.",
        keyRequirements: [
            "Supplier risk assessment",
            "Supply chain mapping and visibility",
            "Continuous monitoring",
            "Incident response planning"
        ],
        executiveImpact: {
            'CEO': "Strategic supplier relationships",
            'COO': "Operational resilience",
            'CFO': "Financial exposure management",
            'CGO': "Customer delivery assurance",
            'CAO': "Contract and vendor management",
            'CTO': "Technical risk assessment"
        },
        integrationPoints: [
            "Risk framework from ISO 27001 and 9001",
            "Vendor management from ISO 20000-1",
            "Security requirements from CMMC"
        ]
    },
    'cmmc-l1': {
        title: "CMMC Level 1 - Basic Cyber Hygiene",
        description: "Foundational cybersecurity practices for federal contractors.",
        keyRequirements: [
            "Basic access control (FAR 52.204-21)",
            "Identification and authentication",
            "Media protection",
            "Physical protection"
        ],
        executiveImpact: {
            'CEO': "Federal contract eligibility",
            'COO': "Basic security operations",
            'CFO': "Compliance investment",
            'CGO': "Federal market access",
            'CAO': "Policy implementation",
            'CTO': "Technical controls deployment"
        },
        integrationPoints: [
            "Basic controls from ISO 27001",
            "Documentation from ISO 9001",
            "Change management from ISO 20000-1"
        ]
    },
    'cmmc-l2': {
        title: "CMMC Level 2 - Advanced Cyber Hygiene",
        description: "Comprehensive cybersecurity for protecting CUI in federal contracts.",
        keyRequirements: [
            "All NIST 800-171 requirements",
            "Security assessment and authorization",
            "Incident response capability",
            "System and information integrity"
        ],
        executiveImpact: {
            'CEO': "Strategic DoD partnerships",
            'COO': "Advanced security operations",
            'CFO': "Significant compliance investment",
            'CGO': "Premium contract eligibility",
            'CAO': "Governance and oversight",
            'CTO': "Comprehensive security program"
        },
        integrationPoints: [
            "Full alignment with ISO 27001 controls",
            "Incident response with ISO 20000-1",
            "Risk management from all standards"
        ]
    }
};