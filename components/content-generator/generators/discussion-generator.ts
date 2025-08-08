import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Target, CheckCircle, Clock, Zap, Star, Users } from 'lucide-react';
import { getCAPSContent } from '../content-data';
import { SUBJECTS, STUDY_RESOURCES } from '../constants';

export const generateDetailedDiscussionPrompts = (subject: string, topic: string, grade: string, params: Record<string, string>) => {
  const questionType = params.questionType || 'analytical';
  const subjectName = SUBJECTS[subject as keyof typeof SUBJECTS]?.name;
  const capsContent = getCAPSContent(subject, topic, grade);
  
  const content = `# Grade ${grade} ${subjectName} Discussion Questions: ${topic}

## 🎯 CAPS DISCUSSION GUIDE WITH COMPREHENSIVE NOTES
**Subject:** ${subjectName}
**Grade:** ${grade}
**Topic:** ${topic} 
**Discussion Type:** ${questionType}
**Duration:** 45 minutes
**Optimal Group Size:** 4-6 learners per group
**Class Size:** 25-35 learners

## 📚 FACILITATOR PREPARATION GUIDE

### Essential Knowledge Review:
${capsContent.formulas?.map((formula: string, index: number) => `
**Key Formula ${index + 1}:** ${formula}
**Teaching Notes:** Ensure learners understand practical application
**Discussion Connection:** How this formula relates to real-world problem-solving
**Common Misconceptions:** Students often confuse variables or units
**Assessment Link:** This will appear in upcoming ${questionType} assessments
`).join('\n') || 'Key concepts and relationships for discussion'}

### Vocabulary Reinforcement:
${capsContent.keyTerms.map((term: string, index: number) => `
**Term ${index + 1}: ${term}**
• **Definition:** Complete scientific/mathematical definition with context
• **Grade ${grade} Application:** How students should use this term correctly
• **Real-world Connection:** Where students encounter this in SA context
• **Discussion Use:** Encourage students to use this term in explanations
• **Assessment Importance:** Essential vocabulary for ${questionType} success
`).join('\n')}

## ⏰ DETAILED DISCUSSION STRUCTURE (45 minutes)

### PHASE 1: ACTIVATION & KNOWLEDGE CHECK (10 minutes)

**Opening Activity (5 minutes):**
${subject === 'physical-science' ? `
**Quick Formula Recall Challenge:**
• Display key ${topic} formulas on board/screen
• Learners write down what each variable represents
• Quick pair-share to check understanding
• Address any immediate confusion about symbols or units
• Connect to previous lesson: "Yesterday we learned..."
` : subject === 'mathematics' ? `
**Mathematical Warm-up:**
• Present quick ${topic} problem for mental calculation
• Learners share different solution strategies
• Discuss which approach is most efficient
• Review key mathematical vocabulary from previous lessons
• Connect to broader mathematical concepts
` : `
**Biological Quick-Think:**
• Show image/diagram related to ${topic}
• "What biological processes do you observe?"
• "How does structure relate to function here?"
• Activate prior knowledge about living systems
• Connect to Grade ${grade} curriculum progression
`}

**Context Setting (5 minutes):**
• "Today we're exploring ${topic} through discussion and analysis"
• "We'll connect theory to South African real-world applications"
• "Your goal is to think critically and support ideas with evidence"
• "Everyone's perspective and questions are valuable"
• Set ground rules: respectful listening, evidence-based arguments, building on others' ideas

### PHASE 2: DEEP EXPLORATION & ANALYSIS (25 minutes)

#### Core Discussion Question 1: Problem-Solving & Application (8 minutes)
**Main Question:** "Let's solve this ${topic} challenge together and discuss our approach:"

**Problem Presentation:**
${capsContent.workedExamples?.[0] ? `
${capsContent.workedExamples[0].problem}

**Guided Solution Process:**
${capsContent.workedExamples[0].solution.split('\n').slice(0, 4).map((step: string) => `• ${step}`).join('\n')}
` : `**Sample Problem:** Create appropriate ${topic} problem for Grade ${grade} level`}

**Discussion Prompts:**
• "What information do we have and what do we need to find?"
• "Which approach or formula should we use and why?"
• "What could go wrong in this type of calculation?"
• "How do we verify our answer makes sense?"
• "Where might we encounter similar problems in real life?"

#### Core Discussion Question 2: South African Applications (8 minutes)
**Main Question:** "How is ${topic} applied in South African industries, research, or daily life? Give specific examples and explain the science/mathematics involved."

**Structured Exploration:**
${subject === 'physical-science' ? `
**SA Industry Applications:**
• **Mining Sector:** How do SA mining companies use ${topic} principles?
• **Energy Industry:** Applications in SA's power generation and renewable energy
• **Manufacturing:** Role in SA manufacturing processes and quality control
• **Transportation:** Use in SA vehicle design, traffic systems, and logistics
• **Technology Sector:** How SA tech companies apply ${topic} knowledge

**Discussion Depth:**
• "What specific calculations would engineers need to perform?"
• "How accurate do these calculations need to be and why?"
• "What would happen if there were errors in these calculations?"
• "How has technology changed these applications in SA?"
• "What career opportunities exist in SA that require this knowledge?"
` : subject === 'mathematics' ? `
**SA Economic & Social Applications:**
• **Banking & Finance:** How SA banks use ${topic} for interest, loans, investments
• **Government Planning:** Role in SA demographic analysis and policy making  
• **Business Analytics:** Use in SA companies for decision-making and forecasting
• **Education Research:** Applications in SA educational statistics and research
• **Healthcare Systems:** Mathematical modeling in SA public health planning

**Discussion Depth:**
• "What mathematical models help SA businesses make decisions?"
• "How does Statistics SA use these concepts in population studies?"
• "What role does this play in SA's economic development planning?"
• "How might this mathematics help address SA's social challenges?"
• "What career paths in SA require strong mathematical skills?"
` : `
**SA Biological & Environmental Applications:**
• **Conservation Biology:** Use in protecting SA's biodiversity hotspots
• **Agricultural Research:** Applications in SA crop improvement and food security
• **Medical Research:** Role in SA health research and disease prevention
• **Marine Biology:** Applications in SA's coastal and marine ecosystems
• **Environmental Management:** Use in SA's sustainability and climate research

**Discussion Depth:**
• "How do SA scientists use ${topic} knowledge in research?"
• "What role does this play in protecting SA's unique species?"
• "How might this help address SA's environmental challenges?"
• "What career opportunities exist in SA biological sciences?"
• "How does this connect to SA's sustainable development goals?"
`}

#### Core Discussion Question 3: Critical Analysis & Problem-Solving (9 minutes)
**Main Question:** "Compare different approaches to ${topic} problems. Which strategies work best and why? How do we know when our solutions are correct?"

**Analytical Framework:**
**Strategy Comparison:**
• **Method 1:** ${subject === 'physical-science' ? 'Formula-based calculation approach' : 
                   subject === 'mathematics' ? 'Algebraic manipulation method' : 
                   'Experimental investigation method'}
• **Method 2:** ${subject === 'physical-science' ? 'Graphical analysis approach' : 
                   subject === 'mathematics' ? 'Graphical representation method' : 
                   'Theoretical prediction method'}
• **Method 3:** ${subject === 'physical-science' ? 'Energy/conservation principle approach' : 
                   subject === 'mathematics' ? 'Logical reasoning approach' : 
                   'Comparative analysis method'}

**Critical Thinking Prompts:**
• "What are the advantages and disadvantages of each approach?"
• "When would you choose one method over another?"
• "How do these different methods connect to each other?"
• "Which approach gives the most reliable results and why?"
• "How do professionals in SA industries choose their methods?"

### PHASE 3: SYNTHESIS & FUTURE CONNECTIONS (10 minutes)

#### Consolidation Questions (6 minutes):
1. **Conceptual Integration:** "What is the most important ${topic} principle we discussed and why?"
2. **Confidence Assessment:** "Rate your confidence with ${topic} applications (1-10) and explain your reasoning"
3. **Learning Extension:** "What questions about ${topic} would you like to investigate further?"
4. **Resource Planning:** "Which free SA resources will you use to strengthen your ${topic} understanding?"
5. **Future Connections:** "How does today's discussion prepare us for upcoming ${topic} assessments?"

#### Action Planning (4 minutes):
**Individual Commitments:**
• Each learner identifies one specific ${topic} skill to practice
• Students choose one SA application to research further
• Pairs commit to helping each other with challenging concepts
• Class agrees on study strategies for upcoming assessments

**Homework Connections:**
• Tonight's homework will build on today's discussion insights
• Students will research one discussed SA application in detail
• Preparation for next lesson based on identified learning needs
• Optional extension activities for interested learners

## 📊 COMPREHENSIVE ASSESSMENT RUBRIC

### Discussion Participation Excellence Indicators:

**Level 4 - Exceptional (90-100%):**
• Demonstrates deep, sophisticated understanding of ${topic} concepts
• Uses precise scientific/mathematical terminology consistently and correctly
• Provides detailed explanations with clear, logical reasoning and evidence
• Actively facilitates learning by asking probing questions and helping others
• Makes insightful connections between ${topic} and multiple SA applications

**Level 3 - Proficient (75-89%):**
• Shows solid understanding of ${topic} principles with minor gaps
• Uses appropriate vocabulary correctly most of the time
• Explains thinking with adequate detail and generally sound reasoning
• Participates actively and respectfully in all discussion phases
• Makes meaningful connections to practical SA applications

**Level 2 - Developing (60-74%):**
• Demonstrates basic understanding of ${topic} with some significant gaps
• Uses scientific/mathematical terminology inconsistently or with minor errors
• Requires prompting to explain reasoning or provide detailed explanations
• Participates but may need encouragement or direct questioning
• Makes limited connections to real-world applications

**Level 1 - Beginning (Below 60%):**
• Shows limited understanding of ${topic} concepts with major gaps
• Struggles with appropriate vocabulary and scientific/mathematical language
• Difficulty explaining reasoning even with significant prompting
• Minimal participation without substantial support and encouragement
• Unable to make meaningful connections to practical applications

This comprehensive discussion guide ensures meaningful, deep engagement with ${topic} while building critical thinking, problem-solving confidence, and real-world application understanding through detailed mathematical and scientific exploration in authentic South African contexts.`;

  const formattedContent = (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-xl">
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold">Comprehensive Discussion Guide</h1>
          <h2 className="text-xl">Grade {grade} {subjectName}: {topic}</h2>
          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>45 minutes</span>
            </div>
            <Badge className="bg-white/20 text-white border-white/30">{questionType} Discussion</Badge>
            <Badge className="bg-white/20 text-white border-white/30">4-6 per group</Badge>
          </div>
        </div>
      </div>

      {/* Preparation Guide */}
      <Card className="border-l-4 border-orange-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-orange-600" />
            <span>Facilitator Preparation Guide</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-orange-800 mb-3">🔑 Essential Knowledge Review:</h4>
              <div className="space-y-3">
                {capsContent.formulas?.map((formula: string, index: number) => (
                  <div key={index} className="p-3 bg-orange-50 rounded border border-orange-200">
                    <div className="font-mono text-base font-bold text-orange-900 mb-2">{formula}</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="font-medium text-orange-800">Teaching Notes:</span>
                        <div className="text-orange-700">Ensure learners understand practical application</div>
                      </div>
                      <div>
                        <span className="font-medium text-orange-800">Discussion Use:</span>
                        <div className="text-orange-700">Connect to real-world problem-solving</div>
                      </div>
                    </div>
                  </div>
                )) || []}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-orange-800 mb-3">📚 Vocabulary Reinforcement:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {capsContent.keyTerms.map((term: string, index: number) => (
                  <div key={index} className="p-3 bg-yellow-50 rounded border border-yellow-200">
                    <div className="font-medium text-yellow-800">{term}</div>
                    <div className="text-sm text-yellow-700 mt-1">
                      Essential vocabulary for Grade {grade} {topic} discussions
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Discussion Structure */}
      <Card className="border-l-4 border-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-blue-600" />
            <span>Detailed Discussion Structure (45 minutes)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-bold text-green-800 mb-3">🚀 Activation (10 min)</h4>
                <ul className="text-sm text-green-700 space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">0-5 min:</span>
                    <span>Formula recall & knowledge check</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">5-10 min:</span>
                    <span>Context setting & ground rules</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">🔍 Deep Exploration (25 min)</h4>
                <ul className="text-sm text-blue-700 space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">Q1 (8 min):</span>
                    <span>Problem-solving approach</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">Q2 (8 min):</span>
                    <span>SA applications & industry</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">Q3 (9 min):</span>
                    <span>Critical analysis & strategies</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-bold text-purple-800 mb-3">🎯 Synthesis (10 min)</h4>
                <ul className="text-sm text-purple-700 space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">6 min:</span>
                    <span>Consolidation questions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-medium">4 min:</span>
                    <span>Action planning & homework</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assessment Rubric */}
      <Card className="border-l-4 border-purple-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-purple-600" />
            <span>Comprehensive Assessment Rubric</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { level: 'Exceptional', range: '90-100%', color: 'green', description: 'Deep understanding, precise terminology, facilitates learning' },
                { level: 'Proficient', range: '75-89%', color: 'blue', description: 'Solid understanding, appropriate vocabulary, active participation' },
                { level: 'Developing', range: '60-74%', color: 'yellow', description: 'Basic understanding, inconsistent terminology, needs prompting' },
                { level: 'Beginning', range: 'Below 60%', color: 'red', description: 'Limited understanding, struggles with vocabulary, minimal participation' }
              ].map((level, index) => (
                <div key={index} className={`p-3 bg-${level.color}-50 rounded border border-${level.color}-200`}>
                  <div className={`font-bold text-${level.color}-800`}>Level {4 - index}: {level.level}</div>
                  <div className={`text-sm text-${level.color}-700 mb-2`}>({level.range})</div>
                  <div className={`text-xs text-${level.color}-600`}>{level.description}</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Free Resources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <span>Free SA Resources for Extended Discussion</span>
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
                      Discussion Use: {resource.type === 'video' ? 'Pre-discussion preparation and follow-up reinforcement' :
                                       resource.type === 'textbook' ? 'Research material for SA application examples' :
                                       resource.type === 'interactive' ? 'Hands-on exploration during or after discussion' :
                                       'Extended resources for curious learners'}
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