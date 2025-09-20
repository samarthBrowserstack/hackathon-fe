import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { date: 'Week 1', velocity: 72, engagement: 75, satisfaction: 68 },
  { date: 'Week 2', velocity: 74, engagement: 76, satisfaction: 70 },
  { date: 'Week 3', velocity: 76, engagement: 77, satisfaction: 69 },
  { date: 'Week 4', velocity: 75, engagement: 78, satisfaction: 71 },
  { date: 'Week 5', velocity: 77, engagement: 78, satisfaction: 72 },
  { date: 'Week 6', velocity: 78, engagement: 79, satisfaction: 72 },
  { date: 'Week 7', velocity: 79, engagement: 78, satisfaction: 73 },
  { date: 'Week 8', velocity: 78, engagement: 78, satisfaction: 72 }
];

const TrendChart: React.FC = () => {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12 }}
            stroke="#6B7280"
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            stroke="#6B7280"
            label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            formatter={(value, name) => [`${value}%`, name]}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="velocity" 
            stroke="#3B82F6" 
            strokeWidth={3}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
            name="Team Velocity"
          />
          <Line 
            type="monotone" 
            dataKey="engagement" 
            stroke="#10B981" 
            strokeWidth={3}
            dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
            name="Team Engagement"
          />
          <Line 
            type="monotone" 
            dataKey="satisfaction" 
            stroke="#8B5CF6" 
            strokeWidth={3}
            dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
            name="Team Satisfaction"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
