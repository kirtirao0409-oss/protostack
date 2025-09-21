import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Heart, 
  MessageCircle, 
  Shield, 
  Flower2, 
  Home,
  Activity,
  Bot,
  AlertTriangle,
  Wind
} from 'lucide-react';
import { WellnessDashboard } from '@/components/WellnessDashboard';
import { AIChatScreen } from '@/components/AIChatScreen';
import { SOSScreen } from '@/components/SOSScreen';
import { CalmModeScreen } from '@/components/CalmModeScreen';

type Screen = 'dashboard' | 'chat' | 'sos' | 'calm';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <WellnessDashboard />;
      case 'chat':
        return <AIChatScreen />;
      case 'sos':
        return <SOSScreen />;
      case 'calm':
        return <CalmModeScreen />;
      default:
        return <WellnessDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 wellness-card rounded-none border-x-0 border-t-0 mb-6">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 wellness-gradient rounded-2xl flex items-center justify-center">
                <Flower2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Ashvas</h1>
                <p className="text-sm text-muted-foreground">Your Breath of Calm</p>
              </div>
            </div>
            <div className="w-3 h-3 bg-wellness-energy rounded-full animate-gentle-bounce" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-20">
        {renderScreen()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 wellness-card rounded-none border-x-0 border-b-0 pt-4 pb-6">
        <div className="container mx-auto px-4">
          <div className="flex justify-around items-center">
            <Button
              variant={currentScreen === 'dashboard' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentScreen('dashboard')}
              className="flex-col h-auto py-2 px-3 space-y-1"
            >
              <Activity className="h-5 w-5" />
              <span className="text-xs">Dashboard</span>
            </Button>

            <Button
              variant={currentScreen === 'chat' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentScreen('chat')}
              className="flex-col h-auto py-2 px-3 space-y-1"
            >
              <Bot className="h-5 w-5" />
              <span className="text-xs">AI Chat</span>
            </Button>

            <Button
              variant={currentScreen === 'sos' ? 'destructive' : 'ghost'}
              size="sm"
              onClick={() => setCurrentScreen('sos')}
              className="flex-col h-auto py-2 px-3 space-y-1"
            >
              <AlertTriangle className="h-5 w-5" />
              <span className="text-xs">SOS</span>
            </Button>

            <Button
              variant={currentScreen === 'calm' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setCurrentScreen('calm')}
              className="flex-col h-auto py-2 px-3 space-y-1"
            >
              <Wind className="h-5 w-5" />
              <span className="text-xs">Calm</span>
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Index;