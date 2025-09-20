import React from 'react';
import { Brain, TrendingUp, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import type { ProjectHealthData } from '../services/api';

interface AnalysisData {
  analysis: string;
  recommendations: string[];
  keyInsights: string[];
}

interface ProjectAnalysisSummaryProps {
  data?: ProjectHealthData | null;
}

const ProjectAnalysisSummary: React.FC<ProjectAnalysisSummaryProps> = ({ data }) => {
  const defaultAnalysisData: AnalysisData = {
    analysis: "project health is currently green. The team's velocity is good, but there's a moderate risk factor associated with the Accessibility project. There are some milestones progressing. Recommendations for improvement include increasing team velocity, assessing risk mitigation status of the 'Accessibility' project milestone, and addressing the 'Accessibility' risk factor.",
    recommendations: [
      "Increase team velocity from 78% to target 85%",
      "Start mitigation for Accessibility project risk factor",
      "Review milestone timeline for Accessibility project",
      "Monitor team satisfaction levels (currently 72%)"
    ],
    keyInsights: [
      "Project health score is strong at 92/100",
      "Team engagement is healthy at 78%",
      "67 issues are actively in progress",
      "60% completion on Accessibility milestone"
    ]
  };

  const analysisData: AnalysisData = {
    analysis: data?.analysis || defaultAnalysisData.analysis,
    recommendations: data?.metrics.recommendations?.map(rec => rec.description) || defaultAnalysisData.recommendations,
    keyInsights: data ? [
      `Project health score is ${data.projectHealth === 'GREEN' ? 'strong' : data.projectHealth === 'YELLOW' ? 'moderate' : 'concerning'} at ${data.score}/100`,
      `Team engagement is ${data.metrics.teamPerformance.engagement >= 75 ? 'healthy' : 'needs attention'} at ${data.metrics.teamPerformance.engagement}%`,
      `${data.metrics.issueStatus.inProgress} issues are actively in progress`,
      data.metrics.milestones[0] ? `${data.metrics.milestones[0].completionPercentage}% completion on ${data.metrics.milestones[0].title}` : 'No active milestones'
    ] : defaultAnalysisData.keyInsights
  };

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Brain className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">AI Analysis Summary</h3>
        </div>
        <div className="flex items-center text-green-600">
          <CheckCircle className="w-4 h-4 mr-1" />
          <span className="text-sm font-medium">Analysis Complete</span>
        </div>
      </div>

      <div className="space-y-6">
        {/* Executive Summary */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-2 flex items-center">
            <TrendingUp className="w-4 h-4 mr-1" />
            Executive Summary
          </h4>
          <p className="text-sm text-gray-700 bg-blue-50 p-4 rounded-lg leading-relaxed">
            {analysisData.analysis}
          </p>
        </div>

        {/* Key Insights */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <CheckCircle className="w-4 h-4 mr-1" />
            Key Insights
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analysisData.keyInsights.map((insight, index) => (
              <div key={index} className="flex items-start space-x-2 bg-green-50 p-3 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-gray-700">{insight}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <AlertCircle className="w-4 h-4 mr-1" />
            Priority Recommendations
          </h4>
          <div className="space-y-2">
            {analysisData.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg border-l-3 border-yellow-400">
                <span className="flex items-center justify-center w-6 h-6 bg-yellow-100 text-yellow-600 rounded-full text-xs font-bold">
                  {index + 1}
                </span>
                <p className="text-sm text-gray-700 flex-1">{recommendation}</p>
                <ArrowRight className="w-4 h-4 text-yellow-600" />
              </div>
            ))}
          </div>
        </div>

        {/* Action Items Footer */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Last Updated: {new Date().toLocaleDateString()}</span>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors">
              Generate Detailed Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectAnalysisSummary;
