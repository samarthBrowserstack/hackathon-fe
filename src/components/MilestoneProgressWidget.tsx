import React from 'react';
import { Calendar, Target, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface RiskFactor {
  id: string;
  description: string;
  impact: string;
  mitigationStatus: string;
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

interface MilestoneProgressWidgetProps {
  data?: Milestone;
}

const MilestoneProgressWidget: React.FC<MilestoneProgressWidgetProps> = ({ data }) => {
  const defaultMilestone: Milestone = {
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
        impact: "Medium",
        mitigationStatus: "NOT_STARTED"
      }
    ]
  };

  const milestone = data || defaultMilestone;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'GREEN': return 'text-green-600 bg-green-100';
      case 'YELLOW': return 'text-yellow-600 bg-yellow-100';
      case 'RED': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'GREEN': return <CheckCircle className="w-4 h-4" />;
      case 'YELLOW': return <Clock className="w-4 h-4" />;
      case 'RED': return <AlertTriangle className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  const getMitigationStatusColor = (status: string) => {
    switch (status) {
      case 'NOT_STARTED': return 'text-red-600 bg-red-50';
      case 'IN_PROGRESS': return 'text-yellow-600 bg-yellow-50';
      case 'COMPLETED': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getDaysUntilDue = (dueDateString: string) => {
    const dueDate = new Date(dueDateString);
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilDue = getDaysUntilDue(milestone.dueDate);

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Milestone Progress</h3>
        <div className={`px-3 py-1 rounded-full flex items-center space-x-1 ${getStatusColor(milestone.status)}`}>
          {getStatusIcon(milestone.status)}
          <span className="text-sm font-medium">{milestone.status}</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Milestone Details */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-1">{milestone.title}</h4>
          <p className="text-sm text-gray-600 mb-3">{milestone.description}</p>
          
          {/* Progress Bar */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">Progress</span>
              <span className="text-sm font-medium text-gray-800">{milestone.completionPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${milestone.completionPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Due Date */}
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-1" />
              <span>Due: {formatDate(milestone.dueDate)}</span>
            </div>
            <div className={`text-sm font-medium ${
              daysUntilDue > 7 ? 'text-green-600' : 
              daysUntilDue > 0 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {daysUntilDue > 0 ? `${daysUntilDue} days left` : 
               daysUntilDue === 0 ? 'Due today' : `${Math.abs(daysUntilDue)} days overdue`}
            </div>
          </div>
        </div>

        {/* Risk Factors */}
        <div className="border-t pt-4">
          <h5 className="text-sm font-semibold text-gray-800 mb-2">Risk Factors</h5>
          {milestone.riskFactors.map((risk) => (
            <div key={risk.id} className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm text-gray-700">{risk.description}</p>
                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded">
                  {risk.impact} Impact
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Mitigation Status:</span>
                <span className={`text-xs px-2 py-1 rounded-full ${getMitigationStatusColor(risk.mitigationStatus)}`}>
                  {risk.mitigationStatus.replace('_', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MilestoneProgressWidget;
