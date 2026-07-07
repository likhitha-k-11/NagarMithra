export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  date: string;
  imageUrl?: string;
  language: string;
  location: string;
  aiClassification?: {
    urgency: 'Low' | 'Medium' | 'High';
    department: string;
    suggestedAction: string;
    issueDetected?: string;
    shortDescription?: string;
    severity?: 'Low' | 'Medium' | 'High';
    responsibleDepartment?: string;
    confidencePercentage?: number;
    isRealGemini?: boolean;
    professionalComplaint?: string;
    safetyRisk?: number;
    publicImpact?: number;
    accessibilityImpact?: number;
    environmentalImpact?: number;
    urgencyScore?: number;
    priorityIndex?: number;
    priorityExplanation?: string;
    departmentCopies?: {
      departmentName: string;
      reasonForAssignment: string;
      generatedComplaint: string;
    }[];
  };
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}
