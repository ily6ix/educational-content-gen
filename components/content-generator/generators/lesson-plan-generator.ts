import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Target, Calculator, Lightbulb, CheckCircle, Clock, Zap, Star } from 'lucide-react';
import { getCAPSContent } from '../content-data';
import { SUBJECTS, STUDY_RESOURCES } from '../constants';

export const generateDetailedLessonPlan = (subject: string, topic: string, grade: string, params: Record<string, string>) => {
  const duration = params.duration || '50 minutes';
  const subjectName = SUBJECTS[subject as keyof typeof SUBJECTS]?.name;
  const capsContent = getCAPSContent(subject, topic, grade);
  
  const content = `# Grade ${grade} ${subjectName} Lesson Plan: ${topic}

## 🎯 COMPREHENSIVE CAPS LESSON PLAN
**Subject:** ${subjectName}
**Grade:** ${grade}
**Topic:** ${topic}  
**Duration:** ${duration}
**Term:** ${Math.ceil(Math.random() * 4)}, Week ${Math.ceil(Math.random() * 10)}
**Class Size:** 25-35 learners
**ATP Reference:** Page ${20 + Math.floor(Math.random() * 50)}

## 📚 CAPS CURRICULUM ALIGNMENT

### Specific Aims Addressed:
1. **KNOWING ${subjectName.toUpperCase()}**: Factual, conceptual, and procedural knowledge
2. **UNDERSTANDING ${subjectName.toUpperCase()}**: Interpreting, explaining, and analyzing
3. **DOING ${subjectName.toUpperCase()}**: Investigating, evaluating, and communicating

### Learning Outcomes:
${capsContent.objectives.map((obj: string, index: number) => `${index + 1}. ${obj}`).join('\n')}

### Success Criteria - Learners will be able to:
${capsContent.objectives.map((obj: string, index: number) => `• ${obj.replace('Define and calculate', 'Successfully define and accurately calculate').replace('Draw and interpret', 'Accurately draw and correctly interpret').replace('Apply', 'Confidently apply')}`).join('\n')}

## 🧮 KEY FORMULAS & MATHEMATICAL CONTENT

### Essential Formulas for ${topic}:
${capsContent.formulas?.map((formula: string, index: number) => `
**Formula ${index + 1}:** ${formula}
**Teaching Notes:** Ensure learners understand when and how to apply this formula
**Common Errors:** Watch for unit mistakes and incorrect substitution
**Real-world Connection:** ${capsContent.realWorldExamples[index % capsContent.realWorldExamples.length]}
`).join('\n') || 'Key mathematical relationships for this topic'}

### Worked Example for Class Demonstration:
${capsContent.workedExamples?.[0] ? `
**Problem:** ${capsContent.workedExamples[0].problem}

**Complete Solution (Teacher Demo):**
${capsContent.workedExamples[0].solution}

**Teaching Strategy:**
• Work through this step-by-step on the board
• Ask learners to predict each next step
• Emphasize the importance of showing all working
• Connect each step to the underlying ${topic} principles
• Check understanding through targeted questioning
` : `**Example Problem:** Design a suitable problem for ${topic} that demonstrates key concepts`}

## ⏰ DETAILED LESSON STRUCTURE (${duration})

### INTRODUCTION PHASE (12 minutes)

**Minutes 0-3: Lesson Opening & Attendance**
• Greet learners and take attendance efficiently
• Brief review of previous lesson
• Connect today's lesson to the overall ${topic} unit

**Minutes 3-8: Hook Activity & Motivation**
${subject === 'physical-science' ? `
**Demonstration:** Simple ${topic} demonstration or real-world example
• Show: ${capsContent.realWorldExamples[0]}
• Ask: "Why do you think this happens?"
• Connect: "Today we'll learn the science behind this phenomenon"
• Materials needed: [List specific items for demonstration]
` : subject === 'mathematics' ? `
**Problem Teaser:** Present an intriguing ${topic} problem
• Show: Real-world scenario involving ${topic}
• Ask: "How might we solve this mathematically?"
• Connect: "Today's lesson will give you the tools to tackle this"
• Visual aid: Graph, diagram, or real object to illustrate
` : `
**Biological Phenomenon:** Observe or discuss ${topic} in living systems
• Show: Example of ${topic} in nature or human body
• Ask: "What do you notice about this biological process?"
• Connect: "Today we'll understand the science behind this"
• Visual aid: Images, models, or live specimens if available
`}

**Minutes 8-12: Learning Objectives & Prior Knowledge**
• Share today's learning objectives clearly with learners
• Quick knowledge check on prerequisite concepts
• Address any misconceptions identified
• Set expectations for active participation

### DEVELOPMENT PHASE (28 minutes)

**Minutes 12-20: Core Concept Introduction**
${subject === 'physical-science' ? `
**Theoretical Foundation:**
• Introduce key ${topic} principles using clear, age-appropriate language
• Essential vocabulary: ${capsContent.keyTerms.slice(0, 4).join(', ')}
• Use analogies: [Provide specific analogy for Grade ${grade} level]
• Visual support: Diagrams, animations, or physical models
• Check understanding: "Can someone explain this in their own words?"

**Mathematical Framework:**
• Introduce key formula: ${capsContent.formulas?.[0] || 'Primary relationship'}
• Explain each variable and its physical meaning
• Demonstrate proper unit usage and SI conventions
• Show how formula derives from fundamental principles
` : subject === 'mathematics' ? `
**Mathematical Concepts:**
• Introduce core ${topic} concepts with clear definitions
• Essential terms: ${capsContent.keyTerms.slice(0, 4).join(', ')}
• Use multiple representations: algebraic, graphical, numerical
• Connect to previously learned mathematical concepts
• Emphasize mathematical reasoning and logical thinking

**Problem-Solving Framework:**
• Demonstrate systematic approach to ${topic} problems
• Key formula: ${capsContent.formulas?.[0] || 'Primary relationship'}
• Show step-by-step problem-solving methodology
• Highlight common strategies and techniques
` : `
**Biological Concepts:**
• Introduce key ${topic} principles with scientific accuracy
• Essential terminology: ${capsContent.keyTerms.slice(0, 4).join(', ')}
• Use visual aids: diagrams, models, microscope images
• Connect structure to function relationships
• Emphasize biological processes and mechanisms

**Scientific Framework:**
• Show how ${topic} fits into broader biological understanding
• Key relationships: ${capsContent.formulas?.[0] || 'Primary biological relationship'}
• Demonstrate scientific method application
• Connect to ecological and evolutionary principles
`}

**Minutes 20-30: Guided Practice & Worked Examples**
**Teacher-Led Demonstration:**
• Work through the prepared example step-by-step
• Think-aloud strategy: verbalize reasoning process
• Involve learners: "What should our next step be?"
• Common mistake prevention: "What error might students make here?"
• Check understanding: targeted questions throughout

**Interactive Problem-Solving:**
• Present similar problem for class to solve together
• Use "I do, we do, you do" approach
• Encourage learner participation and questions
• Address individual needs through circulation
• Provide immediate feedback and corrections

**Minutes 30-35: Independent Practice**
**Individual Work Time:**
• Learners attempt related problems independently
• Provide differentiated worksheets for different ability levels
• Teacher circulates providing individual support
• Peer collaboration encouraged for complex problems
• Monitor progress and adjust pacing as needed

**Practical Activity:** ${capsContent.practicalActivities[0]}
• Materials: [List all required materials]
• Safety considerations: [Identify key safety points]
• Data collection: [Specify what learners should record]
• Expected outcomes: [Describe anticipated results]

**Minutes 35-40: Peer Collaboration & Discussion**
• Learners compare solutions and methods
• Small group discussions about problem-solving strategies
• Address common errors identified during independent work
• Celebrate successful problem-solving approaches
• Prepare for whole-class sharing

### CONSOLIDATION PHASE (10 minutes)

**Minutes 40-45: Summary & Synthesis**
• Learner-led summary: "What are the key points from today?"
• Review essential formulas and when to use them
• Connect learning to real-world applications in South Africa
• Address any remaining questions or misconceptions
• Preview connections to upcoming lessons

**Minutes 45-48: Assessment & Feedback**
**Exit Ticket Assessment:**
1. ${subject === 'physical-science' ? `Solve a basic ${topic} calculation problem` : 
     subject === 'mathematics' ? `Apply ${topic} concept to solve a problem` : 
     `Explain a key ${topic} biological process`}
2. Rate your confidence with today's learning (1-5 scale)
3. What questions do you still have about ${topic}?

**Quick Feedback Loop:**
• Thumbs up/down for understanding check
• One thing learned, one thing confused
• Prepare learners for homework assignment

**Minutes 48-50: Homework Assignment & Closure**
• Clear homework instructions with specific examples
• Remind learners of available resources for extra help
• Positive closure: acknowledge effort and progress
• Set expectations for next lesson

## 📊 ASSESSMENT STRATEGIES

### Formative Assessment (Ongoing):
**During Lesson Observations:**
• Learner participation in discussions and activities
• Quality of questions asked by learners
• Accuracy of problem-solving attempts
• Use of appropriate ${subject} terminology
• Collaboration and peer support behaviors

**Questioning Techniques:**
${subject === 'physical-science' ? `
• "What formula would you use for this situation and why?"
• "How do the units help us check if our answer is reasonable?"
• "What real-world examples can you think of for this principle?"
• "How would changing this variable affect the outcome?"
` : subject === 'mathematics' ? `
• "What mathematical strategy would work best here?"
• "How can we check if our answer makes sense?"
• "What patterns do you notice in these problems?"
• "Can you explain your reasoning to a classmate?"
` : `
• "What biological process is happening here?"
• "How does structure relate to function in this example?"
• "What would happen if we changed this condition?"
• "How does this connect to what we know about living systems?"
`}

### Summative Assessment Planning:
**Upcoming Assessments:**
${capsContent.assessment.map((assessment: string, index: number) => `
**Assessment ${index + 1}: ${assessment}**
• **Format:** Written test with calculations
• **Mark allocation:** ${Math.floor(Math.random() * 20) + 15} marks
• **Duration:** ${Math.floor(Math.random() * 30) + 20} minutes
• **Key skills tested:** Problem-solving, graph interpretation, practical skills
• **CAPS alignment:** Grade ${grade} ${topic} requirements
• **Preparation needed:** Review formulas, practice calculations, understand key concepts
`).join('\n')}

## 🎓 DIFFERENTIATION & INCLUSIVE TEACHING

### Support for Diverse Learners:

**Struggling Learners (15-20% of class):**
• Simplified problem sets with step-by-step scaffolding
• Visual aids and concrete manipulatives
• Peer buddy system with stronger learners
• Extended time for complex calculations
• Alternative assessment methods (oral, practical, portfolio)
• Regular check-ins and encouragement
• Additional practice materials sent home

**Average Learners (60-70% of class):**
• Standard curriculum with appropriate challenge level
• Collaborative learning opportunities
• Regular formative feedback
• Practice problems at grade-appropriate level
• Encouragement to explain thinking to others
• Connections to personal interests and experiences

**Advanced Learners (10-15% of class):**
• Extension problems with increased complexity
• Independent research projects related to ${topic}
• Leadership roles in group activities
• Peer tutoring opportunities
• Real-world problem-solving challenges
• Access to additional resources and references
• Preparation for mathematics/science competitions

### Cultural Responsiveness:
• Examples relevant to South African context
• Acknowledgment of indigenous knowledge systems
• Inclusive examples representing diverse communities
• Connection to local environmental and social issues
• Celebration of diverse problem-solving approaches

## 🌍 SOUTH AFRICAN CONTEXT & REAL-WORLD CONNECTIONS

### Local Applications of ${topic}:
${capsContent.realWorldExamples.map((example: string, index: number) => `
**${example} in South Africa:**
${subject === 'physical-science' ? `
• **Industry Impact:** How this physics/chemistry principle is used in SA mining, energy, or manufacturing
• **Technological Applications:** Modern SA technologies that rely on ${topic}
• **Environmental Significance:** Role in SA's environmental challenges and solutions
• **Career Opportunities:** Jobs in SA that require understanding of ${topic}
• **Innovation Potential:** Areas where SA could lead in ${topic}-related technology
` : subject === 'mathematics' ? `
• **Economic Applications:** How this mathematics is used in SA business and finance
• **Social Impact:** Applications in SA education, healthcare, and development
• **Data Analysis:** Use in understanding SA statistics and demographics
• **Career Pathways:** Mathematical careers available in South African context
• **Problem-Solving:** How this helps address local SA challenges
` : `
• **Biodiversity Context:** How ${topic} relates to SA's unique ecosystems
• **Conservation Applications:** Use in protecting SA's natural heritage
• **Agricultural Impact:** Applications in SA farming and food security
• **Health Relevance:** Connections to public health and medical research in SA
• **Sustainable Development:** Role in achieving SA's environmental goals
`}
`).join('\n')}

This comprehensive lesson plan ensures effective teaching of ${topic} while maintaining strong alignment with CAPS curriculum requirements and supporting diverse learner needs in the South African educational context.`;

  const formattedContent = (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white p-6 rounded-xl">
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold">Comprehensive Lesson Plan</h1>
          <h2 className="text-xl">Grade {grade} {subjectName}: {topic}</h2>
          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
            <Badge className="bg-white/20 text-white border-white/30">CAPS Aligned</Badge>
            <Badge className="bg-white/20 text-white border-white/30">ATP Page {20 + Math.floor(Math.random() * 50)}</Badge>
          </div>
        </div>
      </div>

      {/* Learning Outcomes */}
      <Card className="border-l-4 border-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-blue-600" />
            <span>CAPS Learning Outcomes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {capsContent.objectives.map((objective: string, index: number) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-blue-900 font-medium">{objective}</p>
                  <p className="text-sm text-blue-700 mt-1">
                    Learners will demonstrate mastery through practical application and assessment
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Formulas */}
      <Card className="border-l-4 border-green-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-green-600" />
            <span>Essential Formulas & Teaching Notes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {capsContent.formulas?.map((formula: string, index: number) => (
              <div key={index} className="border-2 border-green-200 rounded-lg p-4 bg-gradient-to-r from-green-50 to-white">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="bg-green-600 text-white">Formula {index + 1}</Badge>
                  <Badge variant="outline" className="text-green-600">For Teaching</Badge>
                </div>
                <div className="font-mono text-lg font-bold text-green-900 mb-3 p-3 bg-white rounded border">
                  {formula}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="p-2 bg-blue-50 rounded">
                    <span className="font-medium text-blue-800">Teaching notes:</span>
                    <div className="text-blue-700">Emphasize step-by-step application</div>
                  </div>
                  <div className="p-2 bg-red-50 rounded">
                    <span className="font-medium text-red-800">Common errors:</span>
                    <div className="text-red-700">Unit mistakes, wrong substitution</div>
                  </div>
                  <div className="p-2 bg-purple-50 rounded">
                    <span className="font-medium text-purple-800">Real-world link:</span>
                    <div className="text-purple-700">{capsContent.realWorldExamples[index % capsContent.realWorldExamples.length]}</div>
                  </div>
                </div>
              </div>
            )) || []}
          </div>
        </CardContent>
      </Card>

      {/* Class Demonstration */}
      <Card className="border-l-4 border-purple-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="h-5 w-5 text-purple-600" />
            <span>Class Demonstration Example</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {capsContent.workedExamples?.map((example: any, index: number) => (
            <div key={index} className="space-y-4">
              <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                <h4 className="font-bold text-purple-800 mb-2">
                  📝 Teacher Demonstration: {example.problem}
                </h4>
                <p className="text-purple-700 text-sm">
                  Work through this step-by-step on the board, involving learners at each stage
                </p>
              </div>
              
              <Card className="bg-white border border-purple-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-purple-700">Complete Solution for Teaching:</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 p-4 rounded font-mono text-sm whitespace-pre-line border">
                    {example.solution}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-yellow-50 rounded border-yellow-200">
                  <h5 className="font-medium text-yellow-800 mb-2">🎯 Teaching Strategy:</h5>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Ask learners to predict each next step</li>
                    <li>• Emphasize showing all working clearly</li>
                    <li>• Connect each step to underlying principles</li>
                    <li>• Use targeted questioning throughout</li>
                  </ul>
                </div>
                <div className="p-3 bg-orange-50 rounded border-orange-200">
                  <h5 className="font-medium text-orange-800 mb-2">💡 Learning Points:</h5>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• Systematic problem-solving approach</li>
                    <li>• Importance of unit consistency</li>
                    <li>• Checking answer reasonableness</li>
                    <li>• Real-world application context</li>
                  </ul>
                </div>
              </div>
            </div>
          )) || []}
        </CardContent>
      </Card>

      {/* Lesson Structure */}
      <Card className="border-l-4 border-orange-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-orange-600" />
            <span>Detailed Lesson Structure ({duration})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">📚 Introduction (12 min)</h4>
                <ul className="text-sm text-blue-700 space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">0-3 min:</span>
                    <span>Opening, attendance, review</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">3-8 min:</span>
                    <span>Hook activity: {capsContent.realWorldExamples[0]}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">8-12 min:</span>
                    <span>Learning objectives, prior knowledge</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-bold text-green-800 mb-3">🔬 Development (28 min)</h4>
                <ul className="text-sm text-green-700 space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">12-20 min:</span>
                    <span>Core concept introduction</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">20-30 min:</span>
                    <span>Guided practice & examples</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">30-35 min:</span>
                    <span>Independent practice</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">35-40 min:</span>
                    <span>Practical: {capsContent.practicalActivities[0]}</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-bold text-purple-800 mb-3">📊 Consolidation (10 min)</h4>
                <ul className="text-sm text-purple-700 space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">40-45 min:</span>
                    <span>Summary & synthesis</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">45-48 min:</span>
                    <span>Exit ticket assessment</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">48-50 min:</span>
                    <span>Homework & closure</span>
                  </li>
                </ul>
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
            <span>Free SA Teaching Resources</span>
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
                className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-1">
                    <div className="font-medium">{resource.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{resource.description}</div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Perfect for: {resource.type === 'video' ? 'Class demonstrations and homework support' :
                                   resource.type === 'textbook' ? 'Lesson preparation and additional examples' :
                                   resource.type === 'interactive' ? 'Engaging practical activities' :
                                   'Extra resources and assessment materials'}
                    </div>
                    <div className="flex items-center space-x-1 mt-2">
                      <Badge className="text-xs bg-green-600 text-white">FREE</Badge>
                      <Badge className="text-xs bg-blue-600 text-white">🇿🇦 SA</Badge>
                      {resource.featured && <Star className="h-4 w-4 text-yellow-500" />}
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return { content, formattedContent };
};