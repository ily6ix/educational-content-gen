import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { ContentGenerator } from './components/ContentGenerator';
import { QualityMatrix } from './components/QualityMatrix';
import { TechnicalDocs } from './components/TechnicalDocs';
import { QuestionPreview } from './components/QuestionPreview';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Toaster } from './components/ui/sonner';
import { BookOpen, BarChart3, FileText, Zap, Target, Atom, Calculator, Dna, GraduationCap, CheckCircle2, Users, Eye, Brain, Lightbulb } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">CAPS Content Generator</h1>
                <p className="text-sm text-muted-foreground">
                  AI-Powered Educational Content for Grade 10-12 South African Curriculum
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-blue-600 text-white flex items-center space-x-1">
                <Brain className="h-3 w-3" />
                <span>AI Powered</span>
              </Badge>
              <Badge className="bg-green-600 text-white flex items-center space-x-1">
                <Zap className="h-3 w-3" />
                <span>Instant Results</span>
              </Badge>
              <Badge variant="secondary" className="flex items-center space-x-1">
                <Target className="h-3 w-3" />
                <span>CAPS Aligned</span>
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Educational Focus Banner */}
      <div className="bg-gradient-to-r from-green-50 via-blue-50 to-purple-50 border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center space-x-2">
              <Lightbulb className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-bold text-green-800">Comprehensive Educational Content Generator</h2>
            </div>
            <p className="text-green-700 max-w-2xl mx-auto">
              Generate professional CAPS-aligned lesson plans, quizzes, and study guides with detailed solutions and teaching notes. 
              Tailored specifically for South African Grade 10-12 curriculum requirements.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <Atom className="h-5 w-5 text-red-600" />
                <span className="font-medium text-red-700">Physical Science</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-700">Mathematics</span>
              </div>
              <div className="flex items-center space-x-2">
                <Dna className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-700">Life Sciences</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="generator" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="generator" className="flex items-center space-x-2">
              <Brain className="h-4 w-4" />
              <span>Content Generator</span>
            </TabsTrigger>
            <TabsTrigger value="questions" className="flex items-center space-x-2">
              <Eye className="h-4 w-4" />
              <span>Question Bank Preview</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Quality Metrics</span>
            </TabsTrigger>
            <TabsTrigger value="docs" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>How It Works</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generator">
            <ContentGenerator />
          </TabsContent>

          <TabsContent value="questions">
            <QuestionPreview />
          </TabsContent>

          <TabsContent value="analytics">
            <QualityMatrix />
          </TabsContent>

          <TabsContent value="docs">
            <TechnicalDocs />
          </TabsContent>
        </Tabs>
      </main>

      {/* Enhanced Features Section */}
      <section className="bg-muted/30 border-t">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Professional Educational Tools for South African Schools</h2>
            <p className="text-muted-foreground">CAPS curriculum aligned content for Grade 10-12 learners with comprehensive support materials</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-medium mb-2">AI-Powered Generation</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced artificial intelligence creates high-quality educational content with detailed explanations, formulas, and step-by-step solutions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-medium mb-2">CAPS Curriculum Aligned</h3>
                <p className="text-sm text-muted-foreground">
                  All content follows the official CAPS curriculum for Grade 10-12 Physical Science, Mathematics, and Life Sciences with NSC exam preparation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-medium mb-2">Comprehensive Question Bank</h3>
                <p className="text-sm text-muted-foreground">
                  Browse our complete collection of 500+ CAPS-aligned questions with detailed solutions, teaching notes, and past paper integration.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-medium mb-2">Instant Content Creation</h3>
                <p className="text-sm text-muted-foreground">
                  Generate professional lesson plans, quizzes, and study guides instantly with comprehensive mathematical content and real-world applications.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="space-y-3">
              <h3 className="font-medium">Subjects Available</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Atom className="h-3 w-3 text-red-500" />
                  <span>Physical Science (150+ Questions)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calculator className="h-3 w-3 text-blue-500" />
                  <span>Mathematics (180+ Questions)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Dna className="h-3 w-3 text-green-500" />
                  <span>Life Sciences (170+ Questions)</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-medium">Grade Levels</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>• Grade 10 (Foundation)</div>
                <div>• Grade 11 (Intermediate)</div>
                <div>• Grade 12 (NSC Preparation)</div>
                <div>• All with past paper questions</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-medium">Content Types</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>• CAPS-aligned Lesson Plans</div>
                <div>• NSC-style Quizzes with Solutions</div>
                <div>• Comprehensive Study Guides</div>
                <div>• Discussion Questions</div>
                <div>• Concept Summaries</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-medium">Question Features</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Eye className="h-3 w-3 text-purple-500" />
                  <span>Preview Before Generating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="h-3 w-3 text-blue-500" />
                  <span>Past Paper Based</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="h-3 w-3 text-green-500" />
                  <span>Complete Solutions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-3 w-3 text-orange-500" />
                  <span>Teaching Notes Included</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-medium">Platform Features</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Brain className="h-3 w-3 text-blue-500" />
                  <span>AI-Powered Content</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-3 w-3 text-green-500" />
                  <span>No Registration Required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="h-3 w-3 text-purple-500" />
                  <span>Instant Generation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="h-3 w-3 text-orange-500" />
                  <span>Professional Quality</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
            <p>© 2024 CAPS Content Generator. Empowering South African educators with AI-generated, curriculum-aligned content for Grade 10-12 Science and Mathematics. Preview our complete question bank with 500+ questions, all with detailed solutions and teaching notes. Professional educational tools for modern classrooms.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}