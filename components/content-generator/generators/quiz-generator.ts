import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Calculator, CheckCircle, Lightbulb, BarChart3, Star, Video, Globe, BookOpen, Users, ExternalLink, Target, TrendingUp, Eye, EyeOff, Copy, Download, Separator } from 'lucide-react';
import { getCAPSContent } from '../content-data';
import { generateComprehensiveQuestions } from '../question-bank';
import { SUBJECTS, STUDY_RESOURCES } from '../constants';

export const generateDetailedQuiz = (subject: string, topic: string, grade: string, params: Record<string, string>) => {
  const questionCount = parseInt(params.questionCount) || 5;
  const subjectName = SUBJECTS[subject as keyof typeof SUBJECTS]?.name;
  const capsContent = getCAPSContent(subject, topic, grade);
  const questions = generateComprehensiveQuestions(subject, topic, grade, questionCount, capsContent);
  
  // Generate separate content for questions only and complete memo
  const questionsOnlyContent = generateQuestionsOnly(questions, subject, topic, grade, subjectName);
  const completeMemoContent = generateCompleteMemo(questions, subject, topic, grade, subjectName);
  const fullContent = questionsOnlyContent + '\n\n' + completeMemoContent;

  const formattedContent = (
    <QuizDisplay 
      questions={questions}
      subject={subject}
      topic={topic}
      grade={grade}
      subjectName={subjectName}
      questionsOnlyContent={questionsOnlyContent}
      completeMemoContent={completeMemoContent}
    />
  );

  return { content: fullContent, formattedContent };
};

// Component for displaying the quiz with separated sections
const QuizDisplay = ({ questions, subject, topic, grade, subjectName, questionsOnlyContent, completeMemoContent }: {
  questions: any[];
  subject: string;
  topic: string;
  grade: string;
  subjectName: string;
  questionsOnlyContent: string;
  completeMemoContent: string;
}) => {
  const [activeTab, setActiveTab] = useState('questions');

  const copyToClipboard = (content: string, type: string) => {
    navigator.clipboard.writeText(content);
    const { toast } = require('sonner@2.0.3');
    toast.success(`📋 ${type} copied to clipboard!`);
  };

  const exportContent = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    const { toast } = require('sonner@2.0.3');
    toast.success(`📄 ${filename} exported successfully!`);
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-xl">
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold">Grade {grade} {subjectName} Assessment</h1>
          <h2 className="text-xl">{topic}</h2>
          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-1">
              <Calculator className="h-4 w-4" />
              <span>{questions.length} Questions</span>
            </div>
            <div className="flex items-center space-x-1">
              <CheckCircle className="h-4 w-4" />
              <span>{questions.length * 4} Total Marks</span>
            </div>
            <div className="flex items-center space-x-1">
              <Target className="h-4 w-4" />
              <span>CAPS Aligned</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Type Selection */}
      <Card className="border-l-4 border-orange-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-orange-600" />
            <span>📚 Choose Content Version</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg border border-orange-200">
            <div className="text-center space-y-4">
              <p className="text-orange-800 font-medium">
                Select the appropriate version for your needs:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded border-2 border-blue-200">
                  <div className="text-center space-y-2">
                    <Eye className="h-8 w-8 text-blue-600 mx-auto" />
                    <h4 className="font-bold text-blue-800">Student Version</h4>
                    <p className="text-sm text-blue-700">Questions only - perfect for distributing to students or printing test papers</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded border-2 border-green-200">
                  <div className="text-center space-y-2">
                    <Lightbulb className="h-8 w-8 text-green-600 mx-auto" />
                    <h4 className="font-bold text-green-800">Teacher Version</h4>
                    <p className="text-sm text-green-700">Complete memo with solutions, marking guides, and teaching notes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabbed Content Display */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="questions" className="flex items-center space-x-2">
            <Eye className="h-4 w-4" />
            <span>Student Version (Questions Only)</span>
          </TabsTrigger>
          <TabsTrigger value="memo" className="flex items-center space-x-2">
            <Lightbulb className="h-4 w-4" />
            <span>Teacher Version (Complete Memo)</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Assessment Analytics</span>
          </TabsTrigger>
        </TabsList>

        {/* Questions Only Tab */}
        <TabsContent value="questions" className="space-y-6">
          <Card className="border-2 border-blue-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl text-blue-800 flex items-center space-x-2">
                  <Eye className="h-6 w-6" />
                  <span>Student Test Paper - Questions Only</span>
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(questionsOnlyContent, 'Student Test Paper')}
                    className="bg-white/50 hover:bg-white/70"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Questions
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => exportContent(questionsOnlyContent, `Grade_${grade}_${topic}_Questions.txt`)}
                    className="bg-white/50 hover:bg-white/70"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Questions
                  </Button>
                </div>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg mt-3">
                <p className="text-blue-800 text-sm">
                  👨‍🎓 <strong>Perfect for students:</strong> This version contains only the questions without answers. 
                  Ideal for printing test papers, homework assignments, or digital distribution to students.
                </p>
              </div>
            </CardHeader>
            
            <CardContent className="p-8">
              {/* Student Test Paper Header */}
              <div className="text-center space-y-4 mb-8 pb-6 border-b-2">
                <h1 className="text-2xl font-bold">Grade {grade} {subjectName}</h1>
                <h2 className="text-xl">{topic} - Assessment</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="p-2 bg-gray-50 rounded">
                    <strong>Name:</strong> ________________
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    <strong>Date:</strong> ________________
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    <strong>Time:</strong> {Math.ceil(questions.length * 2.5)} minutes
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    <strong>Total:</strong> {questions.length * 4} marks
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mb-6">
                <h3 className="font-bold text-yellow-800 mb-2">📋 INSTRUCTIONS TO STUDENTS</h3>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Read each question carefully before selecting your answer</li>
                  <li>• Choose the BEST answer from the four options provided</li>
                  <li>• Show all working for calculation questions in the space provided</li>
                  <li>• Each question carries 4 marks (2 for correct answer, 2 for method)</li>
                  <li>• {subject === 'mathematics' || subject === 'physical-science' ? 'Scientific calculator permitted' : 'Calculator not required'}</li>
                </ul>
              </div>

              {/* Questions */}
              <div className="space-y-8">
                {questions.map((q, index) => (
                  <div key={index} className="border-2 border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-bold">Question {index + 1}</h4>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">{q.cognitiveLevel}</Badge>
                        <Badge className="bg-blue-600 text-white text-xs">4 marks</Badge>
                      </div>
                    </div>

                    {/* Question Text */}
                    <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500 mb-4">
                      <p className="font-medium text-blue-900">{q.question}</p>
                    </div>

                    {/* Answer Options */}
                    <div className="space-y-3 mb-6">
                      <h5 className="font-medium text-gray-700">Choose the correct answer:</h5>
                      {q.options.map((option, i) => (
                        <div key={i} className="flex items-start space-x-3 p-3 bg-gray-50 border border-gray-200 rounded">
                          <div className="w-6 h-6 border-2 border-gray-400 rounded-full flex items-center justify-center text-sm font-bold">
                            {String.fromCharCode(65 + i)}
                          </div>
                          <span className="flex-1">{option}</span>
                        </div>
                      ))}
                    </div>

                    {/* Working Space */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-3"><strong>Working Space:</strong> Show your calculations and working below</p>
                      <div className="space-y-3">
                        {[1,2,3,4,5].map((line) => (
                          <div key={line} className="border-b border-gray-300 h-6"></div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Answer Sheet */}
              <div className="mt-8 p-4 bg-gray-50 rounded-lg border">
                <h3 className="font-bold mb-4">📝 Answer Sheet</h3>
                <div className="grid grid-cols-5 gap-4">
                  {questions.map((_, index) => (
                    <div key={index} className="text-center">
                      <div className="font-medium mb-1">Q{index + 1}</div>
                      <div className="flex space-x-1 justify-center">
                        {['A', 'B', 'C', 'D'].map((letter) => (
                          <div key={letter} className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center text-sm">
                            {letter}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Complete Memo Tab */}
        <TabsContent value="memo" className="space-y-6">
          <Card className="border-2 border-green-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl text-green-800 flex items-center space-x-2">
                  <Lightbulb className="h-6 w-6" />
                  <span>Complete Teacher Memo & Marking Guide</span>
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(completeMemoContent, 'Complete Teacher Memo')}
                    className="bg-white/50 hover:bg-white/70"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Memo
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => exportContent(completeMemoContent, `Grade_${grade}_${topic}_Memo.txt`)}
                    className="bg-white/50 hover:bg-white/70"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Memo
                  </Button>
                </div>
              </div>
              <div className="bg-green-100 p-3 rounded-lg mt-3">
                <p className="text-green-800 text-sm">
                  👨‍🏫 <strong>For teachers only:</strong> This version includes complete solutions, marking guidelines, 
                  common student errors, and teaching notes. Keep confidential from students.
                </p>
              </div>
            </CardHeader>
            
            <CardContent className="p-8">
              {/* Teacher Memo Header */}
              <div className="text-center space-y-4 mb-8 pb-6 border-b-2">
                <h1 className="text-2xl font-bold text-green-800">TEACHER MARKING MEMORANDUM</h1>
                <h2 className="text-xl">Grade {grade} {subjectName}: {topic}</h2>
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-red-800 font-medium">⚠️ CONFIDENTIAL - FOR TEACHER USE ONLY</p>
                </div>
              </div>

              {/* Quick Reference */}
              <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-6">
                <h3 className="font-bold text-green-800 mb-3">📊 Quick Reference</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div><strong>Total Questions:</strong> {questions.length}</div>
                  <div><strong>Total Marks:</strong> {questions.length * 4}</div>
                  <div><strong>Time Allocation:</strong> {Math.ceil(questions.length * 2.5)} min</div>
                  <div><strong>Pass Mark (50%):</strong> {Math.ceil((questions.length * 4) * 0.5)}</div>
                </div>
              </div>

              {/* Answer Key */}
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-8">
                <h3 className="font-bold text-blue-800 mb-3">🔑 Quick Answer Key</h3>
                <div className="grid grid-cols-5 gap-4">
                  {questions.map((q, index) => (
                    <div key={index} className="text-center p-2 bg-white rounded border">
                      <div className="font-medium">Q{index + 1}</div>
                      <div className="text-2xl font-bold text-blue-600">
                        {String.fromCharCode(65 + q.correct)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Solutions */}
              <div className="space-y-8">
                <h3 className="text-xl font-bold text-center bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  📚 COMPLETE MARKING GUIDE WITH SOLUTIONS
                </h3>
                
                {questions.map((q, index) => (
                  <Card key={index} className="border-2 border-green-200">
                    <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Question {index + 1} - Marking Guide</CardTitle>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-600 text-white">
                            Answer: {String.fromCharCode(65 + q.correct)}
                          </Badge>
                          <Badge variant="outline">4 marks</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Question Display */}
                      <div className="p-4 bg-blue-50 rounded border-l-4 border-blue-500">
                        <p className="font-medium text-blue-900">{q.question}</p>
                      </div>

                      {/* Options with Correct Answer Highlighted */}
                      <div className="space-y-2">
                        <h5 className="font-medium text-gray-700">Answer Options:</h5>
                        {q.options.map((option, i) => (
                          <div 
                            key={i} 
                            className={`p-3 rounded border-2 ${
                              i === q.correct 
                                ? 'bg-green-50 border-green-300 text-green-800' 
                                : 'bg-gray-50 border-gray-200'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <span className="font-bold text-lg">{String.fromCharCode(65 + i)})</span>
                              <span>{option}</span>
                              {i === q.correct && (
                                <Badge className="ml-auto bg-green-600 text-white">✓ CORRECT</Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Detailed Solution */}
                      <div className="bg-white border-2 border-green-200 rounded-lg p-4">
                        <h5 className="font-medium text-green-800 mb-3">📝 Complete Step-by-Step Solution:</h5>
                        <div className="bg-gray-50 p-4 rounded font-mono text-sm whitespace-pre-line border">
                          {q.detailedSolution}
                        </div>
                      </div>
                      
                      {/* Marking Guide */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-blue-50 p-4 rounded border border-blue-200">
                          <h5 className="font-medium text-blue-800 mb-2">✅ Marking Allocation (4 marks):</h5>
                          <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Correct final answer: 2 marks</li>
                            <li>• Correct method/formula: 1 mark</li>
                            <li>• Accurate calculation steps: 1 mark</li>
                            <li>• <em>Note: Award partial marks for partially correct working</em></li>
                          </ul>
                        </div>
                        
                        <div className="bg-red-50 p-4 rounded border border-red-200">
                          <h5 className="font-medium text-red-800 mb-2">⚠️ Common Student Errors:</h5>
                          <ul className="text-sm text-red-700 space-y-1">
                            {q.commonErrors.map((error: string, errorIndex: number) => (
                              <li key={errorIndex}>• {error}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Teaching Notes */}
                      <div className="space-y-3">
                        <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                          <h5 className="font-medium text-yellow-800 mb-1">💡 Teaching Notes:</h5>
                          <p className="text-sm text-yellow-700">{q.teacherNotes}</p>
                        </div>
                        <div className="bg-purple-50 p-3 rounded border border-purple-200">
                          <h5 className="font-medium text-purple-800 mb-1">📖 CAPS Reference:</h5>
                          <p className="text-sm text-purple-700">{q.capsReference}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Class Performance Tracking */}
              <div className="mt-8 bg-gray-50 p-6 rounded-lg border">
                <h3 className="font-bold text-gray-800 mb-4">📊 Class Performance Tracking Sheet</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border border-gray-300">
                    <thead>
                      <tr className="bg-gray-200">
                        <th className="border border-gray-300 p-2 text-left">Student Name</th>
                        {questions.map((_, index) => (
                          <th key={index} className="border border-gray-300 p-2 text-center">Q{index + 1}</th>
                        ))}
                        <th className="border border-gray-300 p-2 text-center">Total</th>
                        <th className="border border-gray-300 p-2 text-center">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1,2,3,4,5].map((row) => (
                        <tr key={row}>
                          <td className="border border-gray-300 p-2">_________________</td>
                          {questions.map((_, index) => (
                            <td key={index} className="border border-gray-300 p-2 text-center">___</td>
                          ))}
                          <td className="border border-gray-300 p-2 text-center">___/{questions.length * 4}</td>
                          <td className="border border-gray-300 p-2 text-center">___%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <Card className="border-l-4 border-purple-500">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span>Assessment Analytics & Insights</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{Math.round(questions.length * 0.3)}</div>
                    <div className="text-sm text-blue-700">Knowledge Questions</div>
                    <div className="text-xs text-blue-600">Basic recall & understanding</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{Math.round(questions.length * 0.4)}</div>
                    <div className="text-sm text-green-700">Comprehension Questions</div>
                    <div className="text-xs text-green-600">Analysis & interpretation</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{Math.round(questions.length * 0.3)}</div>
                    <div className="text-sm text-purple-700">Application Questions</div>
                    <div className="text-xs text-purple-600">Problem-solving & synthesis</div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border border-indigo-200">
                  <h4 className="font-bold text-indigo-800 mb-4">🎯 Assessment Quality Indicators</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="bg-white p-3 rounded border">
                        <div className="font-medium text-gray-800 mb-2">Cognitive Complexity Distribution:</div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>• Knowledge/Recall: 30% (Foundation skills)</div>
                          <div>• Comprehension: 40% (Understanding concepts)</div>
                          <div>• Application: 30% (Problem-solving skills)</div>
                        </div>
                      </div>
                      
                      <div className="bg-white p-3 rounded border">
                        <div className="font-medium text-gray-800 mb-2">Time Management Guide:</div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>• Average: 2.5 minutes per question</div>
                          <div>• Reading time: 5 minutes recommended</div>
                          <div>• Review time: 5 minutes at end</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-white p-3 rounded border">
                        <div className="font-medium text-gray-800 mb-2">Expected Performance:</div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>• Excellent (80%+): Strong understanding</div>
                          <div>• Good (60-79%): Adequate grasp of concepts</div>
                          <div>• Needs improvement (&lt;60%): Requires support</div>
                        </div>
                      </div>
                      
                      <div className="bg-white p-3 rounded border">
                        <div className="font-medium text-gray-800 mb-2">Follow-up Actions:</div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>• Review common errors with class</div>
                          <div>• Provide remedial support where needed</div>
                          <div>• Plan reinforcement activities</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Free Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span>Free SA Study Resources for {topic}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {STUDY_RESOURCES.filter(resource => 
                  (resource.subject === subject || resource.subject === 'all') && resource.free && resource.southAfrican
                ).slice(0, 4).map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      {resource.type === 'video' ? <Video className="h-5 w-5 text-red-500" /> :
                       resource.type === 'interactive' ? <Globe className="h-5 w-5 text-blue-500" /> :
                       resource.type === 'textbook' ? <BookOpen className="h-5 w-5 text-green-500" /> :
                       resource.type === 'portal' ? <Users className="h-5 w-5 text-purple-500" /> :
                       <ExternalLink className="h-5 w-5 text-blue-500" />}
                      <div className="flex-1">
                        <div className="font-medium">{resource.title}</div>
                        <div className="text-xs text-muted-foreground">{resource.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Badge className="text-xs bg-green-600 text-white">FREE</Badge>
                      <Badge className="text-xs bg-blue-600 text-white">🇿🇦</Badge>
                      {resource.featured && <Star className="h-4 w-4 text-yellow-500" />}
                    </div>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Helper function to generate questions-only content
const generateQuestionsOnly = (questions: any[], subject: string, topic: string, grade: string, subjectName: string): string => {
  return `# Grade ${grade} ${subjectName} Assessment: ${topic}

## STUDENT TEST PAPER - QUESTIONS ONLY

**Name:** ________________  **Date:** ________________  **Time:** ${Math.ceil(questions.length * 2.5)} minutes  **Total:** ${questions.length * 4} marks

### INSTRUCTIONS
- Read each question carefully before selecting your answer
- Choose the BEST answer from the four options provided
- Show all working for calculation questions in the space provided
- Each question carries 4 marks (2 for correct answer, 2 for method)
- ${subject === 'mathematics' || subject === 'physical-science' ? 'Scientific calculator permitted' : 'Calculator not required'}

### QUESTIONS

${questions.map((q, index) => 
  `**QUESTION ${index + 1}** [4 marks]

${q.question}

A) ${q.options[0]}
B) ${q.options[1]} 
C) ${q.options[2]}
D) ${q.options[3]}

Working Space:
________________________________
________________________________
________________________________
________________________________
________________________________

---`
).join('\n\n')}

### ANSWER SHEET
${questions.map((_, index) => `Question ${index + 1}: A  B  C  D`).join('\n')}`;
};

// Helper function to generate complete memo content
const generateCompleteMemo = (questions: any[], subject: string, topic: string, grade: string, subjectName: string): string => {
  return `# TEACHER MARKING MEMORANDUM
## Grade ${grade} ${subjectName}: ${topic}

⚠️ **CONFIDENTIAL - FOR TEACHER USE ONLY**

### QUICK ANSWER KEY
${questions.map((q, index) => `Question ${index + 1}: ${String.fromCharCode(65 + q.correct)}`).join('\n')}

### DETAILED MARKING GUIDE

${questions.map((q, index) => 
  `**QUESTION ${index + 1} - MARKING GUIDE**

**Correct Answer:** ${String.fromCharCode(65 + q.correct)} (2 marks)

**Detailed Solution:**
${q.detailedSolution}

**Marking Allocation (4 marks total):**
- Correct final answer: 2 marks
- Correct method/formula: 1 mark  
- Accurate calculation: 1 mark

**Common Student Errors:**
${q.commonErrors.map((error: string) => `• ${error} (-1 mark)`).join('\n')}

**Teaching Notes:** ${q.teacherNotes}
**CAPS Reference:** ${q.capsReference}

---`
).join('\n\n')}

### CLASS PERFORMANCE SUMMARY
- Total Questions: ${questions.length}
- Total Marks: ${questions.length * 4}
- Pass Mark (50%): ${Math.ceil((questions.length * 4) * 0.5)} marks
- Time Allocation: ${Math.ceil(questions.length * 2.5)} minutes

### REMEDIATION NOTES
Review questions where class average falls below 60% and provide additional support materials.`;
};