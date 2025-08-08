import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Download, Copy, Zap, BookOpen, Eye, Star, ExternalLink, Video, Globe, Users, CheckCircle2, Clock, Sparkles, Brain, Target, Lightbulb } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

import { TEMPLATES, SUBJECTS, GRADE_LEVELS, STUDY_RESOURCES } from './content-generator/constants';
import { GeneratedContent, GenerationMetrics } from './content-generator/types';
import { 
  generateDetailedQuiz, 
  generateDetailedStudyGuide, 
  generateDetailedLessonPlan, 
  generateDetailedDiscussionPrompts, 
  generateDetailedConceptSummary 
} from './content-generator/template-generators';

export function ContentGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('lesson-plan');
  const [parameters, setParameters] = useState<Record<string, string>>({});
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationHistory, setGenerationHistory] = useState<GeneratedContent[]>([]);

  const generateContent = async () => {
    // Validate required parameters
    if (!parameters.subject || !parameters.topic || !parameters.grade) {
      toast.error('⚠️ Please select subject, grade level, and CAPS topic before generating content');
      return;
    }

    setIsGenerating(true);
    const startTime = Date.now();
    
    try {
      console.log('Starting content generation with parameters:', {
        template: selectedTemplate,
        subject: parameters.subject,
        grade: parameters.grade,
        topic: parameters.topic
      });

      // Generate content based on specific parameters
      const result = generateCAPSContent(selectedTemplate, parameters);
      
      if (!result || !result.content) {
        throw new Error('No content generated');
      }

      const { content, formattedContent } = result;
      const endTime = Date.now();
      
      // Calculate meaningful content metrics
      const contentLength = content.length;
      const elementsGenerated = content.split('\n').filter(line => line.trim().length > 0).length;
      
      const metrics: GenerationMetrics = {
        timeToGenerate: endTime - startTime,
        contentLength,
        elementsGenerated
      };

      const newContent: GeneratedContent = {
        content,
        formattedContent,
        template: selectedTemplate,
        parameters: { ...parameters },
        metrics,
        timestamp: new Date()
      };

      console.log('Content generated successfully:', {
        contentLength,
        elementsGenerated,
        timeToGenerate: metrics.timeToGenerate
      });

      setGeneratedContent(newContent);
      setGenerationHistory(prev => [newContent, ...prev.slice(0, 9)]);
      
      // Success notification with specific content details
      const subjectName = SUBJECTS[parameters.subject as keyof typeof SUBJECTS]?.name;
      const templateName = TEMPLATES[selectedTemplate as keyof typeof TEMPLATES]?.name;
      
      toast.success(`✨ ${templateName} for Grade ${parameters.grade} ${subjectName} - ${parameters.topic} generated successfully!`);
      
      // Scroll to generated content
      setTimeout(() => {
        const contentElement = document.getElementById('generated-content');
        if (contentElement) {
          contentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      
    } catch (error) {
      console.error('Content generation error:', error);
      toast.error(`❌ Failed to generate content: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateCAPSContent = (template: string, params: Record<string, string>): { content: string; formattedContent: React.ReactNode } => {
    const subject = params.subject;
    const topic = params.topic;
    const grade = params.grade;
    
    console.log(`Generating ${template} content for:`, { subject, topic, grade });
    
    // Ensure we have all required parameters for content generation
    if (!subject || !topic || !grade) {
      throw new Error('Missing required parameters: subject, topic, and grade are all required');
    }
    
    // Validate subject exists
    if (!SUBJECTS[subject as keyof typeof SUBJECTS]) {
      throw new Error(`Invalid subject: ${subject}`);
    }
    
    // Validate grade exists
    if (!GRADE_LEVELS.includes(grade)) {
      throw new Error(`Invalid grade: ${grade}`);
    }
    
    try {
      // Generate content based on template type with specific CAPS alignment
      switch (template) {
        case 'lesson-plan':
          console.log('Generating lesson plan...');
          return generateDetailedLessonPlan(subject, topic, grade, params);
          
        case 'quiz':
          console.log('Generating quiz...');
          return generateDetailedQuiz(subject, topic, grade, params);
          
        case 'study-guide':
          console.log('Generating study guide...');
          return generateDetailedStudyGuide(subject, topic, grade, params);
          
        case 'discussion-prompts':
          console.log('Generating discussion prompts...');
          return generateDetailedDiscussionPrompts(subject, topic, grade, params);
          
        case 'concept-summary':
          console.log('Generating concept summary...');
          return generateDetailedConceptSummary(subject, topic, grade, params);
          
        default:
          console.log('Using fallback content generation...');
          // Fallback with basic content generation
          const subjectName = SUBJECTS[subject as keyof typeof SUBJECTS]?.name || subject;
          const templateName = TEMPLATES[template as keyof typeof TEMPLATES]?.name || template;
          
          const basicContent = `# Grade ${grade} ${subjectName}: ${topic}

## ${templateName}

### Overview
This ${templateName.toLowerCase()} covers the key concepts of **${topic}** as outlined in the CAPS curriculum for Grade ${grade} ${subjectName}.

### Learning Objectives
By the end of this content, students will be able to:
- Understand the fundamental principles of ${topic}
- Apply knowledge of ${topic} to solve problems
- Analyze real-world applications of ${topic}
- Demonstrate mastery of ${topic} concepts

### Key Concepts
The following concepts are covered in this ${templateName.toLowerCase()}:
1. **Definition and Overview**: What is ${topic}?
2. **Core Principles**: The fundamental ideas behind ${topic}
3. **Applications**: How ${topic} is used in real-world situations
4. **Problem-Solving**: Using ${topic} to solve mathematical/scientific problems

### CAPS Alignment
This content is specifically designed to meet the requirements of:
- **Subject**: ${subjectName}
- **Grade**: ${grade}
- **Topic**: ${topic}
- **Curriculum**: CAPS (Curriculum and Assessment Policy Statement)

### Assessment
Students can be assessed on their understanding of ${topic} through:
- Multiple choice questions
- Problem-solving exercises
- Practical applications
- Written explanations

### Resources
Additional resources for studying ${topic}:
- CAPS curriculum documents
- Prescribed textbooks
- Online educational materials
- Past examination papers

### Conclusion
${topic} is an important concept in Grade ${grade} ${subjectName}. Students should focus on understanding the core principles and practicing applications to develop mastery.

---
*Generated by CAPS Content Generator - Professional educational content for South African curriculum*`;

          return { 
            content: basicContent,
            formattedContent: (
              <div className="prose max-w-none space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
                  <h1 className="text-2xl font-bold text-blue-900 mb-2">Grade {grade} {subjectName}: {topic}</h1>
                  <h2 className="text-xl text-purple-800">{templateName}</h2>
                </div>
                
                <div className="bg-white p-6 rounded-lg border">
                  <div className="whitespace-pre-line">{basicContent}</div>
                </div>
              </div>
            )
          };
      }
    } catch (generatorError) {
      console.error(`Error in ${template} generator:`, generatorError);
      throw new Error(`Failed to generate ${template}: ${generatorError instanceof Error ? generatorError.message : 'Generator error'}`);
    }
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content).then(() => {
      toast.success('📋 Content copied to clipboard!');
    }).catch(err => {
      console.error('Failed to copy to clipboard:', err);
      toast.error('Failed to copy content to clipboard');
    });
  };

  const exportAsPDF = () => {
    if (!generatedContent) {
      toast.error('No content to export');
      return;
    }
    
    // Create a downloadable text file for now
    const blob = new Blob([generatedContent.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedContent.template}-grade-${generatedContent.parameters.grade}-${generatedContent.parameters.topic.replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('📄 Content exported as text file!');
  };

  const template = TEMPLATES[selectedTemplate as keyof typeof TEMPLATES];
  const selectedSubject = parameters.subject ? SUBJECTS[parameters.subject as keyof typeof SUBJECTS] : null;
  const availableTopics = selectedSubject && parameters.grade ? selectedSubject.topics[parseInt(parameters.grade) as keyof typeof selectedSubject.topics] || [] : [];

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'interactive': return Globe;
      case 'textbook': return BookOpen;
      case 'portal': return Users;
      default: return ExternalLink;
    }
  };

  // Check if form is complete for generation
  const canGenerate = parameters.subject && parameters.topic && parameters.grade && !isGenerating;
  const selectedSubjectName = selectedSubject?.name || '';
  const selectedTopicDisplay = parameters.topic || 'Select topic';

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Brain className="h-8 w-8 text-blue-600" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            AI-Powered Educational Content Generator
          </h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          Generate professional, CAPS-aligned educational materials instantly. Select your subject, grade level, and topic to create 
          comprehensive lesson plans, quizzes, and study guides with detailed solutions and teaching notes.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Badge className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2">
            <Brain className="h-4 w-4 mr-2" />
            AI Generated
          </Badge>
          <Badge className="bg-green-600 hover:bg-green-700 text-white px-4 py-2">
            <Target className="h-4 w-4 mr-2" />
            CAPS Aligned
          </Badge>
          <Badge className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2">
            <Zap className="h-4 w-4 mr-2" />
            Instant Results
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="generator" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="generator">🎯 Content Generator</TabsTrigger>
          <TabsTrigger value="resources">🇿🇦 SA Resources</TabsTrigger>
          <TabsTrigger value="history">📚 Content History</TabsTrigger>
        </TabsList>

        <TabsContent value="generator" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Template Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb className="h-5 w-5 text-green-600" />
                  <span>Choose Content Type</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Select the type of educational content you want to generate with comprehensive CAPS curriculum alignment
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3">
                  {Object.entries(TEMPLATES).map(([key, template]) => {
                    const Icon = template.icon;
                    return (
                      <div
                        key={key}
                        className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                          selectedTemplate === key
                            ? `border-primary ${template.bgColor} shadow-md`
                            : 'border-border hover:border-primary/50 hover:shadow-sm'
                        }`}
                        onClick={() => setSelectedTemplate(key)}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className={`h-6 w-6 ${template.color}`} />
                          <div className="flex-1">
                            <div className="font-medium">{template.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {template.description}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {selectedTemplate === key && (
                              <Badge variant="default">Selected</Badge>
                            )}
                            <Badge className="bg-blue-600 text-white text-xs">AI</Badge>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Parameters Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  <span>CAPS Curriculum Configuration</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Configure your {template?.name.toLowerCase()} with specific CAPS curriculum requirements for Grade {parameters.grade || '10-12'} learners
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Select
                      value={parameters.subject || ''}
                      onValueChange={(value) => setParameters(prev => ({ ...prev, subject: value, topic: '' }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select subject for content generation" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(SUBJECTS).map(([key, subject]) => {
                          const Icon = subject.icon;
                          return (
                            <SelectItem key={key} value={key}>
                              <div className="flex items-center space-x-2">
                                <Icon className={`h-4 w-4 ${subject.color}`} />
                                <span>{subject.name}</span>
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="grade">Grade Level *</Label>
                    <Select
                      value={parameters.grade || ''}
                      onValueChange={(value) => setParameters(prev => ({ ...prev, grade: value, topic: '' }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select grade level" />
                      </SelectTrigger>
                      <SelectContent>
                        {GRADE_LEVELS.map((grade) => (
                          <SelectItem key={grade} value={grade}>
                            Grade {grade} {grade === '12' ? '(NSC Preparation)' : grade === '11' ? '(Intermediate)' : '(Foundation)'}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="topic">CAPS Topic *</Label>
                    <Select
                      value={parameters.topic || ''}
                      onValueChange={(value) => setParameters(prev => ({ ...prev, topic: value }))}
                      disabled={!parameters.subject || !parameters.grade}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder={
                          !parameters.subject ? "Select subject first" :
                          !parameters.grade ? "Select grade level first" :
                          "Select CAPS curriculum topic"
                        } />
                      </SelectTrigger>
                      <SelectContent>
                        {availableTopics.map((topic) => (
                          <SelectItem key={topic} value={topic}>
                            {topic}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {parameters.subject && parameters.grade && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Available topics for Grade {parameters.grade} {selectedSubjectName}
                      </p>
                    )}
                  </div>

                  {/* Dynamic Parameters based on template */}
                  {template?.parameters.includes('duration') && (
                    <div>
                      <Label htmlFor="duration">Lesson Duration</Label>
                      <Select
                        value={parameters.duration || '50 minutes'}
                        onValueChange={(value) => setParameters(prev => ({ ...prev, duration: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select lesson duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30 minutes">30 minutes</SelectItem>
                          <SelectItem value="45 minutes">45 minutes</SelectItem>
                          <SelectItem value="50 minutes">50 minutes (Standard)</SelectItem>
                          <SelectItem value="60 minutes">60 minutes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {template?.parameters.includes('questionCount') && (
                    <div>
                      <Label htmlFor="questionCount">Number of Questions</Label>
                      <Select
                        value={parameters.questionCount || '5'}
                        onValueChange={(value) => setParameters(prev => ({ ...prev, questionCount: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select question count" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">3 Questions (Quick Assessment)</SelectItem>
                          <SelectItem value="5">5 Questions (Standard)</SelectItem>
                          <SelectItem value="8">8 Questions (Comprehensive)</SelectItem>
                          <SelectItem value="10">10 Questions (Extended Practice)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {template?.parameters.includes('examType') && (
                    <div>
                      <Label htmlFor="examType">Assessment Type</Label>
                      <Select
                        value={parameters.examType || 'Term Test'}
                        onValueChange={(value) => setParameters(prev => ({ ...prev, examType: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select assessment type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Term Test">Term Test</SelectItem>
                          <SelectItem value="Mid-Year Exam">Mid-Year Exam</SelectItem>
                          <SelectItem value="Final Exam">Final Exam</SelectItem>
                          <SelectItem value="NSC Preparation">NSC Preparation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {template?.parameters.includes('questionType') && (
                    <div>
                      <Label htmlFor="questionType">Question Type</Label>
                      <Select
                        value={parameters.questionType || 'analytical'}
                        onValueChange={(value) => setParameters(prev => ({ ...prev, questionType: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select question type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="analytical">Analytical Questions</SelectItem>
                          <SelectItem value="creative">Creative Thinking</SelectItem>
                          <SelectItem value="evaluative">Evaluative Questions</SelectItem>
                          <SelectItem value="synthesis">Synthesis & Application</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {template?.parameters.includes('complexity') && (
                    <div>
                      <Label htmlFor="complexity">Complexity Level</Label>
                      <Select
                        value={parameters.complexity || 'intermediate'}
                        onValueChange={(value) => setParameters(prev => ({ ...prev, complexity: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select complexity level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="basic">Basic (Foundation Level)</SelectItem>
                          <SelectItem value="intermediate">Intermediate (Standard Level)</SelectItem>
                          <SelectItem value="advanced">Advanced (Extension Level)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                {/* Content Preview */}
                {canGenerate && (
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-green-800">Ready to Generate</span>
                    </div>
                    <div className="text-sm text-green-700 space-y-1">
                      <div><strong>Content:</strong> {template?.name}</div>
                      <div><strong>Subject:</strong> {selectedSubjectName}</div>
                      <div><strong>Grade:</strong> {parameters.grade}</div>
                      <div><strong>Topic:</strong> {selectedTopicDisplay}</div>
                      {template?.parameters.includes('questionCount') && parameters.questionCount && (
                        <div><strong>Questions:</strong> {parameters.questionCount}</div>
                      )}
                    </div>
                  </div>
                )}

                <Button
                  onClick={generateContent}
                  disabled={!canGenerate}
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-lg py-6"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Brain className="mr-2 h-5 w-5 animate-pulse" />
                      Generating {template?.name}...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      {canGenerate ? 
                        `Generate ${template?.name} - ${selectedSubjectName} Grade ${parameters.grade}` : 
                        'Complete Configuration First'
                      }
                    </>
                  )}
                </Button>

                {!canGenerate && (
                  <div className="text-center text-sm text-muted-foreground">
                    {!parameters.subject && '👆 Select a subject first'}
                    {parameters.subject && !parameters.grade && '👆 Select a grade level'}
                    {parameters.subject && parameters.grade && !parameters.topic && '👆 Select a CAPS topic'}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Generated Content Display */}
          {generatedContent && (
            <div id="generated-content" className="scroll-mt-8">
              {/* Success Banner */}
              <div className="mb-6 p-6 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl shadow-lg">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <CheckCircle2 className="h-8 w-8" />
                  <h2 className="text-2xl font-bold">
                    ✨ {TEMPLATES[generatedContent.template as keyof typeof TEMPLATES]?.name} Generated Successfully!
                  </h2>
                </div>
                <div className="text-center space-y-2">
                  <p className="text-lg text-green-100">
                    <strong>{generatedContent.parameters.topic}</strong> • Grade {generatedContent.parameters.grade} • {SUBJECTS[generatedContent.parameters.subject as keyof typeof SUBJECTS]?.name}
                  </p>
                  <div className="flex items-center justify-center space-x-6 text-sm">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>Generated in {generatedContent.metrics.timeToGenerate}ms</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{generatedContent.metrics.contentLength.toLocaleString()} characters</span>
                    </div>
                    <Badge className="bg-green-700 text-white">
                      CAPS Curriculum Aligned
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Main Content Display */}
              <Card className="border-2 border-green-200 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 border-b">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-green-800 flex items-center space-x-2">
                      <BookOpen className="h-6 w-6" />
                      <span>Your Educational Content - Ready to Use</span>
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(generatedContent.content)}
                        className="bg-white/50 hover:bg-white/70"
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy Text
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={exportAsPDF}
                        className="bg-white/50 hover:bg-white/70"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>
                  <p className="text-green-700 text-sm mt-2">
                    📖 Complete educational content generated based on your CAPS curriculum specifications. 
                    All content includes detailed formulas, step-by-step solutions, and curriculum alignment notes.
                  </p>
                </CardHeader>
                
                <CardContent className="p-0">
                  <div className="bg-white">
                    <div className="p-8 space-y-6">
                      {/* Content Type Badge */}
                      <div className="flex items-center justify-center mb-6">
                        <Badge className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-2 text-lg">
                          {TEMPLATES[generatedContent.template as keyof typeof TEMPLATES]?.name} - Grade {generatedContent.parameters.grade} {SUBJECTS[generatedContent.parameters.subject as keyof typeof SUBJECTS]?.name}
                        </Badge>
                      </div>
                      
                      {/* Main Content */}
                      <div className="prose prose-lg max-w-none">
                        {generatedContent.formattedContent}
                      </div>
                    </div>
                    
                    {/* Action Footer */}
                    <div className="border-t bg-gradient-to-r from-gray-50 to-blue-50 p-6">
                      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="text-center md:text-left">
                          <h4 className="font-semibold text-gray-800 mb-1">Content Successfully Generated! 🎉</h4>
                          <p className="text-sm text-gray-600">
                            Your CAPS-aligned educational content is ready to use. All formulas, solutions, and explanations are included.
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <Button
                            variant="outline"
                            onClick={() => copyToClipboard(generatedContent.content)}
                            className="flex items-center space-x-2"
                          >
                            <Copy className="h-4 w-4" />
                            <span>Copy All Content</span>
                          </Button>
                          <Button
                            onClick={() => generateContent()}
                            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white"
                          >
                            <Sparkles className="h-4 w-4 mr-2" />
                            Generate Another
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* No Content State */}
          {!generatedContent && (
            <div className="text-center py-16 bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 rounded-xl border-2 border-dashed border-blue-300">
              <div className="max-w-md mx-auto space-y-4">
                <Brain className="h-16 w-16 text-blue-600 mx-auto" />
                <h3 className="text-2xl font-bold text-blue-800">Ready to Generate CAPS Content?</h3>
                <p className="text-blue-700">
                  Select your subject, grade level, and CAPS topic above, then click generate to create professional educational content 
                  with detailed solutions and curriculum alignment.
                </p>
                <div className="flex items-center justify-center space-x-4 text-sm text-blue-600">
                  <div className="flex items-center space-x-1">
                    <Target className="h-4 w-4" />
                    <span>CAPS Aligned</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Brain className="h-4 w-4" />
                    <span>AI Powered</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Zap className="h-4 w-4" />
                    <span>Instant Results</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="resources">
          <div className="space-y-6">
            {/* Featured Resources */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span>Featured South African Educational Resources</span>
                </CardTitle>
                <p className="text-muted-foreground">
                  Top-rated educational resources recommended by SA learners and educators, all aligned with CAPS curriculum
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {STUDY_RESOURCES.filter(resource => resource.featured && resource.southAfrican).map((resource, index) => {
                    const Icon = getResourceIcon(resource.type);
                    return (
                      <a
                        key={index}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 border-2 border-primary/20 bg-primary/5 rounded-lg hover:border-primary/40 transition-colors"
                      >
                        <div className="flex items-start space-x-3">
                          <Icon className="h-6 w-6 text-primary mt-1" />
                          <div className="flex-1">
                            <div className="font-medium text-primary mb-1">{resource.title}</div>
                            <div className="text-sm text-muted-foreground mb-2">
                              {resource.description}
                            </div>
                            <div className="flex items-center justify-between">
                              <Badge variant="secondary" className="text-xs">
                                {resource.type}
                              </Badge>
                              <div className="flex items-center space-x-1">
                                <Badge className="text-xs bg-blue-600">🇿🇦 SA</Badge>
                                <Star className="h-4 w-4 text-yellow-500" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* All Resources by Subject */}
            <Card>
              <CardHeader>
                <CardTitle>Complete SA Resource Library</CardTitle>
                <p className="text-muted-foreground">
                  Comprehensive collection of resources created specifically for South African CAPS curriculum
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {Object.entries(SUBJECTS).map(([subjectKey, subject]) => {
                    const Icon = subject.icon;
                    const subjectResources = STUDY_RESOURCES.filter(resource => 
                      (resource.subject === subjectKey || resource.subject === 'all') && resource.southAfrican
                    );
                    
                    return (
                      <div key={subjectKey} className="space-y-4">
                        <div className="flex items-center space-x-3 border-b pb-2">
                          <Icon className={`h-6 w-6 ${subject.color}`} />
                          <h3 className="text-xl font-medium">{subject.name}</h3>
                          <Badge className="bg-blue-600 text-white">{subjectResources.length} resources</Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {subjectResources.map((resource, index) => {
                            const ResourceIcon = getResourceIcon(resource.type);
                            return (
                              <a
                                key={index}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors ${resource.featured ? 'border-primary bg-primary/5' : ''}`}
                              >
                                <div className="flex items-center space-x-3">
                                  <ResourceIcon className={`h-5 w-5 ${
                                    resource.type === 'video' ? 'text-red-500' :
                                    resource.type === 'interactive' ? 'text-blue-500' :
                                    resource.type === 'textbook' ? 'text-green-500' :
                                    resource.type === 'portal' ? 'text-purple-500' :
                                    'text-gray-500'
                                  }`} />
                                  <div className="flex-1">
                                    <div className="font-medium">{resource.title}</div>
                                    <div className="text-xs text-muted-foreground line-clamp-2">
                                      {resource.description}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Badge variant="outline" className="text-xs">
                                    {resource.type}
                                  </Badge>
                                  <Badge className="text-xs bg-blue-600">🇿🇦</Badge>
                                  {resource.featured && <Star className="h-4 w-4 text-yellow-500" />}
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5" />
                <span>Your Content Generation History</span>
              </CardTitle>
              <p className="text-muted-foreground">
                All your generated CAPS content - saved locally for easy access and review
              </p>
            </CardHeader>
            <CardContent>
              {generationHistory.length === 0 ? (
                <div className="text-center py-12">
                  <Brain className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">
                    No content generated yet. Create your first CAPS-aligned educational content!
                  </p>
                  <Badge className="bg-blue-600 text-white">
                    AI-Powered Generation
                  </Badge>
                </div>
              ) : (
                <div className="space-y-4">
                  {generationHistory.map((item, index) => (
                    <Card key={index} className="transition-all duration-200 hover:shadow-md">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Badge className={TEMPLATES[item.template as keyof typeof TEMPLATES]?.color}>
                              {TEMPLATES[item.template as keyof typeof TEMPLATES]?.name}
                            </Badge>
                            <span className="font-medium">{item.parameters.topic}</span>
                            <Badge variant="outline" className="text-xs">
                              Grade {item.parameters.grade}
                            </Badge>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {item.timestamp.toLocaleString()}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                          <span>Subject: {SUBJECTS[item.parameters.subject as keyof typeof SUBJECTS]?.name}</span>
                          <span>{item.metrics.timeToGenerate}ms</span>
                          <span>{item.metrics.contentLength.toLocaleString()} chars</span>
                          <span>{item.metrics.elementsGenerated} elements</span>
                          <Badge variant="outline" className="text-xs">CAPS</Badge>
                          <Badge variant="outline" className="text-xs">🇿🇦</Badge>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(item.content)}
                          >
                            <Copy className="h-3 w-3 mr-1" />
                            Copy
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setGeneratedContent(item)}
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}