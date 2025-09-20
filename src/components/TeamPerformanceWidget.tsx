import React from 'react';
import { Users, Zap, Heart, TrendingUp } from 'lucide-react';

interface PerformanceMetric {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

interface TeamPerformance {
  engagement: number;
  satisfaction: number;
  velocity: number;
}

interface TeamPerformanceWidgetProps {
  data?: TeamPerformance;
}

const TeamPerformanceWidget: React.FC<TeamPerformanceWidgetProps> = ({ data }) => {
  const metrics: PerformanceMetric[] = [
    {
      label: 'Engagement',
      value: data?.engagement || 78,
      icon: <Heart className="w-5 h-5" />,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100'
    },
    {
      label: 'Satisfaction',
      value: data?.satisfaction || 72,
      icon: <Users className="w-5 h-5" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      label: 'Velocity',
      value: data?.velocity || 75,
      icon: <Zap className="w-5 h-5" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    }
  ];

  const getPerformanceColor = (value: number) => {
    if (value >= 80) return 'text-green-600';
    if (value >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPerformanceStatus = (value: number) => {
    if (value >= 80) return 'Excellent';
    if (value >= 70) return 'Good';
    if (value >= 60) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Team Performance</h3>
        <div className="flex items-center text-green-600">
          <TrendingUp className="w-4 h-4 mr-1" />
          <span className="text-sm font-medium">+5.2% this month</span>
        </div>
      </div>

      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${metric.bgColor} ${metric.color}`}>
                {metric.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">{metric.label}</p>
                <p className={`text-xs ${getPerformanceColor(metric.value)}`}>
                  {getPerformanceStatus(metric.value)}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    metric.value >= 80 ? 'bg-green-500' :
                    metric.value >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${metric.value}%` }}
                ></div>
              </div>
              <span className={`text-lg font-bold ${getPerformanceColor(metric.value)}`}>
                {metric.value}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Overall Team Health</span>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            <span className="text-sm font-medium text-green-600">Good</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPerformanceWidget;
