import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';
import { mockProjects, mockFeedback } from '../lib/mockData';
import { UploadPage } from './UploadPage';
import { FeedbackPage } from './FeedbackPage';
import { RepositoryPage } from './RepositoryPage';
import { SettingsPage } from './SettingsPage';
import { ProfileModal } from './ProfileModal';
import { 
  Home, 
  Upload, 
  MessageSquare, 
  FileText, 
  Settings,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  LogOut,
  Menu,
  User
} from 'lucide-react';

interface StudentDashboardProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

export function StudentDashboard({ currentView, setCurrentView }: StudentDashboardProps) {
  const { user, logout } = useAuth();
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  
  if (!user) {
    return <div>Loading...</div>;
  }
  
  // Get student's project (use optional chaining and fallbacks)
  const studentProject = mockProjects.find(p => p.studentId === user?.id) || null;
  const studentFeedback = mockFeedback.filter(f => f.toUserId === user?.id) || [];
  const unreadFeedback = studentFeedback.filter(f => !f.isRead) || [];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'planning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'planning':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const unreadCount = unreadFeedback?.length || 0;
  
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'upload', label: 'Upload Files', icon: Upload },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare, badge: unreadCount },
    { id: 'repository', label: 'Repository', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Simplified Sidebar */}
      <div className="w-64 bg-white border-r shadow-sm flex flex-col">
        <div className="border-b p-4 bg-gradient-to-r from-primary to-primary/90">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <Home className="w-4 h-4 text-accent-foreground" />
            </div>
            <div>
              <h2 className="font-semibold text-primary-foreground">CapTrack - UC</h2>
              <p className="text-sm text-accent">Student Portal</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 p-2">
          <div className="space-y-1">
            <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Navigation
            </p>
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors ${
                  currentView === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge && item.badge > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    {item.badge}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t p-2">
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-md transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Menu className="w-5 h-5 text-muted-foreground" />
            <div>
              <h1 className="text-xl font-semibold">Welcome back, {user?.name}</h1>
              <p className="text-sm text-muted-foreground">Student ID: {user?.studentId}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setProfileModalOpen(true)}
              className="flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              Profile
            </Button>
            <Badge variant="secondary">{user?.department}</Badge>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          {currentView === 'upload' && <UploadPage />}
          {currentView === 'feedback' && <FeedbackPage />}
          {currentView === 'repository' && <RepositoryPage />}
          {currentView === 'settings' && <SettingsPage />}
          {currentView === 'dashboard' && (
            <div className="p-6">{/* Dashboard content */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Project Status</CardTitle>
                      {studentProject && getStatusIcon(studentProject.status)}
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {studentProject ? studentProject.status.replace('-', ' ').toUpperCase() : 'No Project'}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Progress</CardTitle>
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{studentProject?.progress || 0}%</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Unread Feedback</CardTitle>
                      <MessageSquare className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{unreadFeedback.length}</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Advisor</CardTitle>
                      <FileText className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm font-medium">
                        {studentProject?.advisorName || 'Not Assigned'}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {studentProject && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Current Project</CardTitle>
                      <CardDescription>Your capstone project details and progress</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">{studentProject.title}</h3>
                        <Badge className={getStatusColor(studentProject.status)}>
                          {studentProject.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground">{studentProject.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{studentProject.progress}%</span>
                        </div>
                        <Progress value={studentProject.progress} />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Started: </span>
                          <span>{new Date(studentProject.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Last Updated: </span>
                          <span>{new Date(studentProject.updatedAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button onClick={() => setCurrentView('upload')}>
                          Upload Files
                        </Button>
                        <Button variant="outline" onClick={() => setCurrentView('feedback')}>
                          View Feedback
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {studentFeedback.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Feedback</CardTitle>
                      <CardDescription>Latest feedback from your advisor</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {studentFeedback.slice(0, 2).map((feedback) => (
                          <div key={feedback.id} className="border-l-2 border-primary pl-4">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-sm">{feedback.fromUserName}</span>
                              <div className="flex items-center gap-2">
                                {!feedback.isRead && (
                                  <Badge variant="destructive" className="text-xs">New</Badge>
                                )}
                                <span className="text-xs text-muted-foreground">
                                  {new Date(feedback.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {feedback.content}
                            </p>
                          </div>
                        ))}
                      </div>
                      {studentFeedback.length > 2 && (
                        <Button 
                          variant="outline" 
                          className="w-full mt-4"
                          onClick={() => setCurrentView('feedback')}
                        >
                          View All Feedback
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}
        </main>
        </div>

      {/* Profile Modal */}
      {user && (
        <ProfileModal
          isOpen={profileModalOpen}
          onClose={() => setProfileModalOpen(false)}
          user={{
            name: user.name,
            email: user.email,
            role: user.role,
            course: user.department,
            studentId: user.studentId
          }}
        />
      )}
      </div>
  );
}