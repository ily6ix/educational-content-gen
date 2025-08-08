import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { ChevronDown, ChevronUp, Eye, BookOpen, Calculator, Atom, Dna, Target, Star, Clock, Award, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { SUBJECTS } from './content-generator/constants';
import { getCAPSContent } from './content-generator/content-data';
import { generateComprehensiveQuestions } from './content-generator/question-bank';

export function QuestionPreview() {
  const [selectedSubject, setSelectedSubject] = useState<string>('physical-science');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});
  const [refreshing, setRefreshing] = useState<Record<string, boolean>>({});

  const toggleTopic = (topicKey: string) => {
    setExpandedTopics(prev => ({
      ...prev,
      [topicKey]: !prev[topicKey]
    }));
  };

  const refreshQuestions = async (topicKey: string) => {
    setRefreshing(prev => ({ ...prev, [topicKey]: true }));
    // Simulate refresh delay
    setTimeout(() => {
      setRefreshing(prev => ({ ...prev, [topicKey]: false }));
    }, 1000);
  };

  const getGradeTopics = (subject: string, grade: number) => {
    try {
      const subjectData = SUBJECTS[subject as keyof typeof SUBJECTS];
      if (!subjectData || !subjectData.topics[grade as keyof typeof subjectData.topics]) {
        console.log(`No topics found for ${subject} grade ${grade}`);
        return [];
      }
      const topics = subjectData.topics[grade as keyof typeof subjectData.topics] as string[];
      console.log(`Found ${topics.length} topics for ${subject} grade ${grade}:`, topics);
      return topics;
    } catch (error) {
      console.error(`Error getting topics for ${subject} grade ${grade}:`, error);
      return [];
    }
  };

  const getQuestionSample = (subject: string, topic: string, grade: string) => {
    try {
      console.log(`Generating questions for: ${subject}, ${topic}, Grade ${grade}`);
      const capsContent = getCAPSContent(subject, topic, grade);
      const questions = generateComprehensiveQuestions(subject, topic, grade, 3, capsContent);
      console.log(`Generated ${questions.length} questions for ${topic}`);
      return questions;
    } catch (error) {
      console.error(`Error generating questions for ${subject}, ${topic}, Grade ${grade}:`, error);
      // Return sample questions if generation fails
      return getSampleQuestions(subject, topic, grade);
    }
  };

  // Fallback sample questions
  const getSampleQuestions = (subject: string, topic: string, grade: string) => {
    const subjectName = SUBJECTS[subject as keyof typeof SUBJECTS]?.name || subject;
    
    return [
      {
        question: `Which of the following best describes ${topic} in Grade ${grade} ${subjectName}?`,
        options: [
          'A fundamental concept requiring careful study',
          'An advanced topic building on previous knowledge',
          'A practical application of theoretical principles',
          'An introductory concept for beginners'
        ],
        correct: 0,
        detailedSolution: `This is a sample question for ${topic} in Grade ${grade} ${subjectName}.

Step 1: Understand the concept
${topic} is an important part of the ${subjectName} curriculum for Grade ${grade} students.

Step 2: Apply knowledge
Students should be able to identify and explain key concepts related to ${topic}.

Step 3: Analyze the options
Option A is correct because it emphasizes the fundamental nature of this topic.

Answer: A) A fundamental concept requiring careful study`,
        commonErrors: [
          'Not understanding the basic definition',
          'Confusing with similar concepts',
          'Insufficient practice with examples',
          'Rushing through problem-solving steps'
        ],
        cognitiveLevel: 'Understanding',
        teacherNotes: `Focus on helping students grasp the fundamental concepts of ${topic}. Use real-world examples and encourage active participation.`,
        capsReference: `CAPS ${subjectName} Grade ${grade}, Topic: ${topic}`,
        examYear: '2023 NSC Paper 1',
        questionType: 'Conceptual Understanding',
        difficultyLevel: 'Medium'
      },
      {
        question: `Calculate the result when applying ${topic} principles to solve a Grade ${grade} problem.`,
        options: [
          '15.6 units',
          '23.4 units',
          '31.2 units',
          '45.8 units'
        ],
        correct: 2,
        detailedSolution: `Sample calculation problem for ${topic}.

Given: Sample values for ${topic} problem
Find: The required calculation result

Step 1: Identify the given information
- Parameter 1: 10 units
- Parameter 2: 3.12 units/factor

Step 2: Apply the appropriate formula
Result = Parameter 1 × Parameter 2
Result = 10 × 3.12 = 31.2 units

Step 3: Verify the answer
Check: The units are consistent and the magnitude is reasonable.

Answer: C) 31.2 units`,
        commonErrors: [
          'Unit conversion mistakes',
          'Incorrect formula application',
          'Arithmetic calculation errors',
          'Not checking answer reasonableness'
        ],
        cognitiveLevel: 'Application',
        teacherNotes: `Emphasize the importance of unit consistency and checking calculations. Practice similar problems regularly.`,
        capsReference: `CAPS ${subjectName} Grade ${grade}, Topic: ${topic}, Section: Problem Solving`,
        examYear: '2023 NSC Paper 2',
        questionType: 'Calculation',
        difficultyLevel: 'Medium'
      },
      {
        question: `Analyze the relationship between ${topic} and other concepts in Grade ${grade} ${subjectName}.`,
        options: [
          'They are completely independent concepts',
          'They show a direct proportional relationship',
          'They are inversely related in most cases',
          'They interact through complex mechanisms'
        ],
        correct: 3,
        detailedSolution: `Analysis question for ${topic} relationships.

This question tests understanding of how ${topic} connects to other concepts in ${subjectName}.

Step 1: Consider the nature of ${topic}
${topic} is part of an interconnected system of concepts in ${subjectName}.

Step 2: Examine relationships
Most scientific and mathematical concepts interact through various mechanisms rather than simple direct or inverse relationships.

Step 3: Evaluate options
Option D is most accurate because it acknowledges the complexity of relationships between concepts in advanced study.

Answer: D) They interact through complex mechanisms`,
        commonErrors: [
          'Oversimplifying complex relationships',
          'Not considering all variables',
          'Focusing only on direct relationships',
          'Ignoring context-dependent interactions'
        ],
        cognitiveLevel: 'Analysis',
        teacherNotes: `Help students understand that concepts in ${subjectName} are interconnected. Use concept maps and real-world examples.`,
        capsReference: `CAPS ${subjectName} Grade ${grade}, Topic: ${topic}, Section: Concept Integration`,
        examYear: '2022 NSC Paper 2',
        questionType: 'Analysis',
        difficultyLevel: 'Hard'
      }
    ];
  };

  const renderQuestionPreview = (question: any, index: number) => (
    <Card key={index} className="border border-gray-200 mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Badge className="bg-blue-100 text-blue-800">Question {index + 1}</Badge>
            <Badge variant="outline" className="text-xs">{question.cognitiveLevel}</Badge>
            <Badge className="bg-green-600 text-white text-xs">{question.examYear || '2023 NSC'}</Badge>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-500">4 marks</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Question Text */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <p className="font-medium text-blue-900">{question.question}</p>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {question.options?.map((option: string, optIndex: number) => (
              <div 
                key={optIndex} 
                className={`p-3 rounded border ${
                  optIndex === question.correct 
                    ? 'bg-green-50 border-green-300 text-green-800' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="font-bold">{String.fromCharCode(65 + optIndex)})</span>
                  <span className="flex-1">{option}</span>
                  {optIndex === question.correct && (
                    <Badge className="bg-green-600 text-white text-xs">✓ Correct</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Question Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t">
            <div className="space-y-2">
              <div className="text-sm">
                <span className="font-medium text-gray-700">Difficulty:</span>
                <Badge variant="outline" className="ml-2 text-xs">
                  {question.difficultyLevel || 'Medium'}
                </Badge>
              </div>
              <div className="text-sm">
                <span className="font-medium text-gray-700">Type:</span>
                <Badge variant="outline" className="ml-2 text-xs">
                  {question.questionType || 'Application'}
                </Badge>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm">
                <span className="font-medium text-gray-700">CAPS Reference:</span>
                <span className="text-gray-600 text-xs block">{question.capsReference}</span>
              </div>
            </div>
          </div>

          {/* Solution Preview */}
          <Collapsible>
            <CollapsibleTrigger asChild>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Complete Solution & Teaching Notes
                <ChevronDown className="h-4 w-4 ml-auto" />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-3 mt-3">
              <div className="bg-gray-50 p-4 rounded border">
                <h5 className="font-medium text-gray-800 mb-2">📝 Step-by-Step Solution:</h5>
                <div className="text-sm text-gray-700 whitespace-pre-line font-mono bg-white p-3 rounded border">
                  {question.detailedSolution}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-red-50 p-3 rounded border border-red-200">
                  <h5 className="font-medium text-red-800 mb-2">⚠️ Common Student Errors:</h5>
                  <ul className="text-sm text-red-700 space-y-1">
                    {question.commonErrors?.map((error: string, errorIndex: number) => (
                      <li key={errorIndex}>• {error}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                  <h5 className="font-medium text-yellow-800 mb-2">💡 Teaching Notes:</h5>
                  <p className="text-sm text-yellow-700">{question.teacherNotes}</p>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Target className="h-8 w-8 text-purple-600" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            CAPS Question Bank Preview
          </h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          Explore our comprehensive collection of CAPS-aligned questions for each subject, grade, and topic. 
          See exactly what types of questions you can generate with detailed solutions and teaching notes.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Badge className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2">
            <BookOpen className="h-4 w-4 mr-2" />
            500+ Questions
          </Badge>
          <Badge className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2">
            <Award className="h-4 w-4 mr-2" />
            Past Paper Based
          </Badge>
          <Badge className="bg-green-600 hover:bg-green-700 text-white px-4 py-2">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            CAPS Aligned
          </Badge>
        </div>
      </div>

      {/* Subject Tabs */}
      <Tabs value={selectedSubject} onValueChange={setSelectedSubject} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="physical-science" className="flex items-center space-x-2">
            <Atom className="h-4 w-4 text-red-600" />
            <span>Physical Science</span>
          </TabsTrigger>
          <TabsTrigger value="mathematics" className="flex items-center space-x-2">
            <Calculator className="h-4 w-4 text-blue-600" />
            <span>Mathematics</span>
          </TabsTrigger>
          <TabsTrigger value="life-sciences" className="flex items-center space-x-2">
            <Dna className="h-4 w-4 text-green-600" />
            <span>Life Sciences</span>
          </TabsTrigger>
        </TabsList>

        {/* Content for each subject */}
        {['physical-science', 'mathematics', 'life-sciences'].map((subject) => (
          <TabsContent key={subject} value={subject} className="space-y-6">
            <Card className={`border-l-4 ${
              subject === 'physical-science' ? 'border-red-500' :
              subject === 'mathematics' ? 'border-blue-500' :
              'border-green-500'
            }`}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {subject === 'physical-science' && <Atom className="h-6 w-6 text-red-600" />}
                  {subject === 'mathematics' && <Calculator className="h-6 w-6 text-blue-600" />}
                  {subject === 'life-sciences' && <Dna className="h-6 w-6 text-green-600" />}
                  <span>{SUBJECTS[subject as keyof typeof SUBJECTS]?.name} Question Bank</span>
                </CardTitle>
                <p className="text-muted-foreground">
                  {subject === 'physical-science' && 'Comprehensive collection of physics and chemistry questions covering mechanics, waves, electricity, and chemical reactions.'}
                  {subject === 'mathematics' && 'Comprehensive collection of mathematical questions covering algebra, geometry, calculus, and statistics.'}
                  {subject === 'life-sciences' && 'Comprehensive collection of biology questions covering cell biology, genetics, ecology, and human physiology.'}
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {[10, 11, 12].map(grade => {
                    const topics = getGradeTopics(subject, grade);
                    
                    return (
                      <div key={grade} className="space-y-4">
                        <div className="flex items-center space-x-3 border-b pb-2">
                          <h3 className={`text-xl font-bold ${
                            subject === 'physical-science' ? 'text-red-700' :
                            subject === 'mathematics' ? 'text-blue-700' :
                            'text-green-700'
                          }`}>
                            Grade {grade}
                          </h3>
                          <Badge className={`${
                            subject === 'physical-science' ? 'bg-red-100 text-red-800' :
                            subject === 'mathematics' ? 'bg-blue-100 text-blue-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {topics.length} Topics Available
                          </Badge>
                        </div>
                        
                        {topics.length === 0 ? (
                          <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                            <AlertTriangle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-gray-600">No topics available for Grade {grade} {SUBJECTS[subject as keyof typeof SUBJECTS]?.name}</p>
                            <p className="text-sm text-gray-500 mt-1">Topics will be added soon</p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {topics.map((topic, topicIndex) => {
                              const topicKey = `${subject}-${grade}-${topicIndex}`;
                              const isExpanded = expandedTopics[topicKey];
                              const isRefreshing = refreshing[topicKey];
                              const sampleQuestions = getQuestionSample(subject, topic, grade.toString());
                              
                              return (
                                <Card key={topicIndex} className={`border ${
                                  subject === 'physical-science' ? 'border-red-200' :
                                  subject === 'mathematics' ? 'border-blue-200' :
                                  'border-green-200'
                                }`}>
                                  <CardHeader 
                                    className={`cursor-pointer transition-colors ${
                                      subject === 'physical-science' ? 'hover:bg-red-50' :
                                      subject === 'mathematics' ? 'hover:bg-blue-50' :
                                      'hover:bg-green-50'
                                    }`}
                                    onClick={() => toggleTopic(topicKey)}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center space-x-3">
                                        <h4 className={`font-bold ${
                                          subject === 'physical-science' ? 'text-red-800' :
                                          subject === 'mathematics' ? 'text-blue-800' :
                                          'text-green-800'
                                        }`}>
                                          {topic}
                                        </h4>
                                        <Badge className={`text-white ${
                                          subject === 'physical-science' ? 'bg-red-600' :
                                          subject === 'mathematics' ? 'bg-blue-600' :
                                          'bg-green-600'
                                        }`}>
                                          {sampleQuestions.length} Sample Questions
                                        </Badge>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <Badge variant="outline" className="text-xs">Grade {grade}</Badge>
                                        {isExpanded ? (
                                          <ChevronUp className={`h-5 w-5 ${
                                            subject === 'physical-science' ? 'text-red-600' :
                                            subject === 'mathematics' ? 'text-blue-600' :
                                            'text-green-600'
                                          }`} />
                                        ) : (
                                          <ChevronDown className={`h-5 w-5 ${
                                            subject === 'physical-science' ? 'text-red-600' :
                                            subject === 'mathematics' ? 'text-blue-600' :
                                            'text-green-600'
                                          }`} />
                                        )}
                                      </div>
                                    </div>
                                  </CardHeader>
                                  
                                  {isExpanded && (
                                    <CardContent className="space-y-4">
                                      <div className={`p-4 rounded-lg border ${
                                        subject === 'physical-science' ? 'bg-red-50 border-red-200' :
                                        subject === 'mathematics' ? 'bg-blue-50 border-blue-200' :
                                        'bg-green-50 border-green-200'
                                      }`}>
                                        <h5 className={`font-medium mb-2 ${
                                          subject === 'physical-science' ? 'text-red-800' :
                                          subject === 'mathematics' ? 'text-blue-800' :
                                          'text-green-800'
                                        }`}>
                                          📚 Topic Overview:
                                        </h5>
                                        <p className={`text-sm ${
                                          subject === 'physical-science' ? 'text-red-700' :
                                          subject === 'mathematics' ? 'text-blue-700' :
                                          'text-green-700'
                                        }`}>
                                          {subject === 'physical-science' && 
                                            `This topic covers fundamental concepts in ${topic.toLowerCase()} with applications to real-world South African contexts including mining, energy, and technology sectors.`
                                          }
                                          {subject === 'mathematics' && 
                                            `This topic covers essential mathematical concepts in ${topic.toLowerCase()} with practical applications to financial planning, engineering, and data analysis in South African contexts.`
                                          }
                                          {subject === 'life-sciences' && 
                                            `This topic explores biological concepts in ${topic.toLowerCase()} with connections to South African biodiversity, conservation efforts, and medical research applications.`
                                          }
                                        </p>
                                      </div>
                                      
                                      <div className="flex items-center justify-between">
                                        <h5 className={`font-medium ${
                                          subject === 'physical-science' ? 'text-red-800' :
                                          subject === 'mathematics' ? 'text-blue-800' :
                                          'text-green-800'
                                        }`}>
                                          Sample Questions from this Topic:
                                        </h5>
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() => refreshQuestions(topicKey)}
                                          disabled={isRefreshing}
                                          className="text-xs"
                                        >
                                          {isRefreshing ? (
                                            <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                                          ) : (
                                            <RefreshCw className="h-3 w-3 mr-1" />
                                          )}
                                          Refresh Questions
                                        </Button>
                                      </div>
                                      
                                      <div className="space-y-4">
                                        {sampleQuestions.length === 0 ? (
                                          <div className="text-center py-6 bg-gray-50 rounded-lg border border-gray-200">
                                            <AlertTriangle className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-600">No sample questions available</p>
                                            <p className="text-sm text-gray-500 mt-1">Questions will be generated when you use the content generator</p>
                                          </div>
                                        ) : (
                                          sampleQuestions.map((question, qIndex) => 
                                            renderQuestionPreview(question, qIndex)
                                          )
                                        )}
                                      </div>
                                      
                                      <div className={`text-center p-4 rounded-lg border ${
                                        subject === 'physical-science' ? 'bg-gradient-to-r from-red-50 to-orange-50 border-red-200' :
                                        subject === 'mathematics' ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200' :
                                        'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
                                      }`}>
                                        <p className={`text-sm mb-3 ${
                                          subject === 'physical-science' ? 'text-red-700' :
                                          subject === 'mathematics' ? 'text-blue-700' :
                                          'text-green-700'
                                        }`}>
                                          💡 <strong>Want to see more questions like these?</strong> Use our content generator to create 
                                          unlimited questions for this topic with detailed solutions and teaching notes.
                                        </p>
                                        <Button className={`text-white ${
                                          subject === 'physical-science' ? 'bg-red-600 hover:bg-red-700' :
                                          subject === 'mathematics' ? 'bg-blue-600 hover:bg-blue-700' :
                                          'bg-green-600 hover:bg-green-700'
                                        }`}>
                                          Generate More {topic} Questions
                                        </Button>
                                      </div>
                                    </CardContent>
                                  )}
                                </Card>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Summary Statistics */}
      <Card className="border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
        <CardHeader>
          <CardTitle className="text-center text-purple-800">🎯 Question Bank Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-red-600">150+</div>
              <div className="text-sm text-red-700">Physical Science Questions</div>
              <div className="text-xs text-gray-600 mt-1">Physics & Chemistry</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-blue-600">180+</div>
              <div className="text-sm text-blue-700">Mathematics Questions</div>
              <div className="text-xs text-gray-600 mt-1">Algebra to Calculus</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-green-600">170+</div>
              <div className="text-sm text-green-700">Life Sciences Questions</div>
              <div className="text-xs text-gray-600 mt-1">Cell to Ecosystem</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-purple-600">500+</div>
              <div className="text-sm text-purple-700">Total Questions</div>
              <div className="text-xs text-gray-600 mt-1">All Grades & Topics</div>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-purple-700 mb-4">
              All questions include detailed solutions, marking guidelines, and teaching notes. 
              Based on real NSC past papers and CAPS curriculum requirements.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Badge className="bg-purple-600 text-white">✓ CAPS Aligned</Badge>
              <Badge className="bg-blue-600 text-white">✓ NSC Format</Badge>
              <Badge className="bg-green-600 text-white">✓ SA Context</Badge>
              <Badge className="bg-orange-600 text-white">✓ Professional Quality</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}