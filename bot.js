// Real Estate WhatsApp Bot Template
// Simple, Working, Production-Ready

const responses = {
  // FAQ Responses
  "hostel cost": "Hostel ₹5,000/month. Includes WiFi, food, laundry.",
  "hostel kitna": "Hostel ₹5,000/month. Includes WiFi, food, laundry.",
  "stipend": "Stipend ₹50,000/year for eligible students.",
  "scholarship": "Scholarship available. Check eligibility: [Details]",
  "course duration": "Course is 3 years full-time.",
  "admission process": "1. Online form 2. Interview 3. Document verification",
  "fees": "Total fees: ₹2.5L. Installments available.",
  "placement": "90% placement rate. Average package ₹5-6L/year.",
  "eligibility": "12th pass or equivalent. Age 17+",
  "documents needed": "10th marksheet, 12th marksheet, Aadhar, PAN, Passport photo"
};

// Qualification Questions
const qualificationQuestions = [
  "What's your name?",
  "Which course interests you? (1: Nursing, 2: Paramedical, 3: ANM)",
  "What's your budget range? (1: Below 2L, 2: 2-3L, 3: 3L+)",
  "When do you want to start? (1: January, 2: June, 3: September, 4: Unsure)",
  "Which location? (1: Mumbai, 2: Pune, 3: Bangalore)",
  "Your phone number for confirmation?"
];

// Lead Storage (Simple JSON format)
let leads = [];

// Main Bot Logic
function handleMessage(message, senderPhone) {
  
  const msg = message.toLowerCase().trim();
  
  // Check if FAQ match
  for (let key in responses) {
    if (msg.includes(key)) {
      return {
        type: "reply",
        message: `📚 ${responses[key]}`,
        priority: "normal"
      };
    }
  }
  
  // If not FAQ, start qualification
  return {
    type: "qualification",
    message: qualificationQuestions[0],
    nextStep: "collectName"
  };
}

// Lead Qualification Flow
function collectLeadData(userAnswers) {
  
  const leadData = {
    timestamp: new Date(),
    name: userAnswers[0],
    course: mapCourse(userAnswers[1]),
    budget: mapBudget(userAnswers[2]),
    timeline: mapTimeline(userAnswers[3]),
    location: mapLocation(userAnswers[4]),
    phone: userAnswers[5],
    status: "QUALIFIED",
    agentAssigned: "Pending"
  };
  
  leads.push(leadData);
  
  return {
    type: "qualified_lead",
    data: leadData,
    sendTo: "AGENT_WHATSAPP",
    message: formatLeadForAgent(leadData)
  };
}

// Helper Functions
function mapCourse(choice) {
  const courses = { "1": "Nursing", "2": "Paramedical", "3": "ANM" };
  return courses[choice] || "Unknown";
}

function mapBudget(choice) {
  const budgets = { "1": "Below 2L", "2": "2-3L", "3": "3L+" };
  return budgets[choice] || "Unknown";
}

function mapTimeline(choice) {
  const timelines = { "1": "January", "2": "June", "3": "September", "4": "Unsure" };
  return timelines[choice] || "Unknown";
}

function mapLocation(choice) {
  const locations = { "1": "Mumbai", "2": "Pune", "3": "Bangalore" };
  return locations[choice] || "Unknown";
}

// Format for Agent
function formatLeadForAgent(leadData) {
  return `
✅ NEW QUALIFIED LEAD RECEIVED!

📝 Name: ${leadData.name}
📚 Course: ${leadData.course}
💰 Budget: ${leadData.budget}
📅 Timeline: ${leadData.timeline}
📍 Location: ${leadData.location}
📱 Phone: ${leadData.phone}

Status: READY FOR FOLLOW-UP ✓

Call or message immediately to convert!
`;
}

// Export for use
module.exports = {
  handleMessage,
  collectLeadData,
  responses,
  qualificationQuestions,
  leads
};
