import React from 'react';
import { AlertTriangle, Shield, Clock, CheckCircle, XCircle } from 'lucide-react';

interface RiskFactor {
  id: string;
  description: string;
  impact: 'Low' | 'Medium' | 'High';
  mitigationStatus: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
  category: string;
  priority: number;
}

const RiskAssessmentPanel: React.FC = () => {
  const riskFactors: RiskFactor[] = [
    {
      id: 'risk1',
      description: 'Focus on Accessibility project',
      impact: 'Medium',
      mitigationStatus: 'NOT_STARTED',
      category: 'Project Delivery',
      priority: 1
    },
    // Additional inferred risks based on the data
    {
      id: 'risk2',
      description: 'Team satisfaction below target (72% vs 80% target)',
      impact: 'Medium',
      mitigationStatus: 'IN_PROGRESS',
      category: 'Team Performance',
      priority: 2
    },
    {
      id: 'risk3',
      description: 'Velocity gap (78% vs 85% target)',
      impact: 'Low',
      mitigationStatus: 'IN_PROGRESS',
      category: 'Team Performance',
      priority: 3
    }
  ];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'text-red-600 bg-red-100 border-red-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'Low': return 'text-green-600 bg-green-100 border-green-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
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

  const getMitigationStatusIcon = (status: string) => {
    switch (status) {
      case 'NOT_STARTED': return <XCircle className="w-4 h-4" />;
      case 'IN_PROGRESS': return <Clock className="w-4 h-4" />;
      case 'COMPLETED': return <CheckCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getOverallRiskLevel = () => {
    const highRisks = riskFactors.filter(r => r.impact === 'High').length;
    const mediumRisks = riskFactors.filter(r => r.impact === 'Medium').length;
    
    if (highRisks > 0) return { level: 'High', color: 'text-red-600', bgColor: 'bg-red-100' };
    if (mediumRisks > 1) return { level: 'Medium-High', color: 'text-orange-600', bgColor: 'bg-orange-100' };
    if (mediumRisks > 0) return { level: 'Medium', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { level: 'Low', color: 'text-green-600', bgColor: 'bg-green-100' };
  };

  const overallRisk = getOverallRiskLevel();

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-orange-100 rounded-lg">
            <Shield className="w-5 h-5 text-orange-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Risk Assessment</h3>
        </div>
        <div className={`px-3 py-1 rounded-full ${overallRisk.bgColor} ${overallRisk.color}`}>
          <span className="text-sm font-medium">Overall: {overallRisk.level}</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Risk Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {riskFactors.filter(r => r.impact === 'High').length}
            </div>
            <div className="text-xs text-red-600">High Risk</div>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {riskFactors.filter(r => r.impact === 'Medium').length}
            </div>
            <div className="text-xs text-yellow-600">Medium Risk</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {riskFactors.filter(r => r.impact === 'Low').length}
            </div>
            <div className="text-xs text-green-600">Low Risk</div>
          </div>
        </div>

        {/* Risk Factors List */}
        <div className="space-y-3">
          {riskFactors
            .sort((a, b) => a.priority - b.priority)
            .map((risk) => (
              <div key={risk.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs text-gray-500">#{risk.priority}</span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {risk.category}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-800 mb-2">{risk.description}</p>
                  </div>
                  <div className={`px-2 py-1 rounded border text-xs font-medium ${getImpactColor(risk.impact)}`}>
                    {risk.impact} Impact
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Mitigation Status:</span>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getMitigationStatusColor(risk.mitigationStatus)}`}>
                    {getMitigationStatusIcon(risk.mitigationStatus)}
                    <span>{risk.mitigationStatus.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Action Items */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h5 className="text-sm font-semibold text-gray-800 mb-2">Immediate Actions Required</h5>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm text-red-600">
              <AlertTriangle className="w-4 h-4" />
              <span>Start mitigation plan for Accessibility project risk</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-yellow-600">
              <Clock className="w-4 h-4" />
              <span>Review team satisfaction improvement strategies</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessmentPanel;
