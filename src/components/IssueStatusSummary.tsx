import React from 'react';
import { Clock, CheckCircle, PlayCircle, AlertCircle } from 'lucide-react';

interface IssueStatus {
  open: number;
  inProgress: number;
  closed: number;
}

const IssueStatusSummary: React.FC = () => {
  const issueData: IssueStatus = {
    open: 23,
    inProgress: 67,
    closed: 10
  };

  const totalIssues = issueData.open + issueData.inProgress + issueData.closed;

  const getPercentage = (value: number) => {
    return Math.round((value / totalIssues) * 100);
  };

  const statusItems = [
    {
      label: 'Open',
      count: issueData.open,
      percentage: getPercentage(issueData.open),
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      borderColor: 'border-red-200',
      icon: <AlertCircle className="w-5 h-5" />
    },
    {
      label: 'In Progress',
      count: issueData.inProgress,
      percentage: getPercentage(issueData.inProgress),
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      borderColor: 'border-yellow-200',
      icon: <PlayCircle className="w-5 h-5" />
    },
    {
      label: 'Closed',
      count: issueData.closed,
      percentage: getPercentage(issueData.closed),
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      borderColor: 'border-green-200',
      icon: <CheckCircle className="w-5 h-5" />
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Issue Status Summary</h3>
        <div className="flex items-center text-gray-600">
          <Clock className="w-4 h-4 mr-1" />
          <span className="text-sm">Total: {totalIssues}</span>
        </div>
      </div>

      <div className="space-y-4">
        {statusItems.map((item, index) => (
          <div key={index} className={`border rounded-lg p-4 ${item.borderColor} ${item.bgColor}`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className={item.color}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{item.label}</h4>
                  <p className="text-sm text-gray-600">{item.count} issues</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${item.color}`}>
                  {item.percentage}%
                </div>
                <div className="text-xs text-gray-500">of total</div>
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="w-full bg-white rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  item.label === 'Open' ? 'bg-red-500' :
                  item.label === 'In Progress' ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary stats */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="text-center">
            <div className="text-lg font-bold text-yellow-600">
              {Math.round((issueData.inProgress / totalIssues) * 100)}%
            </div>
            <div className="text-gray-500">Active Work</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">
              {Math.round((issueData.closed / (issueData.closed + issueData.inProgress)) * 100)}%
            </div>
            <div className="text-gray-500">Completion Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueStatusSummary;
