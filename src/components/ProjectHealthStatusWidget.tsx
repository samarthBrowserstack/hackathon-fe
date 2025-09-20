import React from 'react';
import { Shield, TrendingUp, CheckCircle, AlertTriangle } from 'lucide-react';

interface ProjectHealthData {
  projectHealth: 'GREEN' | 'YELLOW' | 'RED';
  score: number;
  lastUpdated: string;
  healthFactors: {
    velocity: { status: 'good' | 'fair' | 'poor'; value: number };
    teamPerformance: { status: 'good' | 'fair' | 'poor'; value: number };
    riskLevel: { status: 'low' | 'medium' | 'high'; count: number };
    milestoneProgress: { status: 'on-track' | 'at-risk' | 'delayed'; percentage: number };
  };
}

const ProjectHealthStatusWidget: React.FC = () => {
  const healthData: ProjectHealthData = {
    projectHealth: 'GREEN',
    score: 92,
    lastUpdated: new Date().toLocaleDateString(),
    healthFactors: {
      velocity: { status: 'good', value: 78 },
      teamPerformance: { status: 'good', value: 75 },
      riskLevel: { status: 'medium', count: 2 },
      milestoneProgress: { status: 'on-track', percentage: 60 }
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'GREEN': return { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200' };
      case 'YELLOW': return { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200' };
      case 'RED': return { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200' };
    }
  };

  const getFactorIcon = (status: string) => {
    const iconClass = "w-4 h-4";
    
    switch (status) {
      case 'good':
      case 'on-track':
      case 'low':
        return <CheckCircle className={`${iconClass} text-green-500`} />;
      case 'fair':
      case 'at-risk':
      case 'medium':
        return <AlertTriangle className={`${iconClass} text-yellow-500`} />;
      default:
        return <AlertTriangle className={`${iconClass} text-red-500`} />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const healthColors = getHealthColor(healthData.projectHealth);

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-lg ${healthColors.bg}`}>
            <Shield className={`w-5 h-5 ${healthColors.text}`} />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Project Health</h3>
        </div>
        <div className={`px-4 py-2 rounded-full border ${healthColors.bg} ${healthColors.text} ${healthColors.border}`}>
          <span className="text-sm font-bold">{healthData.projectHealth}</span>
        </div>
      </div>

      {/* Health Score */}
      <div className="text-center mb-6">
        <div className={`text-4xl font-bold ${getScoreColor(healthData.score)} mb-1`}>
          {healthData.score}
        </div>
        <div className="text-sm text-gray-500">Health Score</div>
        <div className="flex items-center justify-center mt-2">
          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
          <span className="text-sm text-green-600">+8 points this week</span>
        </div>
      </div>

      {/* Health Factors */}
      <div className="space-y-3">
        <h5 className="text-sm font-semibold text-gray-800 mb-2">Health Factors</h5>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center space-x-2">
              {getFactorIcon(healthData.healthFactors.velocity.status)}
              <span className="text-xs text-gray-700">Velocity</span>
            </div>
            <span className="text-xs font-medium text-gray-800">
              {healthData.healthFactors.velocity.value}%
            </span>
          </div>

          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center space-x-2">
              {getFactorIcon(healthData.healthFactors.teamPerformance.status)}
              <span className="text-xs text-gray-700">Team</span>
            </div>
            <span className="text-xs font-medium text-gray-800">
              {healthData.healthFactors.teamPerformance.value}%
            </span>
          </div>

          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center space-x-2">
              {getFactorIcon(healthData.healthFactors.riskLevel.status)}
              <span className="text-xs text-gray-700">Risks</span>
            </div>
            <span className="text-xs font-medium text-gray-800">
              {healthData.healthFactors.riskLevel.count} active
            </span>
          </div>

          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center space-x-2">
              {getFactorIcon(healthData.healthFactors.milestoneProgress.status)}
              <span className="text-xs text-gray-700">Progress</span>
            </div>
            <span className="text-xs font-medium text-gray-800">
              {healthData.healthFactors.milestoneProgress.percentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">Last updated: {healthData.lastUpdated}</span>
          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectHealthStatusWidget;
