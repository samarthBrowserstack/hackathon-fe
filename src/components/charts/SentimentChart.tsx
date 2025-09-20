import React from 'react';
import { 
  PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  LineChart, Line,
  ResponsiveContainer, Tooltip, Legend 
} from 'recharts';

interface IssueStatus {
  open: number;
  inProgress: number;
  closed: number;
}

type ChartViewType = 'pie' | 'bar' | 'line';

interface SentimentChartProps {
  view?: ChartViewType;
  data?: IssueStatus;
}

const SentimentChart: React.FC<SentimentChartProps> = ({ view = 'pie', data: issueData }) => {
  const data = [
    { name: 'Open', value: issueData?.open || 23, color: '#EF4444' },
    { name: 'In Progress', value: issueData?.inProgress || 67, color: '#F59E0B' },
    { name: 'Closed', value: issueData?.closed || 10, color: '#10B981' }
  ];

  // Alternative data format for line/bar charts  
  const trendData = [
    { name: 'Mon', Open: 25, 'In Progress': 60, Closed: 15 },
    { name: 'Tue', Open: 20, 'In Progress': 65, Closed: 15 },
    { name: 'Wed', Open: 30, 'In Progress': 55, Closed: 15 },
    { name: 'Thu', Open: 18, 'In Progress': 70, Closed: 12 },
    { name: 'Fri', Open: issueData?.open || 23, 'In Progress': issueData?.inProgress || 67, Closed: issueData?.closed || 10 },
    { name: 'Sat', Open: 22, 'In Progress': 68, Closed: 10 },
    { name: 'Sun', Open: 20, 'In Progress': 70, Closed: 10 }
  ];

  const renderChart = () => {
    switch (view) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trendData} barGap={0}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value) => <span className="text-sm font-medium">{value}</span>}
              />
              <Bar dataKey="Open" fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="In Progress" fill="#F59E0B" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="Closed" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'line':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value) => <span className="text-sm font-medium">{value}</span>}
              />
              <Line type="monotone" dataKey="Open" stroke="#EF4444" strokeWidth={2} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="In Progress" stroke="#F59E0B" strokeWidth={2} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="Closed" stroke="#10B981" strokeWidth={2} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        );
      default: // pie chart
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="40%"
                innerRadius={60}
                outerRadius={90} 
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value}`, 'Issues']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend 
                verticalAlign="bottom"
                height={50}
                wrapperStyle={{ paddingTop: 20 }}
                formatter={(value) => <span className="text-sm font-medium">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="h-72"> 
      {renderChart()}
    </div>
  );
};

export default SentimentChart;
