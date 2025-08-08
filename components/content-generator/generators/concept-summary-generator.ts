import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Target, Calculator, Lightbulb, CheckCircle, Star } from 'lucide-react';
import { getCAPSContent } from '../content-data';
import { SUBJECTS, STUDY_RESOURCES } from '../constants';

export const generateDetailedConceptSummary = (subject: string, topic: string, grade: string, params: Record<string, string>) => {
  const complexity = params.complexity || 'intermediate';
  const subjectName = SUBJECTS[subject as keyof typeof SUBJECTS]?.name;
  const capsContent = getCAPSContent(subject, topic, grade);
  
  const content = `# Grade ${grade} ${subjectName} Comprehensive Concept Summary: ${topic}

## 🎯 DETAILED CAPS CONCEPT GUIDE
**Subject:** ${subjectName}
**Grade:** ${grade}
**Topic:** ${topic}
**Complexity Level:** ${complexity}
**Content Type:** Complete theoretical and practical overview with worked examples

## 📚 COMPREHENSIVE THEORETICAL FOUNDATION

### What is ${topic}?
${topic} is a fundamental concept in Grade ${grade} ${subjectName} that forms a crucial part of the CAPS (Curriculum and Assessment Policy Statement) curriculum. This concept represents essential principles that South African learners need to master for academic success, NSC examination preparation, and real-world application in our country's scientific, mathematical, and technological landscape.

Understanding ${topic} is critical because it:
• Provides foundational knowledge for advanced ${subjectName} studies in higher education
• Connects directly to multiple areas within the CAPS curriculum framework
• Has immediate practical applications in South African industries and daily life
• Forms an integral part of NSC examination assessment requirements
• Develops critical thinking, problem-solving, and analytical reasoning skills
• Prepares learners for careers in science, technology, engineering, and mathematics

### CAPS Curriculum Integration:
**Specific Aims Addressed:**
1. **KNOWING ${subjectName.toUpperCase()}**: Mastering factual, conceptual, and procedural knowledge
2. **UNDERSTANDING ${subjectName.toUpperCase()}**: Developing skills in interpreting, explaining, and analyzing
3. **DOING ${subjectName.toUpperCase()}**: Building capabilities in investigating, evaluating, and communicating

**Learning Outcomes Mastery:**
${capsContent.objectives.map((obj: string, index: number) => `
**Outcome ${index + 1}:** ${obj}
• **Knowledge Component**: What factual information must learners know?
• **Skills Component**: What abilities must learners demonstrate?
• **Application Component**: How will learners use this knowledge practically?
• **Assessment Method**: How will mastery be evaluated in CAPS assessments?
`).join('')}

## 🧮 COMPLETE MATHEMATICAL & SCIENTIFIC FRAMEWORK

### All Essential Formulas & Mathematical Relationships:

${capsContent.formulas?.map((formula: string, index: number) => `
### Formula ${index + 1}: ${formula}

**Mathematical Significance:**
${subject === 'physical-science' ? `
This equation represents the fundamental relationship between physical quantities in ${topic}. Each variable has specific physical meaning and must be expressed in appropriate SI units for accurate calculations.
` : subject === 'mathematics' ? `
This mathematical relationship demonstrates key principles of ${topic}, showing how different mathematical quantities relate to each other in systematic, predictable ways.
` : `
This relationship quantifies important biological processes in ${topic}, allowing scientists to measure, predict, and analyze living systems mathematically.
`}

**When to Apply This Formula:**
• **Condition 1**: ${subject === 'physical-science' ? 'When specific physical quantities are known and others need calculation' :
                     subject === 'mathematics' ? 'When mathematical relationships need to be established or verified' :
                     'When biological quantities need to be measured or predicted'}
• **Condition 2**: ${subject === 'physical-science' ? 'When experimental data requires theoretical verification' :
                     subject === 'mathematics' ? 'When problem-solving requires systematic mathematical approach' :
                     'When biological processes need quantitative analysis'}
• **Condition 3**: ${subject === 'physical-science' ? 'When real-world applications demand accurate calculations' :
                     subject === 'mathematics' ? 'When mathematical models need to represent real situations' :
                     'When biological research requires statistical or mathematical analysis'}

**Variable Definitions & Units:**
${subject === 'physical-science' ? `
All variables must be clearly defined with appropriate SI units:
• Physical quantities: meters (m), kilograms (kg), seconds (s), amperes (A), kelvin (K), moles (mol), candela (cd)
• Derived units: combinations of base units (e.g., m/s for velocity, kg⋅m/s² for force)
• Unit consistency: All calculations must maintain dimensional consistency throughout
` : subject === 'mathematics' ? `
All mathematical symbols and variables must be precisely defined:
• Independent variables: Input values that can be freely chosen
• Dependent variables: Output values determined by the relationship
• Constants: Fixed values that don't change within the problem context
• Parameters: Values that may vary between different applications
` : `
All biological quantities must be expressed with appropriate units:
• Microscopic measurements: micrometers (μm), nanometers (nm)
• Biological rates: per second (/s), per minute (/min), per hour (/h)
• Concentrations: moles per liter (mol/L), grams per liter (g/L)
• Statistical measures: means, standard deviations, percentages
`}

**Common Applications:**
• ${capsContent.realWorldExamples[index % capsContent.realWorldExamples.length]}
• ${subject === 'physical-science' ? 'Engineering design and technological innovation' :
     subject === 'mathematics' ? 'Data analysis and mathematical modeling' :
     'Medical research and biological conservation'}
• ${subject === 'physical-science' ? 'Quality control and industrial processes' :
     subject === 'mathematics' ? 'Economic planning and social statistics' :
     'Agricultural improvement and environmental monitoring'}

`).join('\n') || 'Key relationships and formulas for this topic'}

## 🔬 WORKED EXAMPLES WITH COMPLETE SOLUTIONS

${capsContent.workedExamples?.map((example: any, index: number) => `
### Example ${index + 1}: ${example.problem}

**Given Information:**
${example.solution.split('\n').slice(0, 3).join('\n')}

**Step-by-Step Solution:**
${example.solution}

**Alternative Solution Method:**
${subject === 'physical-science' ? `
Method 2 - Using Energy Principles:
• Apply conservation of energy or momentum
• Set up energy equations: KE + PE = constant
• Solve for unknown quantities
• Verify answer matches Method 1
` : subject === 'mathematics' ? `
Method 2 - Graphical Approach:
• Plot the function or relationship on coordinate axes
• Identify key features (intercepts, maxima, minima)
• Use graphical analysis to verify algebraic solution
• Check answer makes sense in context
` : `
Method 2 - Experimental Verification:
• Design controlled experiment to test theoretical prediction
• Collect and analyze experimental data
• Compare experimental results with calculated values
• Identify sources of error and uncertainty
`}

**Common Student Errors to Avoid:**
• ${subject === 'physical-science' ? 'Forgetting to convert units to SI before calculation' : 
     subject === 'mathematics' ? 'Mixing up order of operations or algebraic manipulation' : 
     'Confusing different biological processes or terminology'}

`).join('\n') + '\n' || ''}

## 🌍 SOUTH AFRICAN CONTEXT & APPLICATIONS

### Real-World Connections:
${capsContent.realWorldExamples.map((example: string, index: number) => `
**Application ${index + 1}: ${example}**
${subject === 'physical-science' ? `
• **Industry Context**: How this applies in SA mining, energy, or manufacturing
• **Technological Impact**: Modern applications in SA infrastructure and development
• **Environmental Considerations**: Effects on SA ecosystems and sustainability
• **Career Connections**: Job opportunities requiring this knowledge in SA
` : subject === 'mathematics' ? `
• **Economic Applications**: How this mathematics is used in SA business and finance
• **Social Impact**: Applications in education, healthcare, and social development
• **Technological Development**: Role in SA's growing technology sector
• **Career Pathways**: Mathematical careers available in the South African context
` : `
• **Biodiversity Relevance**: How this relates to SA's unique plants and animals
• **Conservation Applications**: Use in protecting SA's natural heritage
• **Agricultural Impact**: Applications in SA farming and food production
• **Health Implications**: Relevance to public health and medical research in SA
`}
`).join('')}

### Case Studies from South Africa:
${subject === 'physical-science' ? `
**Case Study 1: Renewable Energy in South Africa**
The physics of ${topic} plays a crucial role in understanding how solar panels, wind turbines, and other renewable energy technologies work. South Africa's abundant sunshine and wind resources make these technologies particularly relevant for our energy future.

**Case Study 2: Mining Applications**
${topic} principles are essential in South Africa's mining industry, from understanding rock mechanics to designing safety systems. This knowledge is directly applicable to careers in mining engineering and geological sciences.
` : subject === 'mathematics' ? `
**Case Study 1: Data Analysis in South African Census**
Statistics SA uses mathematical concepts like those in ${topic} to analyze population data, economic trends, and social indicators. This information guides government policy and development planning.

**Case Study 2: Financial Mathematics in Banking**
South African banks use mathematical models to calculate interest, assess risk, and develop financial products. Understanding ${topic} provides foundation knowledge for careers in actuarial science and financial analysis.
` : `
**Case Study 1: Biodiversity Conservation**
South Africa's rich biodiversity requires scientific understanding of ${topic} for effective conservation strategies. Research in the Kruger National Park and Cape Floral Kingdom applies these biological principles.

**Case Study 2: Agricultural Development**
Sustainable farming practices in South Africa rely on understanding ${topic} to improve crop yields, manage water resources, and develop drought-resistant varieties suited to our climate.
`}

## ✅ SELF-ASSESSMENT CHECKLIST

### Knowledge Mastery Check:
${capsContent.objectives.map((obj: string, index: number) => `
□ **Objective ${index + 1}**: ${obj}
   - Can explain concept clearly: ___/5
   - Can apply in calculations: ___/5
   - Can connect to real-world: ___/5
`).join('')}

### Skill Assessment:
□ **Problem-Solving**: Can work through complex ${topic} problems systematically
□ **Mathematical Skills**: Comfortable with all required calculations and formulas
□ **Communication**: Can explain concepts using appropriate scientific terminology
□ **Application**: Can connect theoretical knowledge to practical situations
□ **Exam Readiness**: Confident with past paper questions and time management

### Confidence Rating (1-10 scale):
- Understanding key concepts: ___/10
- Problem-solving ability: ___/10
- Formula application: ___/10
- Exam preparation: ___/10
- Real-world connections: ___/10

**Overall Study Guide Completion: ____%**

*Remember: Consistent effort and regular practice are the keys to success in ${topic}. Use this guide as your roadmap to examination success!*`;

  const formattedContent = (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6 rounded-xl">
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold">Comprehensive Concept Summary</h1>
          <h2 className="text-xl">Grade {grade} {subjectName}: {topic}</h2>
          <div className="flex items-center justify-center space-x-6 text-sm">
            <Badge className="bg-white/20 text-white border-white/30">CAPS Aligned</Badge>
            <Badge className="bg-white/20 text-white border-white/30">{complexity} Level</Badge>
            <Badge className="bg-white/20 text-white border-white/30">🇿🇦 SA Context</Badge>
          </div>
        </div>
      </div>

      {/* Theoretical Foundation */}
      <Card className="border-l-4 border-indigo-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-indigo-600" />
            <span>Comprehensive Theoretical Foundation</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-3">What is {topic}?</h4>
              <div className="text-indigo-700 space-y-4">
                <p>
                  {topic} is a fundamental concept in Grade {grade} {subjectName} that forms a crucial part of the CAPS curriculum. 
                  This concept represents essential principles that South African learners need to master for academic success, 
                  NSC examination preparation, and real-world application.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded border">
                    <h5 className="font-medium text-indigo-800 mb-2">Why It&apos;s Important:</h5>
                    <ul className="text-sm text-indigo-700 space-y-1">
                      <li>• Foundational knowledge for higher education</li>
                      <li>• Connects to multiple CAPS curriculum areas</li>
                      <li>• Practical applications in SA industries</li>
                      <li>• Essential for NSC examinations</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded border">
                    <h5 className="font-medium text-indigo-800 mb-2">Skills Developed:</h5>
                    <ul className="text-sm text-indigo-700 space-y-1">
                      <li>• Critical thinking and analysis</li>
                      <li>• Problem-solving strategies</li>
                      <li>• Mathematical reasoning</li>
                      <li>• Scientific communication</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-indigo-800 mb-3">CAPS Curriculum Integration:</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded border border-blue-200">
                  <h5 className="font-medium text-blue-800 mb-2">KNOWING {subjectName.toUpperCase()}</h5>
                  <p className="text-sm text-blue-700">Mastering factual, conceptual, and procedural knowledge</p>
                </div>
                <div className="p-4 bg-green-50 rounded border border-green-200">
                  <h5 className="font-medium text-green-800 mb-2">UNDERSTANDING {subjectName.toUpperCase()}</h5>
                  <p className="text-sm text-green-700">Developing skills in interpreting, explaining, and analyzing</p>
                </div>
                <div className="p-4 bg-purple-50 rounded border border-purple-200">
                  <h5 className="font-medium text-purple-800 mb-2">DOING {subjectName.toUpperCase()}</h5>
                  <p className="text-sm text-purple-700">Building capabilities in investigating, evaluating, and communicating</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mathematical Framework */}
      <Card className="border-l-4 border-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            <span>Complete Mathematical & Scientific Framework</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {capsContent.formulas?.map((formula: string, index: number) => (
              <div key={index} className="border-2 border-blue-200 rounded-lg p-6 bg-gradient-to-r from-blue-50 to-white">
                <div className="flex items-center justify-between mb-4">
                  <Badge className="bg-blue-600 text-white px-3 py-1">Formula {index + 1}</Badge>
                  <Badge variant="outline" className="text-blue-600">Essential Knowledge</Badge>
                </div>
                
                <div className="font-mono text-xl font-bold text-blue-900 mb-4 p-4 bg-white rounded border-2 border-blue-300">
                  {formula}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded border border-green-200">
                      <h5 className="font-medium text-green-800 mb-2">When to Apply:</h5>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• {subject === 'physical-science' ? 'Physical quantities known, others need calculation' :
                               subject === 'mathematics' ? 'Mathematical relationships need verification' :
                               'Biological quantities need measurement'}</li>
                        <li>• {subject === 'physical-science' ? 'Experimental data requires verification' :
                               subject === 'mathematics' ? 'Systematic mathematical approach needed' :
                               'Biological processes need quantitative analysis'}</li>
                      </ul>
                    </div>
                    
                    <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
                      <h5 className="font-medium text-yellow-800 mb-2">Variable Definitions:</h5>
                      <p className="text-sm text-yellow-700">
                        {subject === 'physical-science' ? 'All variables with appropriate SI units' :
                         subject === 'mathematics' ? 'All symbols precisely defined' :
                         'All biological quantities with proper units'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 bg-orange-50 rounded border border-orange-200">
                      <h5 className="font-medium text-orange-800 mb-2">Real-World Applications:</h5>
                      <ul className="text-sm text-orange-700 space-y-1">
                        <li>• {capsContent.realWorldExamples[index % capsContent.realWorldExamples.length]}</li>
                        <li>• {subject === 'physical-science' ? 'Engineering design and innovation' :
                               subject === 'mathematics' ? 'Data analysis and modeling' :
                               'Medical research and conservation'}</li>
                      </ul>
                    </div>
                    
                    <div className="p-3 bg-red-50 rounded border border-red-200">
                      <h5 className="font-medium text-red-800 mb-2">Common Mistakes:</h5>
                      <p className="text-sm text-red-700">
                        Unit conversion errors, wrong substitution, calculation mistakes
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )) || []}
          </div>
        </CardContent>
      </Card>

      {/* Worked Examples */}
      <Card className="border-l-4 border-green-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="h-5 w-5 text-green-600" />
            <span>Worked Examples with Complete Solutions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {capsContent.workedExamples?.map((example: any, index: number) => (
              <div key={index} className="border-2 border-green-200 rounded-lg p-6 bg-gradient-to-r from-green-50 to-white">
                <h4 className="text-lg font-bold text-green-800 mb-4">
                  📝 Example {index + 1}: {example.problem}
                </h4>
                
                <Card className="bg-white border border-green-200 mb-4">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base text-green-700">Complete Step-by-Step Solution:</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded font-mono text-sm whitespace-pre-line border">
                      {example.solution}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-blue-50 rounded border-blue-200">
                    <h5 className="font-medium text-blue-800 mb-2">💡 Alternative Method:</h5>
                    <div className="text-sm text-blue-700">
                      {subject === 'physical-science' ? 'Using energy principles or conservation laws' :
                       subject === 'mathematics' ? 'Using graphical approach or alternative algebraic method' :
                       'Using experimental verification or statistical analysis'}
                    </div>
                  </div>
                  <div className="p-3 bg-red-50 rounded border-red-200">
                    <h5 className="font-medium text-red-800 mb-2">⚠️ Common Errors:</h5>
                    <div className="text-sm text-red-700">
                      {subject === 'physical-science' ? 'Unit conversion, wrong formula selection' :
                       subject === 'mathematics' ? 'Order of operations, algebraic mistakes' :
                       'Process confusion, scale errors'}
                    </div>
                  </div>
                </div>
              </div>
            )) || []}
          </div>
        </CardContent>
      </Card>

      {/* Self-Assessment */}
      <Card className="border-l-4 border-purple-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-purple-600" />
            <span>Self-Assessment & Mastery Check</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-bold text-purple-800">📚 Knowledge Mastery:</h4>
              {capsContent.objectives.map((objective: string, index: number) => (
                <div key={index} className="p-3 bg-purple-50 rounded border border-purple-200">
                  <div className="flex items-center space-x-3 mb-2">
                    <input type="checkbox" className="rounded" />
                    <span className="font-medium text-purple-800">Objective {index + 1}</span>
                  </div>
                  <p className="text-sm text-purple-700">{objective}</p>
                  <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                    <div>Explain clearly: ___/5</div>
                    <div>Apply in calculations: ___/5</div>
                    <div>Connect to real-world: ___/5</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-purple-800">🎯 Skills Assessment:</h4>
              <div className="space-y-3">
                {[
                  'Problem-solving with systematic approach',
                  'Mathematical calculations and formulas',
                  'Scientific communication and terminology',
                  'Real-world application abilities',
                  'Exam readiness and time management'
                ].map((skill, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-purple-50 rounded border border-purple-200">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm text-purple-800">{skill}</span>
                  </div>
                ))}
              </div>
              
              <div className="p-4 bg-indigo-50 rounded border border-indigo-200">
                <h5 className="font-medium text-indigo-800 mb-3">Confidence Rating (1-10):</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Understanding key concepts:</span>
                    <span>___/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Problem-solving ability:</span>
                    <span>___/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Formula application:</span>
                    <span>___/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Exam preparation:</span>
                    <span>___/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Real-world connections:</span>
                    <span>___/10</span>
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
            <span>Free South African Study Resources</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STUDY_RESOURCES.filter(resource => 
              (resource.subject === subject || resource.subject === 'all') && resource.free && resource.southAfrican
            ).map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 border rounded-lg hover:bg-muted/50 transition-colors ${resource.featured ? 'border-primary bg-primary/5' : ''}`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-1">
                    <div className="font-medium">{resource.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{resource.description}</div>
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