import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Phone, 
  MessageSquare, 
  Shield, 
  Clock,
  UserPlus,
  Edit3,
  PhoneCall
} from 'lucide-react';

interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  type: 'call' | 'sms';
}

export const SOSScreen = () => {
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([
    {
      id: '1',
      name: 'Mom',
      relation: 'Mother',
      phone: '+91 98765 43210',
      type: 'call'
    },
    {
      id: '2',
      name: 'Dr. Sharma',
      relation: 'Family Doctor',
      phone: '+91 87654 32109',
      type: 'call'
    },
    {
      id: '3',
      name: 'Best Friend - Arjun',
      relation: 'Close Friend',
      phone: '+91 76543 21098',
      type: 'sms'
    }
  ]);

  const [sosActivated, setSosActivated] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleSOSActivation = () => {
    setSosActivated(true);
    setCountdown(10);
    
    // Countdown timer
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Simulate sending alerts
          setTimeout(() => {
            setSosActivated(false);
          }, 3000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelSOS = () => {
    setSosActivated(false);
    setCountdown(0);
  };

  const triggerEmergencyContact = (contact: EmergencyContact) => {
    // Simulate emergency contact
    console.log(`Contacting ${contact.name} via ${contact.type}`);
  };

  return (
    <div className="space-y-6">
      {/* SOS Emergency Button */}
      <Card className={`wellness-card ${sosActivated ? 'sos-gradient border-destructive' : ''}`}>
        <CardHeader className="text-center">
          <CardTitle className={`flex items-center justify-center space-x-2 ${sosActivated ? 'text-white' : ''}`}>
            <Shield className="h-6 w-6" />
            <span>Emergency SOS</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          {!sosActivated ? (
            <>
              <p className="text-muted-foreground text-sm">
                Press and hold for 3 seconds to activate emergency alert
              </p>
              <Button
                size="lg"
                className="w-32 h-32 rounded-full bg-destructive hover:bg-destructive/90 text-white shadow-[var(--shadow-glow)]"
                onMouseDown={() => {
                  const timer = setTimeout(handleSOSActivation, 3000);
                  const handleMouseUp = () => {
                    clearTimeout(timer);
                    document.removeEventListener('mouseup', handleMouseUp);
                  };
                  document.addEventListener('mouseup', handleMouseUp);
                }}
              >
                <div className="text-center">
                  <AlertTriangle className="h-8 w-8 mb-1" />
                  <div className="text-sm font-semibold">SOS</div>
                </div>
              </Button>
              <p className="text-xs text-muted-foreground">
                Your trusted contacts will be notified immediately
              </p>
            </>
          ) : (
            <>
              <div className="space-y-4">
                <div className="text-white">
                  <AlertTriangle className="h-12 w-12 mx-auto mb-2 animate-gentle-bounce" />
                  <h3 className="text-lg font-semibold">SOS Activated</h3>
                  <p className="text-sm opacity-90">Alerting your emergency contacts...</p>
                </div>
                {countdown > 0 && (
                  <div className="text-white">
                    <div className="text-3xl font-bold">{countdown}</div>
                    <p className="text-sm">Sending alerts in...</p>
                  </div>
                )}
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-destructive"
                  onClick={cancelSOS}
                >
                  Cancel SOS
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="wellness-card">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-wellness-breath rounded-full flex items-center justify-center mx-auto mb-3">
              <Phone className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Crisis Helpline</h3>
            <p className="text-xs text-muted-foreground mb-3">24/7 Support</p>
            <Button size="sm" variant="outline" className="w-full">
              Call Now
            </Button>
          </CardContent>
        </Card>

        <Card className="wellness-card">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-wellness-calm rounded-full flex items-center justify-center mx-auto mb-3">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Chat Support</h3>
            <p className="text-xs text-muted-foreground mb-3">Anonymous Help</p>
            <Button size="sm" variant="outline" className="w-full">
              Start Chat
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Contacts */}
      <Card className="wellness-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Phone className="h-5 w-5 text-primary" />
              <span>Emergency Contacts</span>
            </div>
            <Button size="sm" variant="outline">
              <UserPlus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {emergencyContacts.map((contact) => (
            <div key={contact.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">
                    {contact.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm">{contact.name}</p>
                  <p className="text-xs text-muted-foreground">{contact.relation}</p>
                  <p className="text-xs text-muted-foreground">{contact.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={contact.type === 'call' ? 'bg-wellness-breath text-white' : 'bg-wellness-calm text-white'}>
                  {contact.type === 'call' ? (
                    <>
                      <PhoneCall className="h-3 w-3 mr-1" />
                      Call
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-3 w-3 mr-1" />
                      SMS
                    </>
                  )}
                </Badge>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => triggerEmergencyContact(contact)}
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="wellness-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-primary" />
            <span>Recent SOS Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No recent SOS activity</p>
            <p className="text-xs mt-1">Your safety is our priority</p>
          </div>
        </CardContent>
      </Card>

      {/* Safety Tips */}
      <Card className="wellness-card">
        <CardHeader>
          <CardTitle className="text-sm">Safety Reminders</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-wellness-energy rounded-full mt-2" />
            <p className="text-sm text-muted-foreground">Keep your emergency contacts updated</p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-wellness-breath rounded-full mt-2" />
            <p className="text-sm text-muted-foreground">SOS alerts work even when app is closed</p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-wellness-calm rounded-full mt-2" />
            <p className="text-sm text-muted-foreground">Double-tap power button for quick SOS</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};