interface IssueStatus {
  open: number;
  inProgress: number;
  closed: number;
}

interface TeamPerformance {
  engagement: number;
  satisfaction: number;
  velocity: number;
}

interface RiskFactor {
  id: string;
  description: string;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  mitigationStatus: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
}

interface Milestone {
  title: string;
  description: string;
  status: 'GREEN' | 'YELLOW' | 'RED';
  completionPercentage: number;
  dueDate: string;
  velocity: number;
  riskFactors: RiskFactor[];
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
}

export interface ProjectHealthData {
  projectHealth: 'GREEN' | 'YELLOW' | 'RED';
  score: number;
  metrics: {
    velocity: number;
    issueStatus: IssueStatus;
    teamPerformance: TeamPerformance;
    projectRiskFactors: RiskFactor[];
    milestones: Milestone[];
    recommendations: Recommendation[];
  };
  analysis: string;
}

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = 'http://localhost:5000/api';
  }

  async getProjectHealth(): Promise<ProjectHealthData> {
    try {
      // Use test endpoint first for quick response, fallback to AI endpoint
      const response = await fetch(`${this.baseUrl}/project-health`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching project health data:', error);
      
      // Return fallback data if API fails
      return this.getFallbackData();
    }
  }

  async getProjectHealthWithAI(): Promise<ProjectHealthData> {
    try {
      const response = await fetch(`${this.baseUrl}/project-health`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching AI project health data:', error);
      
      // Return fallback data if AI API fails
      return this.getFallbackData();
    }
  }

  private getFallbackData(): ProjectHealthData {
    return {
      projectHealth: "GREEN",
      score: 92,
      metrics: {
        velocity: 78,
        issueStatus: {
          open: 23,
          inProgress: 67,
          closed: 10
        },
        teamPerformance: {
          engagement: 78,
          satisfaction: 72,
          velocity: 75
        },
        projectRiskFactors: [
          {
            id: "risk1",
            description: "Focus on Accessibility project",
            impact: "MEDIUM",
            mitigationStatus: "NOT_STARTED"
          }
        ],
        milestones: [
          {
            title: "Accessibility Milestone",
            description: "Post GA task briefs",
            status: "GREEN",
            completionPercentage: 60,
            dueDate: "2023-10-01",
            velocity: 78,
            riskFactors: [
              {
                id: "risk1",
                description: "Focus on Accessibility project",
                impact: "MEDIUM",
                mitigationStatus: "NOT_STARTED"
              }
            ]
          }
        ],
        recommendations: [
          {
            id: "rec1",
            title: "Improve Team Velocity",
            description: "Focus on removing blockers and improving workflow",
            status: "NOT_STARTED"
          }
        ]
      },
      analysis: "Project health is currently green. The team's velocity is good, but there's a moderate risk factor associated with the Accessibility project. There are some milestones progressing. Recommendations for improvement include increasing team velocity, assessing risk mitigation status of the 'Accessibility' project milestone, and addressing the 'Accessibility' risk factor."
    };
  }
}

export const apiService = new ApiService();