import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Globe, 
  Wifi, 
  WifiOff, 
  Volume2, 
  VolumeX, 
  Palette, 
  Download,
  Trash2,
  Settings as SettingsIcon,
  Shield,
  Bell,
  HardDrive
} from 'lucide-react';

interface SettingsProps {
  language: string;
  onLanguageChange: (language: string) => void;
  isOffline: boolean;
}

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी (Hindi)', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা (Bengali)', flag: '🇧🇩' },
  { code: 'te', name: 'తెలుగు (Telugu)', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ் (Tamil)', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी (Marathi)', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી (Gujarati)', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം (Malayalam)', flag: '🇮🇳' },
  { code: 'or', name: 'ଓଡ଼ିଆ (Odia)', flag: '🇮🇳' }
];

export function Settings({ language, onLanguageChange, isOffline }: SettingsProps) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [offlineModeEnabled, setOfflineModeEnabled] = useState(true);
  const [autoDownload, setAutoDownload] = useState(false);
  const [dataUsage, setDataUsage] = useState('medium');

  const storageUsed = 245; // MB
  const storageTotal = 500; // MB
  const storagePercentage = (storageUsed / storageTotal) * 100;

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <SettingsIcon className="w-5 h-5" />
            <span>Platform Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Language Settings */}
          <div className="space-y-3">
            <h3 className="font-medium flex items-center space-x-2">
              <Globe className="w-4 h-4" />
              <span>Language & Localization</span>
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Interface Language</p>
                <p className="text-sm text-muted-foreground">Choose your preferred language for the platform</p>
              </div>
              <Select value={language} onValueChange={onLanguageChange}>
                <SelectTrigger className="w-[250px]">
                  <SelectValue>
                    <div className="flex items-center space-x-2">
                      <span>{currentLanguage.flag}</span>
                      <span>{currentLanguage.name}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      <div className="flex items-center space-x-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Audio Settings */}
          <div className="space-y-3">
            <h3 className="font-medium flex items-center space-x-2">
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>Audio & Sound</span>
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Sound Effects</p>
                <p className="text-sm text-muted-foreground">Enable audio feedback and game sounds</p>
              </div>
              <Switch checked={soundEnabled} onCheckedChange={setSoundEnabled} />
            </div>
          </div>

          <Separator />

          {/* Appearance */}
          <div className="space-y-3">
            <h3 className="font-medium flex items-center space-x-2">
              <Palette className="w-4 h-4" />
              <span>Appearance</span>
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Dark Mode</p>
                <p className="text-sm text-muted-foreground">Use dark theme for better visibility in low light</p>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
          </div>

          <Separator />

          {/* Notifications */}
          <div className="space-y-3">
            <h3 className="font-medium flex items-center space-x-2">
              <Bell className="w-4 h-4" />
              <span>Notifications</span>
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Learning Reminders</p>
                <p className="text-sm text-muted-foreground">Get notified about daily learning goals</p>
              </div>
              <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Offline & Data Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {isOffline ? <WifiOff className="w-5 h-5" /> : <Wifi className="w-5 h-5" />}
            <span>Offline & Data Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Connection Status */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2">
              {isOffline ? (
                <>
                  <WifiOff className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium">Currently Offline</span>
                </>
              ) : (
                <>
                  <Wifi className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">Connected</span>
                </>
              )}
            </div>
            <Badge variant={isOffline ? "destructive" : "default"}>
              {isOffline ? 'Offline Mode' : 'Online'}
            </Badge>
          </div>

          {/* Offline Mode Settings */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Enable Offline Mode</p>
              <p className="text-sm text-muted-foreground">Download content for offline learning</p>
            </div>
            <Switch checked={offlineModeEnabled} onCheckedChange={setOfflineModeEnabled} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Auto-Download New Content</p>
              <p className="text-sm text-muted-foreground">Automatically download new games and lessons</p>
            </div>
            <Switch checked={autoDownload} onCheckedChange={setAutoDownload} />
          </div>

          {/* Data Usage */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Data Usage Preference</p>
                <p className="text-sm text-muted-foreground">Control how much data the app uses</p>
              </div>
              <Select value={dataUsage} onValueChange={setDataUsage}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Storage Management */}
          <div className="space-y-4">
            <h3 className="font-medium flex items-center space-x-2">
              <HardDrive className="w-4 h-4" />
              <span>Storage Management</span>
            </h3>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Used Storage</span>
                <span>{storageUsed} MB / {storageTotal} MB</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${storagePercentage}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download All
              </Button>
              <Button variant="outline" size="sm">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Cache
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Privacy & Security</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Data Privacy</h4>
            <p className="text-sm text-blue-700">
              All learning data is stored locally on your device. No personal information is shared without consent.
              Progress data can be optionally synced to help teachers track student development.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium">Share Progress with Teachers</p>
                <p className="text-sm text-muted-foreground">Allow teachers to view your learning progress</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium">Anonymous Usage Analytics</p>
                <p className="text-sm text-muted-foreground">Help improve the platform by sharing anonymous usage data</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>

          <div className="pt-4">
            <Button variant="outline" size="sm">
              View Privacy Policy
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle>About EduQuest</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-muted-foreground">
            <p>Version 1.0.0</p>
            <p>Gamified STEM Learning Platform for Rural Education</p>
            <p>Designed for low-cost devices with offline capabilities</p>
          </div>
          
          <div className="flex space-x-3">
            <Button variant="outline" size="sm">
              Check for Updates
            </Button>
            <Button variant="outline" size="sm">
              Help & Support
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}