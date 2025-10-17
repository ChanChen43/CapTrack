import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { AdminSecurityModal } from './AdminSecurityModal';
import { mockSystemSettings } from '../lib/comprehensive-system-settings';
import { toast } from 'sonner@2.0.3';
import { 
  Save,
  RotateCcw,
  Database,
  Mail,
  Upload,
  Shield,
  Clock,
  AlertTriangle
} from 'lucide-react';

export function AdminSettings() {
  const [settings, setSettings] = useState(mockSystemSettings);
  const [hasChanges, setHasChanges] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [pendingChange, setPendingChange] = useState<{id: string, value: string} | null>(null);

  const updateSetting = (id: string, value: string) => {
    // Show security modal for any changes
    setPendingChange({ id, value });
    setShowSecurityModal(true);
  };

  const handleSecurityConfirm = () => {
    if (pendingChange) {
      setSettings(prev => prev.map(setting => 
        setting.id === pendingChange.id ? { ...setting, value: pendingChange.value } : setting
      ));
      setHasChanges(true);
      toast.success('Setting updated successfully!');
    }
    setPendingChange(null);
    setShowSecurityModal(false);
  };

  const handleSaveChanges = () => {
    setShowSecurityModal(true);
    setPendingChange({ id: 'save_all', value: 'true' });
  };

  const handleSecuritySaveConfirm = () => {
    if (pendingChange?.id === 'save_all') {
      setHasChanges(false);
      toast.success('All settings saved successfully!');
    }
    setPendingChange(null);
    setShowSecurityModal(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'uploads':
        return <Upload className="w-4 h-4 text-uc-blue" />;
      case 'submissions':
        return <Clock className="w-4 h-4 text-uc-gold" />;
      case 'system':
        return <Database className="w-4 h-4 text-uc-blue" />;
      case 'notifications':
        return <Mail className="w-4 h-4 text-uc-gold" />;
      case 'security':
        return <Shield className="w-4 h-4 text-red-500" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-gray-500" />;
    }
  };

  const settingsByCategory = settings.reduce((acc, setting) => {
    if (!acc[setting.category]) {
      acc[setting.category] = [];
    }
    acc[setting.category].push(setting);
    return acc;
  }, {} as Record<string, typeof settings>);

  return (
    <div className="p-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-uc-blue">System Settings</h2>
            <p className="text-muted-foreground">Configure system-wide settings and preferences</p>
          </div>
          <div className="flex items-center gap-2">
            {hasChanges && (
              <Badge variant="secondary" className="bg-uc-gold/10 text-uc-gold border-uc-gold/20">
                Unsaved Changes
              </Badge>
            )}
            <Button 
              variant="outline" 
              onClick={() => {
                setSettings(mockSystemSettings);
                setHasChanges(false);
              }}
              disabled={!hasChanges}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button 
              className="bg-gradient-uc-primary"
              disabled={!hasChanges}
              onClick={handleSaveChanges}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        <div className="grid gap-6">
          {Object.entries(settingsByCategory).map(([category, categorySettings]) => (
            <Card key={category} className="shadow-uc-blue/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-uc-blue capitalize">
                  {getCategoryIcon(category)}
                  {category} Settings
                </CardTitle>
                <CardDescription>
                  Configure {category}-related system behavior
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categorySettings.map((setting, index) => (
                    <div key={setting.id}>
                      {index > 0 && <Separator className="my-4" />}
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="font-medium">{setting.description}</div>
                          <div className="text-sm text-muted-foreground">
                            Setting key: <code className="text-xs bg-secondary px-1 rounded">{setting.key}</code>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {setting.key.includes('enabled') || setting.key.includes('notification') ? (
                            <Switch 
                              checked={setting.value === 'true'}
                              onCheckedChange={(checked) => 
                                updateSetting(setting.id, checked ? 'true' : 'false')
                              }
                            />
                          ) : (
                            <Input
                              value={setting.value}
                              onChange={(e) => updateSetting(setting.id, e.target.value)}
                              className="w-24 text-center"
                              type={setting.key.includes('size') || setting.key.includes('days') ? 'number' : 'text'}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* System Information */}
        <Card className="border-uc-gold/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-uc-gold">
              <Database className="w-4 h-4" />
              System Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">System Version:</span>
                <span className="ml-2 font-medium">CapTrack v2.1.0</span>
              </div>
              <div>
                <span className="text-muted-foreground">Database Version:</span>
                <span className="ml-2 font-medium">PostgreSQL 15.4</span>
              </div>
              <div>
                <span className="text-muted-foreground">Last Backup:</span>
                <span className="ml-2 font-medium">2024-12-11 02:00 AM</span>
              </div>
              <div>
                <span className="text-muted-foreground">System Uptime:</span>
                <span className="ml-2 font-medium">15 days, 8 hours</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <Card className="border-red-200 bg-red-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <Shield className="w-4 h-4" />
              Security Notice
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-red-700">
              Changes to system settings will affect all users. Please review carefully before saving.
              Critical settings like file size limits and security configurations should be tested in a development environment first.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Admin Security Modal */}
      <AdminSecurityModal
        isOpen={showSecurityModal}
        onClose={() => {
          setShowSecurityModal(false);
          setPendingChange(null);
        }}
        onConfirm={pendingChange?.id === 'save_all' ? handleSecuritySaveConfirm : handleSecurityConfirm}
        title="Admin Verification Required"
        message={
          pendingChange?.id === 'save_all' 
            ? "Please verify your admin credentials to save all system settings changes."
            : "Please verify your admin credentials to modify this system setting."
        }
      />
    </div>
  );
}