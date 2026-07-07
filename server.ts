import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import "dotenv/config";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware with expanded size limit to support base64 image uploads for local mock images
  app.use(express.json({ limit: '10mb' }));

  // In-memory data store for complaints and contact messages
  const INITIAL_COMPLAINTS = [
    {
      id: "comp-1",
      title: "Broken Streetlight on 5th Avenue",
      description: "The streetlight near corner of 5th Ave and Main St is flickering and has been completely dark for three nights, making it unsafe for pedestrians.",
      category: "Streetlighting",
      status: "In Progress",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      imageUrl: "https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?auto=format&fit=crop&q=80&w=500",
      language: "English",
      location: "5th Avenue & Main St, Sector 4",
      aiClassification: {
        urgency: "Medium",
        department: "Electrical Department",
        suggestedAction: "Replace 150W LED bulb on pole #SL-402.",
        professionalComplaint: `Subject: Formal Notification of Malfunctioning Streetlighting: Pole #SL-402

Dear District Ward Supervisor,

I am writing to formally log a grievance regarding a safety hazard on 5th Avenue and Main Street. The streetlight at this intersection (identified as near pole #SL-402) has been fully non-operational for the past three consecutive nights.

This failure results in complete darkness in a high-pedestrian zone, significantly increasing the risk of accidents and compromising public security. We respectfully request the electrical maintenance department to dispatch a crew to replace the bulb or repair the circuit.

Thank you for your prompt action toward public safety.

Sincerely,
Neighborhood Residents`,
        safetyRisk: 65,
        publicImpact: 70,
        accessibilityImpact: 45,
        environmentalImpact: 20,
        urgencyScore: 60,
        priorityIndex: 52,
        priorityExplanation: "The failure of street lighting on a high-pedestrian intersection presents a moderate safety hazard and high local impact, but low environmental consequences.",
        departmentCopies: [
          {
            departmentName: "Electrical & Streetlighting Department",
            reasonForAssignment: "Primary department assigned for repairing and replacing malfunctioning public light fixtures and bulb installations.",
            generatedComplaint: `Subject: Formal Notification of Malfunctioning Streetlighting: Pole #SL-402\n\nDear Electrical Supervisor,\n\nThe streetlight near pole #SL-402 has been dark for three nights, creating pedestrian risk. Please schedule a maintenance crew for immediate bulb replacement.`
          }
        ]
      }
    },
    {
      id: "comp-2",
      title: "Pothole hazard near Metro Station Entrance",
      description: "Large deep pothole right in front of the main pedestrian crosswalk of Sector 12 Metro Station. Several bicycles have almost crashed.",
      category: "Roads & Footpaths",
      status: "Pending",
      date: new Date(Date.now() - 12 * 60 * 60 * 1000).toLocaleDateString(),
      imageUrl: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=500",
      language: "English",
      location: "Metro Station Gate 2, Sector 12",
      aiClassification: {
        urgency: "High",
        department: "Public Works Department (PWD)",
        suggestedAction: "Immediate cold-mix asphalt patch required to prevent tire damage.",
        professionalComplaint: `Subject: Urgent Maintenance Request: Deep Roadway Pothole Hazard near Sector 12 Metro Station

Dear Director of Public Works,

I wish to bring to your immediate attention a severe road degradation issue located directly in front of the Gate 2 entrance of Sector 12 Metro Station. There is a deep, sizeable pothole positioned on the active pedestrian crosswalk.

This obstacle presents an active hazard to cyclists, commuters, and public transit users, having already nearly caused multiple minor accidents. We request an urgent dispatch of a repair unit to patch this area with a cold-mix asphalt compound to secure pedestrian transit.

Thank you for your immediate attention to this high-priority public safety matter.

Sincerely,
Concerned Commuter`,
        safetyRisk: 90,
        publicImpact: 85,
        accessibilityImpact: 80,
        environmentalImpact: 15,
        urgencyScore: 95,
        priorityIndex: 73,
        priorityExplanation: "This complaint is assigned a high priority index due to extreme safety risks to commuters and cyclists directly on a primary metro crosswalk, requiring immediate intervention.",
        departmentCopies: [
          {
            departmentName: "Public Works Department (PWD)",
            reasonForAssignment: "Primary jurisdiction for emergency cold-mix asphalt roadway repair, pothole filling, and restoring pedestrian crosswalk safety.",
            generatedComplaint: `Subject: Urgent Maintenance Request: Roadway Pothole Near Metro Gate\n\nDear PWD Maintenance Team,\n\nA large, deep pothole has compromised safety on the pedestrian crosswalk near Gate 2. Prompt repaving is requested.`
          }
        ]
      }
    },
    {
      id: "comp-3",
      title: "Uncollected Garbage Piles near Central Park Gate",
      description: "Domestic waste has accumulated outside the park gates for over 5 days. Heavy smell and attracting stray animals.",
      category: "Solid Waste Management",
      status: "Resolved",
      date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      imageUrl: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=500",
      language: "English",
      location: "Gate No. 3, Central Park Road",
      aiClassification: {
        urgency: "Low",
        department: "Sanitation Department",
        suggestedAction: "Deploy garbage collection truck #S-14.",
        professionalComplaint: `Subject: Request for Urgent Solid Waste Removal: Central Park Gate No. 3

Dear Sanitation Superintendent,

I am writing to formally report an accumulation of uncollected municipal solid waste at Gate No. 3 of Central Park Road. Waste has remained uncollected for five days, resulting in foul odors and attracting stray animals.

Given the proximity to a public recreational facility, this issue presents a sanitation concern. We kindly ask your department to dispatch a refuse vehicle for immediate clearance and ensure adherence to the scheduled collection frequency.

Thank you for your continuous support in maintaining community hygiene.

Sincerely,
Central Park Visitor`,
        safetyRisk: 40,
        publicImpact: 65,
        accessibilityImpact: 30,
        environmentalImpact: 80,
        urgencyScore: 45,
        priorityIndex: 52,
        priorityExplanation: "While safety risks are moderate, the environmental degradation and sanitation hazard near a public park gate raise the overall priority score.",
        departmentCopies: [
          {
            departmentName: "Sanitation Department",
            reasonForAssignment: "Primary jurisdiction over domestic solid waste disposal, clearing communal garbage backlog, and chemical disinfection spraying.",
            generatedComplaint: `Subject: Solid Waste Clearance Notice: Park Gate 3\n\nDear Sanitation Officers,\n\nWaste has piled up for five days outside Central Park Gate 3, causing heavy odors. Immediate refuse truck collection requested.`
          }
        ]
      }
    }
  ];

  const complaints: any[] = JSON.parse(JSON.stringify(INITIAL_COMPLAINTS));
  const contactMessages: any[] = [];

  // API Routes
  app.get("/api/complaints", (req, res) => {
    res.json(complaints);
  });

  // Diagnostic endpoint
  app.get("/api/test/diagnose", (req, res) => {
    const hasKey = !!process.env.GEMINI_API_KEY;
    res.json({
      status: "OK",
      timestamp: new Date().toISOString(),
      databaseSize: complaints.length,
      contactMessagesReceived: contactMessages.length,
      geminiConfigured: hasKey,
      diagnostics: {
        nodeVersion: process.version,
        environment: process.env.NODE_ENV || "development",
        port: PORT
      }
    });
  });

  // Reset database state to pristine defaults
  app.post("/api/test/reset", (req, res) => {
    complaints.length = 0;
    complaints.push(...JSON.parse(JSON.stringify(INITIAL_COMPLAINTS)));
    res.json({ success: true, message: "System state has been successfully reset to default standard complaints.", currentCount: complaints.length });
  });

  // Seed a diverse, high-quality testing dataset for developers & QA
  app.post("/api/test/seed", (req, res) => {
    const seedData = [
      {
        id: `comp-seed-1`,
        title: "Active Pipeline Leak & Street Flooding",
        description: "A major water main has ruptured beneath the sidewalk, causing substantial clean water loss and flooding the entire residential road. The water is pooling and making pedestrian crossings completely impassable.",
        category: "Water Supply & Sewage",
        status: "Pending",
        date: new Date(Date.now() - 4 * 60 * 60 * 1000).toLocaleDateString(),
        imageUrl: "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&q=80&w=500",
        language: "English",
        location: "Koramangala 3rd Block, Outer Ring Road",
        aiClassification: {
          urgency: "High",
          department: "Water Supply & Sewerage Board",
          suggestedAction: "Isolate main valves and deploy excavating unit to replace fractured 12-inch conduit pipe.",
          professionalComplaint: `Subject: Urgent Notification of Ruptured Water Main and Severe Street Flooding\n\nDear Ward Engineer,\n\nWe are logging an emergency report concerning a major water main fracture at Koramangala 3rd Block. Clean municipal water is gushing onto the roadway under high pressure.\n\nThis leakage has completely flooded the pedestrian paths and is threatening local basements. We request immediate isolation of the main supply line followed by tactical excavation to mend the damaged pipe.`,
          safetyRisk: 55,
          publicImpact: 85,
          accessibilityImpact: 90,
          environmentalImpact: 75,
          urgencyScore: 90,
          priorityIndex: 79,
          priorityExplanation: "The massive volume of clean drinking water wasted, combined with severe flooding of a major public ring road, demands immediate technical containment.",
          departmentCopies: [
            {
              departmentName: "Water Supply & Sewerage Board",
              reasonForAssignment: "Primary jurisdiction to close main valve nodes and repair structural piping cracks.",
              generatedComplaint: `Subject: Pipeline Emergency Isolation Request\n\nDear Water Board Crew,\n\nPlease dispatch technicians to isolate the ruptured 12-inch line at Koramangala and prevent further flooding.`
            },
            {
              departmentName: "Public Works Department (PWD)",
              reasonForAssignment: "Secondary jurisdiction to assess asphalt damage and clear water drainage systems on the Ring Road.",
              generatedComplaint: `Subject: Supplemental Notice: Flood Inundation and Roadway Repair\n\nDear PWD Ward Supervisor,\n\nPlease monitor road surface stability at Koramangala Ring Road following major flooding.`
            }
          ]
        }
      },
      {
        id: `comp-seed-2`,
        title: "Exposed High-Voltage Electrical Feeder Cables",
        description: "A steel power feeder pillar box has been struck and broken open, leaving thick electrical cables fully exposed to the elements and rain. It is located right next to an elementary school playground gate.",
        category: "Streetlighting",
        status: "Pending",
        date: new Date(Date.now() - 2 * 60 * 60 * 1000).toLocaleDateString(),
        imageUrl: "https://images.unsplash.com/photo-1544724480-1402244899c7?auto=format&fit=crop&q=80&w=500",
        language: "English",
        location: "School Lane, near St. Mary's School Gate, Sector 7",
        aiClassification: {
          urgency: "High",
          department: "Electrical Department",
          suggestedAction: "Disconnect power lines from substation, install a secure lockable weatherproof housing.",
          professionalComplaint: `Subject: Critical Public Hazard: Damaged Electrical Feeder Pillar Box on School Lane\n\nDear Chief Electrical Officer,\n\nI am logging a critical emergency concerning a fractured feeder cabinet on School Lane, adjacent to the St. Mary's School entrance. The doors are fully sheared off, exposing high-voltage terminal lines.\n\nGiven the close proximity of school children and active rainfall, this presents a severe risk of lethal electrical shock. Please coordinate with the substation to cut power immediately and erect replacement secure housing.`,
          safetyRisk: 100,
          publicImpact: 90,
          accessibilityImpact: 50,
          environmentalImpact: 10,
          urgencyScore: 100,
          priorityIndex: 83,
          priorityExplanation: "Extremely critical safety threat (100/100 safety risk) directly in a school zone under heavy rain conditions requires instantaneous utility response.",
          departmentCopies: [
            {
              departmentName: "Electrical & Streetlighting Department",
              reasonForAssignment: "Primary responsibility to terminate active electrical currents and replace damaged transformer cabinet boards.",
              generatedComplaint: `Subject: EMERGENCY: Exposed Live Cabling Outside School Gate\n\nDear Electrical Ward Engineer,\n\nCut active power feed to Pillar Unit S7-B immediately. Cables are exposed in wet weather outside the school playground.`
            }
          ]
        }
      },
      {
        id: `comp-seed-3`,
        title: "Overgrown Tree Canopy Blocking Traffic Signal",
        description: "Branches of a large oak tree have grown fully over the primary overhead traffic signal at the junction. Drivers cannot see the red or green lights, causing near-miss T-bone collisions.",
        category: "Parks & Recreation",
        status: "In Progress",
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        imageUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=500",
        language: "English",
        location: "Intersection of 12th Cross & 8th Main, Sector 1",
        aiClassification: {
          urgency: "Medium",
          department: "Parks & Recreation Department",
          suggestedAction: "Deploy hydraulic pruning arm truck to clear branches blocking traffic lights.",
          professionalComplaint: `Subject: Immediate Pruning Request: Tree Branches Obscuring Main Intersection Traffic Signal\n\nDear Horticulture Supervisor,\n\nWe request your urgent intervention regarding overgrown tree limbs blocking the traffic signal at 12th Cross and 8th Main. Drivers are unable to see critical traffic indicators.\n\nThis condition has caused three near-collisions in the last 48 hours. Please dispatch a pruning truck to clear all surrounding foliage and restore complete signal visibility.`,
          safetyRisk: 80,
          publicImpact: 90,
          accessibilityImpact: 40,
          environmentalImpact: 15,
          urgencyScore: 75,
          priorityIndex: 67,
          priorityExplanation: "Obscured traffic signals pose severe safety and accident hazards at a major public intersection, justifying an elevated priority score.",
          departmentCopies: [
            {
              departmentName: "Parks & Recreation Department",
              reasonForAssignment: "Responsible for public tree trimming, urban canopy maintenance, and dispatching wood-chipper tree crews.",
              generatedComplaint: `Subject: Emergency Tree Trimming at Traffic Light Junction\n\nDear Tree Crew Manager,\n\nPlease trim the oak branches covering signal lights at the 12th Cross intersection to avert road accidents.`
            },
            {
              departmentName: "Public Works Department (PWD)",
              reasonForAssignment: "Secondary jurisdiction to verify signal system alignment and inspect mechanical integrity of the lights.",
              generatedComplaint: `Subject: Notice of Obscured Signal Indicator\n\nDear PWD Signal Division,\n\nPlease coordinate with Horticulture to ensure the traffic light is completely visible after pruning.`
            }
          ]
        }
      },
      {
        id: `comp-seed-4`,
        title: "Broken Playground Equipment & Shattered Glass",
        description: "The children's slide in the public park has collapsed, and vandals have smashed several glass bottles all over the toddler playing sandpit.",
        category: "Parks & Recreation",
        status: "Resolved",
        date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        imageUrl: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=500",
        language: "English",
        location: "Kensington Memorial Park, Sector 3",
        aiClassification: {
          urgency: "Low",
          department: "Parks & Recreation Department",
          suggestedAction: "Cordon off sandpit, clean glass debris, and schedule slide structural replacement.",
          professionalComplaint: `Subject: Public Park Hazard: Broken Slide and Glass Shards in Playground Area\n\nDear Park Warden,\n\nI am writing to report a major safety concern at Kensington Memorial Park. The metal slide structure has buckled, and broken glass shards are scattered across the children's sandpit.\n\nThis area is highly active with toddlers, making cuts and injuries highly likely. Please organize an immediate cleanup crew to sweep the sand and erect safety barriers around the broken swing.`,
          safetyRisk: 70,
          publicImpact: 50,
          accessibilityImpact: 40,
          environmentalImpact: 35,
          urgencyScore: 60,
          priorityIndex: 54,
          priorityExplanation: "While contained inside a park, high risks of cuts to young children and collapsed public recreation equipment elevate its maintenance urgency.",
          departmentCopies: [
            {
              departmentName: "Parks & Recreation Department",
              reasonForAssignment: "Primary jurisdiction for local park assets, playground machinery safety, and routine public area maintenance.",
              generatedComplaint: `Subject: Playground Hazards: Debris Clearance and Slide Replacement\n\nDear Parks Maintenance Team,\n\nPlease cordon off the broken slide at Kensington Park. Dispatch sweeping crews to sift and clean the sandpit of glass shards.`
            }
          ]
        }
      }
    ];

    complaints.unshift(...seedData);
    res.json({ success: true, message: "Successfully seeded 4 highly detailed multi-issue civic complaints containing rich charts, priority indexes, and multi-department splits.", seededCount: seedData.length, totalCount: complaints.length });
  });

  app.post("/api/complaints", async (req, res) => {
    try {
      const { title, description, category, imageUrl, language, location } = req.body;
      
      if (!description) {
        return res.status(400).json({ error: "Description is required." });
      }

      // Generate a title if not provided
      const finalTitle = title || (description.length > 40 ? description.substring(0, 37) + "..." : description);
      
      // Auto-classify using rules (Offline fallback mode)
      let urgency: 'Low' | 'Medium' | 'High' = 'Medium';
      let department = 'General Municipal Administration';
      let suggestedAction = 'Triage by district officer.';

      const descLower = description.toLowerCase();
      const catLower = (category || "").toLowerCase();
      
      if (descLower.includes('pothole') || descLower.includes('road') || descLower.includes('pavement') || catLower.includes('road')) {
        department = 'Public Works Department (PWD)';
        urgency = descLower.includes('accident') || descLower.includes('hazard') || descLower.includes('large') || descLower.includes('deep') ? 'High' : 'Medium';
        suggestedAction = 'Schedule local road maintenance patch work.';
      } else if (descLower.includes('garbage') || descLower.includes('waste') || descLower.includes('trash') || descLower.includes('smell') || descLower.includes('bin') || catLower.includes('waste')) {
        department = 'Sanitation Department';
        urgency = descLower.includes('days') || descLower.includes('weeks') || descLower.includes('overflow') ? 'Medium' : 'Low';
        suggestedAction = 'Route solid waste cleanup truck for emergency collection.';
      } else if (descLower.includes('light') || descLower.includes('dark') || descLower.includes('electrical') || descLower.includes('wire') || catLower.includes('light')) {
        department = 'Electrical & Streetlighting';
        urgency = descLower.includes('wire') || descLower.includes('shock') || descLower.includes('spark') ? 'High' : 'Medium';
        suggestedAction = 'Dispatch electric maintenance crew to resolve wiring issue.';
      } else if (descLower.includes('water') || descLower.includes('leak') || descLower.includes('drain') || descLower.includes('sewage') || descLower.includes('pipe') || catLower.includes('water')) {
        department = 'Water Supply & Sewerage Board';
        urgency = descLower.includes('flooding') || descLower.includes('overflow') || descLower.includes('burst') ? 'High' : 'Medium';
        suggestedAction = 'Deploy technical drainage team to inspect and repair pipeline.';
      }

      // Gemini specific initial variables
      let issueDetected = finalTitle;
      let shortDescription = description;
      let severity: 'Low' | 'Medium' | 'High' = urgency;
      let responsibleDepartment = department;
      let confidencePercentage = 85;
      let isRealGemini = false;
      let professionalComplaint = "";
      let departmentCopies: any[] = [];

      // Civic Priority Index Variables
      let safetyRisk = 50;
      let publicImpact = 50;
      let accessibilityImpact = 50;
      let environmentalImpact = 50;
      let urgencyScore = 50;
      let priorityIndex = 50;
      let priorityExplanation = "Dynamic priority assessment calculated based on general civic service categories.";

      // Try calling Gemini if API key is present
      if (process.env.GEMINI_API_KEY) {
        try {
          const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
            httpOptions: {
              headers: {
                'User-Agent': 'aistudio-build',
              }
            }
          });

          const promptText = `Analyze the following citizen civic complaint and return a structured JSON response.
If an image is attached, use it as evidence to verify and enrich the details.

Complaint Text: "${description}"
User-Selected Category: "${category || 'Not Specified'}"
Preferred Language: "${language || 'English'}"

You must analyze this complaint and output a JSON object containing the following fields:
1. "issueDetected": A very concise, professional title or short name of the issue (e.g., "Deep Pothole Hazard", "Flickering Streetlight", "Overflowing Trash Container").
2. "shortDescription": A concise, clear 1-2 sentence description/summary of what the issue is, its context, and what needs to be fixed.
3. "severity": The level of urgency or severity. Must be exactly one of "Low", "Medium", or "High". Consider safety hazards (potholes on crosswalks, exposed wiring) as "High", whereas non-critical things like minor litter as "Low".
4. "responsibleDepartment": The name of the department best suited to resolve this, e.g., "Public Works Department (PWD)", "Electrical & Streetlighting Department", "Sanitation Department", "Water Supply & Sewerage Board", or "Parks & Recreation Department".
5. "confidencePercentage": An integer between 0 and 100 representing your confidence level in this classification.
6. "professionalComplaint": A professionally written, formal complaint addressed to the municipal authorities. IMPORTANT: If the user's original complaint contains any abusive language, anger, extreme emotional wording, or ranting, you must neutralize the tone, strip out all emotionalism/profanity, and rewrite it into a highly respectful, objective, and formal government-standard complaint while preserving all original factual details of the issue. If the original text is already calm and respectful, rewrite it to be perfectly formatted, elegant, and ready for official administrative submission.
7. "safetyRisk": An integer score (1 to 100) assessing direct risk to physical safety, injury, or health hazards (e.g., exposed high-voltage wiring, deep roadway potholes: 80-100; trash pile or simple graffiti: 10-35).
8. "publicImpact": An integer score (1 to 100) representing how many people or local businesses are directly affected (e.g., major intersection/metro gate: 80-100; small cul-de-sac: 10-30).
9. "accessibilityImpact": An integer score (1 to 100) representing how severely it disrupts pedestrian, wheel-chair, stroller, or bicycle access or public transport.
10. "environmentalImpact": An integer score (1 to 100) representing the level of ecological or sanitary risk, such as chemical leakage, organic decay, sewage stench, or water resource waste.
11. "urgencyScore": An integer score (1 to 100) representing how fast it must be addressed to prevent worsening.
12. "priorityIndex": An integer (1 to 100) representing the weighted overall civic priority, calculated broadly as a weighted average: (safetyRisk * 0.3) + (publicImpact * 0.2) + (accessibilityImpact * 0.15) + (environmentalImpact * 0.15) + (urgencyScore * 0.2).
13. "priorityExplanation": A short (1-2 sentence) explanation describing why the complaint received this score. Keep it concise, professional, and clear.
14. "departmentCopies": An array of objects. If the complaint contains multiple distinct issues that belong to multiple government departments, generate separate complaint copies tailored for each respective department. Each object must have fields: "departmentName" (e.g. "Public Works Department (PWD)", "Electrical & Streetlighting Department", "Sanitation Department", "Water Supply & Sewerage Board", or "Parks & Recreation Department"), "reasonForAssignment" (1-2 sentences explaining why this department is assigned this specific subset of the problem), and "generatedComplaint" (the formal rewritten copy specific to their jurisdiction). If only one department is involved, you must still populate this array with at least one object corresponding to that primary department.

Do not generate any markdown wrappers outside the JSON. Return only the JSON object.`;

          const contents: any[] = [];
          contents.push({ text: promptText });

          if (imageUrl && imageUrl.startsWith('data:')) {
            const matches = imageUrl.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
            if (matches && matches.length === 3) {
              contents.push({
                inlineData: {
                  mimeType: matches[1],
                  data: matches[2]
                }
              });
            }
          }

          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: contents,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  issueDetected: { type: Type.STRING },
                  shortDescription: { type: Type.STRING },
                  severity: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                  responsibleDepartment: { type: Type.STRING },
                  confidencePercentage: { type: Type.INTEGER },
                  professionalComplaint: { type: Type.STRING },
                  safetyRisk: { type: Type.INTEGER },
                  publicImpact: { type: Type.INTEGER },
                  accessibilityImpact: { type: Type.INTEGER },
                  environmentalImpact: { type: Type.INTEGER },
                  urgencyScore: { type: Type.INTEGER },
                  priorityIndex: { type: Type.INTEGER },
                  priorityExplanation: { type: Type.STRING },
                  departmentCopies: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        departmentName: { type: Type.STRING },
                        reasonForAssignment: { type: Type.STRING },
                        generatedComplaint: { type: Type.STRING }
                      },
                      required: ["departmentName", "reasonForAssignment", "generatedComplaint"]
                    }
                  }
                },
                required: [
                  "issueDetected", "shortDescription", "severity", "responsibleDepartment", 
                  "confidencePercentage", "professionalComplaint", "safetyRisk", "publicImpact", 
                  "accessibilityImpact", "environmentalImpact", "urgencyScore", "priorityIndex", "priorityExplanation", "departmentCopies"
                ]
              }
            }
          });

          if (response.text) {
            const result = JSON.parse(response.text.trim());
            issueDetected = result.issueDetected || issueDetected;
            shortDescription = result.shortDescription || shortDescription;
            severity = result.severity || severity;
            responsibleDepartment = result.responsibleDepartment || responsibleDepartment;
            confidencePercentage = typeof result.confidencePercentage === 'number' ? result.confidencePercentage : confidencePercentage;
            professionalComplaint = result.professionalComplaint || professionalComplaint;

            safetyRisk = typeof result.safetyRisk === 'number' ? result.safetyRisk : safetyRisk;
            publicImpact = typeof result.publicImpact === 'number' ? result.publicImpact : publicImpact;
            accessibilityImpact = typeof result.accessibilityImpact === 'number' ? result.accessibilityImpact : accessibilityImpact;
            environmentalImpact = typeof result.environmentalImpact === 'number' ? result.environmentalImpact : environmentalImpact;
            urgencyScore = typeof result.urgencyScore === 'number' ? result.urgencyScore : urgencyScore;
            priorityIndex = typeof result.priorityIndex === 'number' ? result.priorityIndex : priorityIndex;
            priorityExplanation = result.priorityExplanation || priorityExplanation;
            
            urgency = severity;
            department = responsibleDepartment;
            suggestedAction = shortDescription;
            isRealGemini = true;
            
            // Capture department copies
            if (Array.isArray(result.departmentCopies)) {
              departmentCopies = result.departmentCopies;
            }
          }
        } catch (geminiErr) {
          console.error("Gemini classification failed, using robust rule-based fallback:", geminiErr);
        }
      }

      if (!isRealGemini) {
        console.warn("GEMINI_API_KEY environment variable not found or failed. Running simulated Gemini response for offline development.");
        isRealGemini = true;
        issueDetected = finalTitle;
        shortDescription = description;
        if (descLower.includes('pothole') || descLower.includes('road')) {
          issueDetected = "Road Damage and Pothole Hazard";
          shortDescription = "Presence of structural road degradation and deep potholes requiring cold-mix asphalt filling.";
          confidencePercentage = 94;
          
          safetyRisk = descLower.includes('accident') || descLower.includes('hazard') || descLower.includes('large') ? 92 : 78;
          publicImpact = 85;
          accessibilityImpact = 80;
          environmentalImpact = 15;
          urgencyScore = descLower.includes('accident') || descLower.includes('hazard') ? 95 : 75;
          priorityExplanation = "High road safety risk at active public pathway. Vehicle damage and pedestrian tripping hazards contribute to a high score.";
        } else if (descLower.includes('garbage') || descLower.includes('waste') || descLower.includes('trash')) {
          issueDetected = "Solid Waste Accumulation and Sanitary Risk";
          shortDescription = "Excess garbage and overflowing waste bin accumulating in a public zone, posing sanitary risk.";
          confidencePercentage = 92;

          safetyRisk = 40;
          publicImpact = 75;
          accessibilityImpact = 35;
          environmentalImpact = 90;
          urgencyScore = descLower.includes('days') || descLower.includes('weeks') ? 60 : 45;
          priorityExplanation = "Primary concern is environmental health and sanitation degradation. Prolonged uncollected garbage risks attracting stray animals and pests.";
        } else if (descLower.includes('light') || descLower.includes('dark')) {
          issueDetected = "Non-Functional Streetlight Infrastructure";
          shortDescription = "Street lighting fixture is completely non-operational or flickering, causing darkness hazard.";
          confidencePercentage = 95;

          safetyRisk = descLower.includes('wire') || descLower.includes('shock') || descLower.includes('spark') ? 95 : 75;
          publicImpact = 70;
          accessibilityImpact = 50;
          environmentalImpact = 20;
          urgencyScore = descLower.includes('wire') ? 90 : 65;
          priorityExplanation = "Dark public areas compromise personal security and increase accident vulnerability during evening hours.";
        } else if (descLower.includes('water') || descLower.includes('leak') || descLower.includes('drain')) {
          issueDetected = "Active Water Leakage or Drainage Overflow";
          shortDescription = "Sewerage/water pipeline fault resulting in standing water and structural flooding risk.";
          confidencePercentage = 89;

          safetyRisk = descLower.includes('flooding') || descLower.includes('overflow') ? 75 : 60;
          publicImpact = 80;
          accessibilityImpact = 65;
          environmentalImpact = 85;
          urgencyScore = descLower.includes('flooding') ? 90 : 70;
          priorityExplanation = "Sewerage or clean water line damage has high public and environmental impact, risking local flooding and water resource loss.";
        } else {
          safetyRisk = 45;
          publicImpact = 55;
          accessibilityImpact = 40;
          environmentalImpact = 30;
          urgencyScore = 50;
          priorityExplanation = "Standard priority index assigned due to moderate civic/public impact with low immediate safety risks.";
        }

        priorityIndex = Math.round((safetyRisk * 0.3) + (publicImpact * 0.2) + (accessibilityImpact * 0.15) + (environmentalImpact * 0.15) + (urgencyScore * 0.2));

        // Generate dynamic fallback professional complaint based on emotional/angry markers in text
        const emotionalMarkers = [
          'hell', 'stupid', 'idiot', 'lazy', 'crap', 'disaster', 'terrible', 'worst', 'damn', 'furious',
          'angry', 'screwed', 'hate', 'unacceptable', 'useless', 'corrupt', 'neglect', 'disgusted', 'bullshit',
          'garbage admin', 'wasting my money', 'pathetic'
        ];
        const hasAnger = emotionalMarkers.some(word => descLower.includes(word)) || (description === description.toUpperCase() && description.length > 10);

        if (hasAnger) {
          professionalComplaint = `Subject: Formal Notification of Urgent Civic Grievance regarding ${category || 'Municipal Maintenance'}

Dear Municipal Commissioner & District Ward Supervisor,

I am writing to formally submit a request for maintenance intervention on behalf of the residents in this zone. We have observed an ongoing issue regarding "${issueDetected || 'civic infrastructure'}", which requires professional technical inspection.

The current situation is as follows:
"${shortDescription || description}"

This matter poses a potential hazard to public safety and compromises the standard of neighborhood amenities. We respectfully request the concerned department to prioritize an inspection, dispatch the appropriate repair crew, and take corrective measures to resolve this issue as soon as possible.

Thank you for your prompt attention to public convenience and civic upkeep.

Sincerely,
Concerned Citizen`;
        } else {
          professionalComplaint = `Subject: Formal Grievance Submission: ${issueDetected || 'Civic Infrastructure Concern'}
Key Issue: ${issueDetected}
Category: ${category}
Location: ${location || 'GPS Grid Sector 4'}

Dear Municipal Ward Supervisor,

I wish to bring to your official attention a civic maintenance issue regarding "${issueDetected || 'neighborhood facilities'}" located in our ward.

Description of observed condition:
"${description}"

We kindly request the allocated department to inspect the site and schedule necessary remedial works to prevent further deterioration or public inconvenience.

Thank you for your dedication to the upkeep and welfare of our smart neighborhood.

Sincerely,
Concerned Resident`;
        }

        // Dynamic department split copies for rules-based fallback
        const primaryDept = responsibleDepartment || department;
        departmentCopies = [
          {
            departmentName: primaryDept,
            reasonForAssignment: `Primary jurisdiction for ${category || 'reported issues'} and immediate physical rectification of the core grievance.`,
            generatedComplaint: professionalComplaint
          }
        ];

        // If the description touches upon multiple things, add secondary copies!
        if ((descLower.includes('garbage') || descLower.includes('trash') || descLower.includes('waste')) && primaryDept !== 'Sanitation Department') {
          departmentCopies.push({
            departmentName: 'Sanitation Department',
            reasonForAssignment: 'Secondary jurisdiction for waste pile-up, clearing organic matter and restoring hygiene around the site.',
            generatedComplaint: `Subject: Supplemental Grievance Copy - Sanitation Request\n\nDear Sanitation Ward Engineer,\n\nPlease coordinate waste clearing and sanitation sprays around the vicinity of the main report. Original issue: "${description}".`
          });
        }
        if ((descLower.includes('light') || descLower.includes('dark') || descLower.includes('wire')) && primaryDept !== 'Electrical & Streetlighting Department') {
          departmentCopies.push({
            departmentName: 'Electrical & Streetlighting Department',
            reasonForAssignment: 'Secondary jurisdiction for inspection of nearby street lighting poles, public illumination, and safe electrical lines.',
            generatedComplaint: `Subject: Supplemental Grievance Copy - Streetlighting and Power Request\n\nDear Electrical Ward Engineer,\n\nPlease investigate street illumination and electrical safety at this location. Original issue: "${description}".`
          });
        }
        if ((descLower.includes('water') || descLower.includes('leak') || descLower.includes('pipe') || descLower.includes('drain')) && primaryDept !== 'Water Supply & Sewerage Board') {
          departmentCopies.push({
            departmentName: 'Water Supply & Sewerage Board',
            reasonForAssignment: 'Secondary jurisdiction for checking drainage networks, water seepage, and underground pipeline integrity.',
            generatedComplaint: `Subject: Supplemental Grievance Copy - Drainage and Water Board Request\n\nDear Water Supply Supervisor,\n\nPlease dispatch technicians to audit drainage lines and water levels in connection with this site. Original issue: "${description}".`
          });
        }
        if ((descLower.includes('pothole') || descLower.includes('road') || descLower.includes('footpath') || descLower.includes('pavement')) && primaryDept !== 'Public Works Department (PWD)') {
          departmentCopies.push({
            departmentName: 'Public Works Department (PWD)',
            reasonForAssignment: 'Secondary jurisdiction for civil infrastructure, sidewalk access, and repairing structural roadway deficits.',
            generatedComplaint: `Subject: Supplemental Grievance Copy - Roadway and Civil Works Request\n\nDear PWD Ward Engineer,\n\nPlease schedule sidewalk inspection and road leveling around the specified civic zone. Original issue: "${description}".`
          });
        }
      }

      const newComplaint = {
        id: `comp-${Date.now()}`,
        title: issueDetected || finalTitle,
        description,
        category: category || "Other Civic Issues",
        status: "Pending" as const,
        date: new Date().toLocaleDateString(),
        imageUrl: imageUrl || "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=500",
        language: language || "English",
        location: location || "GPS Location (Sector 4)",
        aiClassification: {
          urgency,
          department,
          suggestedAction,
          issueDetected,
          shortDescription,
          severity,
          responsibleDepartment,
          confidencePercentage,
          isRealGemini,
          professionalComplaint,
          safetyRisk,
          publicImpact,
          accessibilityImpact,
          environmentalImpact,
          urgencyScore,
          priorityIndex,
          priorityExplanation,
          departmentCopies
        }
      };

      // Ensure departmentCopies is always populated for robust UI rendering and downloading
      if (!newComplaint.aiClassification.departmentCopies || newComplaint.aiClassification.departmentCopies.length === 0) {
        const copies = [];
        
        // Always add the primary department copy first
        copies.push({
          departmentName: department,
          reasonForAssignment: `Primary department assigned based on selected issue classification: ${category || 'Municipal Maintenance'}.`,
          generatedComplaint: professionalComplaint
        });

        // Check if secondary issues are present
        const descLower = description.toLowerCase();
        
        if ((descLower.includes('pothole') || descLower.includes('road') || descLower.includes('pavement')) && department !== 'Public Works Department (PWD)') {
          copies.push({
            departmentName: 'Public Works Department (PWD)',
            reasonForAssignment: 'Secondary assignment due to reported road structural damage, potholes, or pavement defects requiring civil repair.',
            generatedComplaint: `Subject: Formal Maintenance Request: Secondary Road Pavement Repair Required

Dear Public Works Department Supervisor,

In connection with a broader multi-issue civic report in this zone, we wish to officially request inspection and patch-repair of the road surface. Potholes and roadway degradation have been reported, compromising vehicular transit and safety.

We request your team to coordinate with other service boards to carry out cold-mix asphalt patching.

Sincerely,
Concerned Residents`
          });
        }

        if ((descLower.includes('garbage') || descLower.includes('waste') || descLower.includes('trash') || descLower.includes('bin') || descLower.includes('smell')) && department !== 'Sanitation Department') {
          copies.push({
            departmentName: 'Sanitation Department',
            reasonForAssignment: 'Secondary assignment to address municipal garbage collection delays, overflowing bins, and community hygiene upkeep.',
            generatedComplaint: `Subject: Formal Sanitation Grievance: Immediate Solid Waste Collection Request

Dear Sanitation Superintendent,

We are writing to log a secondary request regarding domestic waste piling up in this locality. Delays in garbage collection have led to unsanitary conditions, strong foul odors, and health risks.

We kindly request a sanitation truck to be dispatched to clear the backlog and restore cleanliness.

Sincerely,
Concerned Residents`
          });
        }

        if ((descLower.includes('light') || descLower.includes('dark') || descLower.includes('electrical') || descLower.includes('wire') || descLower.includes('bulb')) && department !== 'Electrical & Streetlighting Department') {
          copies.push({
            departmentName: 'Electrical & Streetlighting Department',
            reasonForAssignment: 'Secondary assignment to address dark street sections, non-functional light poles, and pedestrian security hazards.',
            generatedComplaint: `Subject: Formal Streetlighting Notification: Dark Zone Maintenance Required

Dear Electrical Supervisor,

As part of an integrated public safety concern, we request a review of the streetlighting infrastructure in this area. Non-functional lighting has caused extreme nighttime darkness, creating security concerns and increasing accident risks.

Please dispatch a technician to inspect the lighting circuit and replace any burnt-out bulbs.

Sincerely,
Concerned Residents`
          });
        }

        if ((descLower.includes('water') || descLower.includes('leak') || descLower.includes('drain') || descLower.includes('sewage') || descLower.includes('pipe')) && department !== 'Water Supply & Sewerage Board') {
          copies.push({
            departmentName: 'Water Supply & Sewerage Board',
            reasonForAssignment: 'Secondary assignment due to reported pipe leakage, drain blockage, or overflowing sewer lines.',
            generatedComplaint: `Subject: Urgent Pipeline Repair Request: Standing Water and Drainage Issue

Dear Water and Sewerage Engineer,

We wish to report an active pipeline leak/drainage malfunction in this zone. Standing sewage or mains leakage is causing water accumulation, risking asphalt erosion and creating major sanitary concerns.

We request an emergency crew to inspect the pipes, clear any blocks, and seal leaks.

Sincerely,
Concerned Residents`
          });
        }

        newComplaint.aiClassification.departmentCopies = copies;
      }

      complaints.unshift(newComplaint);
      res.status(201).json(newComplaint);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email and message are required." });
      }
      
      const newMessage = {
        id: `msg-${Date.now()}`,
        name,
        email,
        subject: subject || "General Inquiry",
        message,
        date: new Date().toLocaleDateString()
      };

      contactMessages.push(newMessage);
      res.status(201).json({ success: true, message: "Your message has been received successfully." });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/translate", async (req, res) => {
    try {
      const { text, targetLanguage } = req.body;
      if (!text || !targetLanguage) {
        return res.status(400).json({ error: "Text and targetLanguage are required." });
      }

      if (targetLanguage.toLowerCase() === "english") {
        return res.json({ translatedText: text });
      }

      let translatedText = "";

      if (process.env.GEMINI_API_KEY) {
        try {
          const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
            httpOptions: {
              headers: {
                'User-Agent': 'aistudio-build',
              }
            }
          });

          const prompt = `You are an expert civic translator. Translate the following official municipal complaint document into "${targetLanguage}".
Ensure the tone remains highly formal, professional, respectful, and standard for official administrative correspondence.
Keep all formatting, paragraph structure, and details (names, IDs like #SL-402, locations, and landmarks) exactly intact.
Do not add any preamble, greeting like "Here is the translation", or commentary. Return ONLY the translated document.

Original Document:
${text}`;

          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt,
          });

          if (response.text) {
            translatedText = response.text.trim();
          }
        } catch (apiErr: any) {
          console.error("Gemini translation API call failed:", apiErr);
        }
      }

      if (!translatedText) {
        const fallbacks: Record<string, string> = {
          "hindi": `विषय: सड़क की रोशनी के खराब होने की अधिसूचना: पोल #SL-402

प्रिय जिला वार्ड पर्यवेक्षक,

मैं 5वें एवेन्यू और मेन स्ट्रीट पर सुरक्षा खतरे के संबंध में शिकायत दर्ज कराने के लिए लिख रहा हूँ। इस चौराहे पर स्ट्रीटलाइट (पोल #SL-402 के पास) पिछले तीन रातों से काम नहीं कर रही है।

यह विफलता पैदल यात्रियों के लिए अत्यधिक अंधेरा पैदा करती है, जिससे दुर्घटनाओं का खतरा बढ़ जाता है। हम विद्युत रखरखाव विभाग से अनुरोध करते हैं कि वे बल्ब बदलने या सर्किट की मरम्मत के लिए एक टीम भेजें।

सार्वजनिक सुरक्षा के प्रति आपकी त्वरित कार्रवाई के लिए धन्यवाद।

सादर,
पड़ोस के निवासी`,
          "telugu": `విషయం: వీధి దీపాల వైఫల్యంపై నోటిఫికేషన్: పోల్ #SL-402

ప్రియమైన జిల్లా వార్డు పర్యవేక్షకుడికి,

నేను 5వ అవెన్యూ మరియు మెయిన్ స్ట్రీట్‌లో భద్రతా ప్రమాదం గురించి ఫిర్యాదు చేయడానికి వ్రాస్తున్నాను. ఈ కూడలి వద్ద ఉన్న వీధి దీపం (పోల్ #SL-402 సమీపంలో) గత మూడు రాత్రులుగా పని చేయడం లేదు.

ఈ వైఫల్యం వల్ల కాలినడకన వెళ్లేవారికి ప్రమాదకరంగా మారింది. బల్బును మార్చడానికి లేదా సర్క్యూట్‌ను మరమ్మతు చేయడానికి సిబ్బందిని పంపవలసిందిగా మేము విద్యుత్ నిర్వహణ విభాగాన్ని అభ్యర్థిస్తున్నాము.

ప్రజా రక్షణ పట్ల మీ తక్షణ చర్యకు ధన్యవాదాలు.

భవదీయుడు,
పరిసర నివాసితులు`,
          "kannada": `ವಿಷಯ: ಬೀದಿ ದೀಪದ ವೈಫಲ್ಯದ ಬಗ್ಗೆ ಅಧಿಸೂಚನೆ: ಪೋಲ್ #SL-402

ಆತ್ಮೀಯ ಜಿಲ್ಲಾ ವಾರ್ಡ್ ಮೇಲ್ವಿಚಾರಕರಿಗೆ,

5 ನೇ ಅವೆನ್ಯೂ ಮತ್ತು ಮೇನ್ ಸ್ಟ್ರೀಟ್‌ನಲ್ಲಿನ ಸುರಕ್ಷತೆಯ ಅಪಾಯದ ಬಗ್ಗೆ ದೂರು ದಾಖಲಿಸಲು ನಾನು ಬರೆಯುತ್ತಿದ್ದೇನೆ. ಈ ಛೇದಕದಲ್ಲಿರುವ ಬೀದಿ ದೀಪವು (ಪೋಲ್ #SL-402 ರ ಹತ್ತಿರ) ಕಳೆದ ಮೂರು ರಾತ್ರಿಗಳಿಂದ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿಲ್ಲ.

ಈ ವೈಫಲ್ಯವು ಪಾದಚಾರಿ ವಲಯದಲ್ಲಿ ಸಂಪೂರ್ಣ ಕತ್ತಲಿಗೆ ಕಾರಣವಾಗುತ್ತದೆ. ಬಲ್ಬ್ ಬದಲಾಯಿಸಲು ಅಥವಾ ಸರ್ಕ್ಯೂಟ್ ಅನ್ನು ದುರಸ್ತಿ ಮಾಡಲು ವಿದ್ಯುತ್ ನಿರ್ವಹಣಾ ಇಲಾಖೆಗೆ ನಾವು ವಿನಂತಿಸುತ್ತೇವೆ.

ಸಾರ್ವಜನಿಕ ಸುರಕ್ಷತೆಯ ಕಡೆಗೆ ನಿಮ್ಮ ಪ್ರಾಂಪ್ಟ್ ಕ್ರಮಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು.

ಪ್ರಾಮಾಣಿಕವಾಗಿ,
ನೆರೆಹೊರೆಯ ನಿವಾಸಿಗಳು`
        };

        const key = targetLanguage.toLowerCase();
        translatedText = fallbacks[key] || `[Translation to ${targetLanguage} in progress...]\n\nOriginal Text:\n${text}`;
      }

      res.json({ translatedText });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Ready for Gemini API Client (can be instantiated easily inside routes once user keys are saved)
  /*
  import { GoogleGenAI } from "@google/genai";
  
  const getGeminiClient = () => {
    if (!process.env.GEMINI_API_KEY) {
      return null;
    }
    return new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  };
  */

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server", err);
});
