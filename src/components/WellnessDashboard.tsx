import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Thermometer, 
  Activity, 
  Brain,
  TrendingUp,
  Clock
} from 'lucide-react';

interface VitalCardProps {
  title: string;
  value: string;
  unit: string;
  progress: number;
  color: string;
  icon: React.ReactNode;
  status: 'good' | 'moderate' | 'alert';
}

const VitalCard = ({ title, value, unit, progress, color, icon, status }: VitalCardProps) => {
  const statusColors = {
    good: 'bg-wellness-energy text-white',
    moderate: 'bg-accent text-accent-foreground',
    alert: 'bg-destructive text-destructive-foreground'
  };

  return (
    <Card className="wellness-card animate-fade-in-up">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          <div className={`vitals-circle ${color} relative`}>
            <div className="calm-pulse" style={{ backgroundColor: `hsl(var(--${color.replace('bg-', '')}))` }} />
            {icon}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-bold text-foreground">{value}</span>
              <span className="text-sm text-muted-foreground">{unit}</span>
            </div>
          </div>
          <div className="space-y-2">
            <Progress value={progress} className="h-2" />
            <Badge className={`text-xs ${statusColors[status]}`}>
              {status === 'good' ? 'Healthy' : status === 'moderate' ? 'Monitor' : 'Alert'}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const WellnessDashboard = () => {
  const vitals = [
    {
      title: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      progress: 75,
      color: 'bg-wellness-heart',
      icon: <Heart className="h-5 w-5 text-white" />,
      status: 'good' as const
    },
    {
      title: 'Body Temperature',
      value: '98.6',
      unit: '°F',
      progress: 90,
      color: 'bg-wellness-energy',
      icon: <Thermometer className="h-5 w-5 text-white" />,
      status: 'good' as const
    },
    {
      title: 'Stress Level',
      value: '4.2',
      unit: '/10',
      progress: 42,
      color: 'bg-wellness-calm',
      icon: <Brain className="h-5 w-5 text-white" />,
      status: 'moderate' as const
    },
    {
      title: 'Activity',
      value: '8,432',
      unit: 'steps',
      progress: 65,
      color: 'bg-wellness-breath',
      icon: <Activity className="h-5 w-5 text-white" />,
      status: 'good' as const
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="wellness-card calm-gradient p-6 text-center">
        <div className="breathing-animation mb-4">
          <div className="w-16 h-16 mx-auto wellness-gradient rounded-full flex items-center justify-center">
            <Heart className="h-8 w-8 text-white" />
          </div>
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Good Morning, Priya</h2>
        <p className="text-muted-foreground">Your wellness companion is here for you</p>
        <div className="flex items-center justify-center space-x-2 mt-3">
          <div className="w-2 h-2 bg-wellness-energy rounded-full animate-gentle-bounce" />
          <span className="text-sm text-muted-foreground">Wearable Connected</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        {vitals.map((vital, index) => (
          <VitalCard
            key={vital.title}
            {...vital}
          />
        ))}
      </div>

      {/* Today's Insights */}
      <Card className="wellness-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span>Today's Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-3 h-3 bg-wellness-energy rounded-full mt-2" />
            <div>
              <p className="text-sm font-medium text-foreground">Stress levels slightly elevated</p>
              <p className="text-xs text-muted-foreground">Consider a 5-minute breathing exercise</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-3 h-3 bg-wellness-breath rounded-full mt-2" />
            <div>
              <p className="text-sm font-medium text-foreground">Great heart rate variability</p>
              <p className="text-xs text-muted-foreground">Your body is recovering well</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-3 h-3 bg-wellness-calm rounded-full mt-2" />
            <div>
              <p className="text-sm font-medium text-foreground">Sleep quality improving</p>
              <p className="text-xs text-muted-foreground">7.5 hours of quality sleep last night</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="wellness-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-primary" />
            <span>Recent Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-wellness-calm rounded-full flex items-center justify-center">
                <Brain className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium">Meditation Session</p>
                <p className="text-xs text-muted-foreground">10 minutes • 2 hours ago</p>
              </div>
            </div>
            <Badge className="bg-wellness-calm text-white">Completed</Badge>
          </div>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-wellness-breath rounded-full flex items-center justify-center">
                <Activity className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium">Breathing Exercise</p>
                <p className="text-xs text-muted-foreground">5 minutes • 4 hours ago</p>
              </div>
            </div>
            <Badge className="bg-wellness-breath text-white">Completed</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};