import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Heart,
  Sparkles,
  User
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export const AIChatScreen = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hello Priya! I'm here to listen and support you. How are you feeling today? I noticed your stress levels were a bit elevated earlier.",
      timestamp: new Date(),
      suggestions: ["I'm feeling anxious", "Help me with breathing", "I need someone to talk to", "I'm okay, just checking in"]
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = {
        "I'm feeling anxious": {
          content: "I understand you're feeling anxious, and that's completely valid. Let's work through this together. Can you tell me what's making you feel this way? In the meantime, try taking slow, deep breaths with me.",
          suggestions: ["Start breathing exercise", "Tell me more", "I need immediate help", "What triggers my anxiety?"]
        },
        "Help me with breathing": {
          content: "Absolutely! Let's do a simple breathing exercise together. I'll guide you through the 4-7-8 technique: breathe in for 4 counts, hold for 7, exhale for 8. Ready? Let's start slowly...",
          suggestions: ["Start the exercise", "Try a different technique", "How does breathing help?", "I feel better now"]
        },
        "I need someone to talk to": {
          content: "I'm here for you, and I'm listening. Sometimes just talking about what's on your mind can help lighten the load. What's been weighing on you lately? Take your time - there's no rush.",
          suggestions: ["Family pressure", "Academic stress", "Social anxiety", "I don't know where to start"]
        },
        default: {
          content: "Thank you for sharing that with me. I'm here to support you through whatever you're experiencing. Your feelings are valid, and it's brave of you to reach out. How can I best help you right now?",
          suggestions: ["Suggest coping strategies", "Help me understand my emotions", "I need distraction", "Connect me with resources"]
        }
      };

      const response = aiResponses[content as keyof typeof aiResponses] || aiResponses.default;
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: response.content,
        timestamp: new Date(),
        suggestions: response.suggestions
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // Simulate voice recognition
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        // Could add actual speech recognition here
      }, 3000);
    }
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col">
      {/* Chat Header */}
      <Card className="wellness-card mb-4">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-3">
            <div className="w-10 h-10 wellness-gradient rounded-full flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <span>AI Wellness Companion</span>
              <div className="flex items-center space-x-2 mt-1">
                <div className="w-2 h-2 bg-wellness-energy rounded-full animate-gentle-bounce" />
                <span className="text-xs text-muted-foreground font-normal">Online & Listening</span>
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center space-x-2">
            <Badge className="bg-wellness-calm text-white">
              <Heart className="h-3 w-3 mr-1" />
              Empathetic
            </Badge>
            <Badge className="bg-secondary text-secondary-foreground">
              <Sparkles className="h-3 w-3 mr-1" />
              Confidential
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div key={message.id} className="animate-fade-in-up">
            <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} mb-2`}>
              <div className={`flex items-start space-x-2 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.type === 'user' ? 'bg-primary' : 'wellness-gradient'
                }`}>
                  {message.type === 'user' ? (
                    <User className="h-4 w-4 text-white" />
                  ) : (
                    <Bot className="h-4 w-4 text-white" />
                  )}
                </div>
                <div className={`${
                  message.type === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'
                }`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            </div>
            
            {/* Suggestions */}
            {message.suggestions && message.type === 'ai' && (
              <div className="flex flex-wrap gap-2 mt-3 ml-10">
                {message.suggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-xs h-8 px-3 border-border/50 hover:border-primary hover:bg-primary/5"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            )}
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start animate-fade-in-up">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 wellness-gradient rounded-full flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="chat-bubble-ai">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="wellness-card p-4">
        <div className="flex items-end space-x-3">
          <div className="flex-1">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Share what's on your mind..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
              className="resize-none min-h-[44px] border-border/50 focus:border-primary"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleListening}
            className={`h-11 w-11 ${isListening ? 'bg-wellness-breath text-white' : ''}`}
          >
            {isListening ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
          </Button>
          <Button
            onClick={() => handleSendMessage(inputValue)}
            disabled={!inputValue.trim() || isTyping}
            className="h-11 px-6 wellness-gradient text-white"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};