import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { 
  Wind, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2,
  Heart,
  Brain,
  Flower2,
  Clock,
  CheckCircle2
} from 'lucide-react';

interface BreathingExercise {
  id: string;
  name: string;
  duration: number;
  description: string;
  pattern: string;
  color: string;
}

export const CalmModeScreen = () => {
  const [selectedExercise, setSelectedExercise] = useState<BreathingExercise | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<'inhale' | 'hold' | 'exhale' | 'rest'>('inhale');
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const [volume, setVolume] = useState([75]);

  const exercises: BreathingExercise[] = [
    {
      id: '1',
      name: '4-7-8 Breathing',
      duration: 300, // 5 minutes
      description: 'Inhale for 4, hold for 7, exhale for 8. Great for anxiety relief.',
      pattern: '4-7-8',
      color: 'bg-wellness-breath'
    },
    {
      id: '2',
      name: 'Box Breathing',
      duration: 480, // 8 minutes
      description: 'Equal counts of inhale, hold, exhale, hold. Perfect for focus.',
      pattern: '4-4-4-4',
      color: 'bg-wellness-calm'
    },
    {
      id: '3',
      name: 'Coherent Breathing',
      duration: 600, // 10 minutes
      description: 'Slow, steady 5-second inhale and exhale for balance.',
      pattern: '5-5',
      color: 'bg-wellness-energy'
    },
    {
      id: '4',
      name: 'Stress Relief',
      duration: 420, // 7 minutes
      description: 'Customized pattern based on your current stress levels.',
      pattern: 'AI-Guided',
      color: 'bg-wellness-heart'
    }
  ];

  const startExercise = (exercise: BreathingExercise) => {
    setSelectedExercise(exercise);
    setTimeRemaining(exercise.duration);
    setIsActive(true);
    setCycleCount(0);
    setCurrentPhase('inhale');
  };

  const togglePause = () => {
    setIsActive(!isActive);
  };

  const resetExercise = () => {
    setIsActive(false);
    setTimeRemaining(selectedExercise?.duration || 0);
    setCycleCount(0);
    setCurrentPhase('inhale');
  };

  const stopExercise = () => {
    setIsActive(false);
    setSelectedExercise(null);
    setTimeRemaining(0);
    setCycleCount(0);
  };

  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isActive, timeRemaining]);

  // Simulate breathing phases
  useEffect(() => {
    if (isActive && selectedExercise) {
      const phaseTimer = setInterval(() => {
        setCurrentPhase(prev => {
          switch (prev) {
            case 'inhale':
              return selectedExercise.pattern.includes('hold') ? 'hold' : 'exhale';
            case 'hold':
              return 'exhale';
            case 'exhale':
              if (selectedExercise.pattern === '4-4-4-4') {
                return 'rest';
              }
              setCycleCount(c => c + 1);
              return 'inhale';
            case 'rest':
              setCycleCount(c => c + 1);
              return 'inhale';
            default:
              return 'inhale';
          }
        });
      }, selectedExercise.pattern === '4-7-8' ? 4000 : 4000); // Simplified timing

      return () => clearInterval(phaseTimer);
    }
  }, [isActive, selectedExercise]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPhaseInstruction = () => {
    switch (currentPhase) {
      case 'inhale':
        return 'Breathe In';
      case 'hold':
        return 'Hold';
      case 'exhale':
        return 'Breathe Out';
      case 'rest':
        return 'Rest';
      default:
        return 'Ready';
    }
  };

  return (
    <div className="space-y-6">
      {!selectedExercise ? (
        <>
          {/* Welcome Section */}
          <Card className="wellness-card calm-gradient p-6 text-center">
            <div className="breathing-animation mb-4">
              <div className="w-16 h-16 mx-auto wellness-gradient rounded-full flex items-center justify-center">
                <Wind className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Calm Mode</h2>
            <p className="text-muted-foreground">Take a moment to breathe and center yourself</p>
          </Card>

          {/* AI Recommendation */}
          <Card className="wellness-card border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5 text-primary" />
                <span>AI Recommendation</span>
                <Badge className="bg-primary text-primary-foreground">Personalized</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-wellness-heart rounded-full flex items-center justify-center">
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Based on your elevated stress levels</p>
                  <p className="text-xs text-muted-foreground mb-3">
                    I recommend starting with the 4-7-8 breathing technique to help you relax quickly.
                  </p>
                  <Button 
                    size="sm" 
                    onClick={() => startExercise(exercises[0])}
                    className="wellness-gradient text-white"
                  >
                    Start Recommended Exercise
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Exercise Options */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Choose Your Practice</h3>
            {exercises.map((exercise) => (
              <Card key={exercise.id} className="wellness-card">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 ${exercise.color} rounded-full flex items-center justify-center`}>
                        <Wind className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{exercise.name}</h4>
                        <p className="text-xs text-muted-foreground mb-1">{exercise.description}</p>
                        <div className="flex items-center space-x-3">
                          <Badge variant="secondary" className="text-xs">
                            <Clock className="h-3 w-3 mr-1" />
                            {Math.floor(exercise.duration / 60)}min
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {exercise.pattern}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => startExercise(exercise)}
                      variant="outline"
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Start
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Active Exercise */}
          <Card className="wellness-card">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center space-x-2">
                <Wind className="h-6 w-6 text-primary" />
                <span>{selectedExercise.name}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              {/* Breathing Circle */}
              <div className="relative mx-auto">
                <div className={`w-48 h-48 rounded-full ${selectedExercise.color} flex items-center justify-center relative overflow-hidden ${isActive ? 'breathing-animation' : ''}`}>
                  <div className="absolute inset-0 rounded-full opacity-30">
                    <div className={`w-full h-full rounded-full ${isActive ? 'calm-pulse' : ''}`} />
                  </div>
                  <div className="text-center z-10">
                    <div className="text-white text-2xl font-bold mb-2">
                      {getPhaseInstruction()}
                    </div>
                    <div className="text-white/80 text-lg">
                      {formatTime(timeRemaining)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{cycleCount}</div>
                  <div className="text-sm text-muted-foreground">Cycles</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {Math.floor((selectedExercise.duration - timeRemaining) / 60)}m
                  </div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex justify-center space-x-4">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={togglePause}
                  className="w-16 h-16 rounded-full"
                >
                  {isActive ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={resetExercise}
                  className="w-16 h-16 rounded-full"
                >
                  <RotateCcw className="h-6 w-6" />
                </Button>
              </div>

              {/* Volume Control */}
              <div className="space-y-2">
                <div className="flex items-center justify-center space-x-2">
                  <Volume2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Guidance Volume</span>
                </div>
                <Slider
                  value={volume}
                  onValueChange={setVolume}
                  max={100}
                  step={1}
                  className="w-48 mx-auto"
                />
              </div>

              <Button 
                variant="ghost" 
                onClick={stopExercise}
                className="text-muted-foreground"
              >
                End Session
              </Button>
            </CardContent>
          </Card>

          {/* Progress Encouragement */}
          {cycleCount > 0 && (
            <Card className="wellness-card">
              <CardContent className="p-4 text-center">
                <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-wellness-energy" />
                <p className="text-sm font-medium text-foreground">Great progress!</p>
                <p className="text-xs text-muted-foreground">
                  You've completed {cycleCount} breathing cycles. Keep going!
                </p>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
};