import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Target, Calculator, Lightbulb, CheckCircle, Zap, Star, BookOpen, TrendingUp, Award, Clock } from 'lucide-react';
import { getCAPSContent } from '../content-data';
import { SUBJECTS, STUDY_RESOURCES } from '../constants';

export const generateDetailedStudyGuide = (subject: string, topic: string, grade: string, params: Record<string, string>) => {
  const examType = params.examType || 'Term Test';
  const subjectName = SUBJECTS[subject as keyof typeof SUBJECTS]?.name;
  const capsContent = getCAPSContent(subject, topic, grade);
  
  const content = `# Grade ${grade} ${subjectName} Study Guide: ${topic}

## 🎯 COMPREHENSIVE CAPS STUDY GUIDE
**Subject:** ${subjectName}
**Grade:** ${grade}  
**Topic:** ${topic}
**Assessment Type:** ${examType}
**Study Duration:** 4-6 hours recommended

## 📚 LEARNING OUTCOMES & OBJECTIVES
By completing this study guide, you will be able to:
${capsContent.objectives.map((obj: string, index: number) => `${index + 1}. ${obj}`).join('\n')}

## 🧮 ESSENTIAL FORMULAS & EQUATIONS

### Core Mathematical Relationships:
${capsContent.formulas?.map((formula: string, index: number) => `
**Formula ${index + 1}:** 
\`${formula}\`

**When to use:** ${
  subject === 'physical-science' ? 'Apply when calculating physical quantities in ' + topic.toLowerCase() + ' problems' :
  subject === 'mathematics' ? 'Use for solving ' + topic.toLowerCase() + ' equations and applications' :
  'Calculate biological quantities related to ' + topic.toLowerCase()
}

**Key variables:** All symbols must be clearly defined with appropriate SI units
**Common mistakes:** Ensure correct substitution and unit consistency
`).join('\n') || 'Key relationships and formulas for this topic'}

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
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-xl">
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold">Comprehensive Study Guide</h1>
          <h2 className="text-xl">Grade {grade} {subjectName}: {topic}</h2>
          <div className="flex items-center justify-center space-x-6 text-sm">
            <Badge className="bg-white/20 text-white border-white/30">CAPS Aligned</Badge>
            <Badge className="bg-white/20 text-white border-white/30">{examType} Ready</Badge>
            <Badge className="bg-white/20 text-white border-white/30">🇿🇦 SA Context</Badge>
          </div>
        </div>
      </div>

      {/* Real-World Examples Section */}
      <Card className="border-l-4 border-orange-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-orange-600" />
            <span>🌍 Real South African Examples with Complete Calculations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Example 1 */}
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-lg border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">Example 1: {subject === 'physical-science' ? 'Eskom Power Plant Efficiency' : subject === 'mathematics' ? 'Cape Town Water Crisis Statistics' : 'Table Mountain Biodiversity Study'}</h4>
              
              {subject === 'physical-science' ? (
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded border-l-4 border-orange-500">
                    <h5 className="font-medium text-orange-900 mb-2">Koeberg Nuclear Power Station - Energy Efficiency</h5>
                    <p className="text-orange-800 mb-3">
                      Koeberg generates 1800 MW of electrical power from 2600 MW of thermal power. Calculate the efficiency and energy losses.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="font-bold mb-2 text-blue-800">Given Information:</div>
                        <div className="font-mono text-sm">
                          <div>Electrical output (P_out) = 1800 MW</div>
                          <div>Thermal input (P_in) = 2600 MW</div>
                          <div>Efficiency formula: η = P_out/P_in × 100%</div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="font-bold mb-2 text-green-800">Complete Solution:</div>
                        <div className="font-mono text-sm">
                          <div>η = (1800/2600) × 100%</div>
                          <div>η = 0.692 × 100%</div>
                          <div className="font-bold text-green-700">η = 69.2%</div>
                          <div className="mt-2">Energy lost = 2600 - 1800 = 800 MW</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
                      <div className="font-medium text-blue-800 mb-1">Real-World Impact:</div>
                      <div className="text-sm text-blue-700">
                        This 30.8% energy loss (800 MW) represents enough power for about 1.6 million South African homes. Understanding efficiency helps engineers optimize power generation and reduce environmental impact.
                      </div>
                    </div>
                  </div>
                </div>
              ) : subject === 'mathematics' ? (
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded border-l-4 border-orange-500">
                    <h5 className="font-medium text-orange-900 mb-2">Cape Town Dam Levels - Exponential Decay Model</h5>
                    <p className="text-orange-800 mb-3">
                      During the 2018 water crisis, Theewaterskloof Dam decreased from 100% to 13% capacity over 30 months. Model this as exponential decay.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="font-bold mb-2 text-blue-800">Mathematical Model:</div>
                        <div className="font-mono text-sm">
                          <div>V(t) = V₀ × e^(-kt)</div>
                          <div>Initial: V₀ = 100%</div>
                          <div>Final: V(30) = 13%</div>
                          <div>Time: t = 30 months</div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="font-bold mb-2 text-green-800">Find Decay Constant:</div>
                        <div className="font-mono text-sm">
                          <div>13 = 100 × e^(-k×30)</div>
                          <div>0.13 = e^(-30k)</div>
                          <div>ln(0.13) = -30k</div>
                          <div>k = -ln(0.13)/30</div>
                          <div className="font-bold text-green-700">k = 0.067 per month</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
                      <div className="font-medium text-blue-800 mb-1">Predictive Power:</div>
                      <div className="text-sm text-blue-700">
                        With k = 0.067, the model predicted Day Zero would occur at V(t) = 0. This mathematical modeling helped city officials make critical water restriction decisions that averted the crisis.
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded border-l-4 border-orange-500">
                    <h5 className="font-medium text-orange-900 mb-2">Table Mountain Fynbos Population Dynamics</h5>
                    <p className="text-orange-800 mb-3">
                      Research shows Leucadendron species recover after fires with a growth rate of 0.15/year. Calculate population recovery after a major fire.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="font-bold mb-2 text-blue-800">Population Model:</div>
                        <div className="font-mono text-sm">
                          <div>P(t) = P₀ × e^(rt)</div>
                          <div>Post-fire population: P₀ = 150 plants</div>
                          <div>Growth rate: r = 0.15/year</div>
                          <div>Calculate after 5 years</div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="font-bold mb-2 text-green-800">Population Projection:</div>
                        <div className="font-mono text-sm">
                          <div>P(5) = 150 × e^(0.15×5)</div>
                          <div>P(5) = 150 × e^0.75</div>
                          <div>P(5) = 150 × 2.117</div>
                          <div className="font-bold text-green-700">P(5) = 318 plants</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
                      <div className="font-medium text-blue-800 mb-1">Conservation Application:</div>
                      <div className="text-sm text-blue-700">
                        This 112% increase over 5 years helps SANParks plan fire management cycles. Understanding these growth patterns is crucial for maintaining biodiversity in the Cape Floral Kingdom UNESCO site.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Example 2 */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">Example 2: {subject === 'physical-science' ? 'Mining Industry Physics' : subject === 'mathematics' ? 'Banking Mathematics' : 'Agricultural Science'}</h4>
              
              {subject === 'physical-science' ? (
                <div className="bg-white p-4 rounded border-l-4 border-green-500">
                  <h5 className="font-medium text-green-900 mb-2">Gold Mine Elevator System - Work and Energy</h5>
                  <p className="text-green-800 mb-3">
                    At Mponeng Gold Mine (3.9 km deep), calculate the work done lifting a 1000 kg ore skip to the surface.
                  </p>
                  
                  <div className="bg-gray-50 p-3 rounded font-mono text-sm">
                    <div><strong>Given:</strong> m = 1000 kg, h = 3900 m, g = 9.8 m/s²</div>
                    <div><strong>Work formula:</strong> W = mgh</div>
                    <div><strong>Calculation:</strong> W = 1000 × 9.8 × 3900</div>
                    <div className="font-bold text-green-700">W = 38.22 MJ (megajoules)</div>
                    <div className="mt-2"><strong>In kWh:</strong> 38.22 MJ = 10.6 kWh</div>
                  </div>
                  
                  <div className="mt-3 text-sm text-green-700">
                    <span className="font-medium">Economic Impact:</span> At R2.50/kWh, each lift costs R26.50 in electricity. With 24-hour operations, energy costs are a major factor in mining economics.
                  </div>
                </div>
              ) : subject === 'mathematics' ? (
                <div className="bg-white p-4 rounded border-l-4 border-green-500">
                  <h5 className="font-medium text-green-900 mb-2">Home Loan Calculations - FNB Bond Example</h5>
                  <p className="text-green-800 mb-3">
                    Calculate monthly payments for a R2,500,000 home loan at 10.75% over 25 years.
                  </p>
                  
                  <div className="bg-gray-50 p-3 rounded font-mono text-sm">
                    <div><strong>Given:</strong> P = R2,500,000, r = 10.75%/12 = 0.008958, n = 300 months</div>
                    <div><strong>Formula:</strong> M = P[r(1+r)ⁿ]/[(1+r)ⁿ-1]</div>
                    <div><strong>Calculate:</strong> M = 2,500,000 × [0.008958(1.008958)³⁰⁰]/[(1.008958)³⁰⁰-1]</div>
                    <div><strong>Step 1:</strong> (1.008958)³⁰⁰ = 11.789</div>
                    <div><strong>Step 2:</strong> Numerator = 0.008958 × 11.789 = 0.10557</div>
                    <div><strong>Step 3:</strong> Denominator = 11.789 - 1 = 10.789</div>
                    <div className="font-bold text-green-700">Monthly Payment = R24,443</div>
                  </div>
                  
                  <div className="mt-3 text-sm text-green-700">
                    <span className="font-medium">Financial Impact:</span> Total repaid = R7.33 million. Interest = R4.83 million. Understanding this helps South Africans make informed property decisions.
                  </div>
                </div>
              ) : (
                <div className="bg-white p-4 rounded border-l-4 border-green-500">
                  <h5 className="font-medium text-green-900 mb-2">Maize Yield Optimization - Kwa-Zulu Natal</h5>
                  <p className="text-green-800 mb-3">
                    Calculate optimal fertilizer application using quadratic yield response model.
                  </p>
                  
                  <div className="bg-gray-50 p-3 rounded font-mono text-sm">
                    <div><strong>Yield model:</strong> Y = -0.02x² + 1.5x + 2.5 (tons/hectare)</div>
                    <div><strong>Where:</strong> x = fertilizer (kg/ha), Y = yield (tons/ha)</div>
                    <div><strong>Find maximum:</strong> dY/dx = -0.04x + 1.5 = 0</div>
                    <div><strong>Optimal fertilizer:</strong> x = 1.5/0.04 = 37.5 kg/ha</div>
                    <div><strong>Maximum yield:</strong> Y = -0.02(37.5)² + 1.5(37.5) + 2.5</div>
                    <div className="font-bold text-green-700">Maximum yield = 30.6 tons/hectare</div>
                  </div>
                  
                  <div className="mt-3 text-sm text-green-700">
                    <span className="font-medium">Agricultural Impact:</span> Optimal fertilization saves R2,400/ha while maximizing yield. This mathematical model helps South African farmers increase profitability.
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Mastery Check System */}
      <Card className="border-l-4 border-purple-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-purple-600" />
            <span>🎯 Interactive Mastery Check & Progress Tracking</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Comprehensive Self-Assessment Grid */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">📊 Detailed Skills Assessment Matrix</h4>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Knowledge Assessment */}
                <div className="bg-white p-4 rounded border">
                  <h5 className="font-medium text-purple-800 mb-3 flex items-center">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Knowledge Mastery
                  </h5>
                  <div className="space-y-3">
                    {capsContent.objectives.map((objective: string, index: number) => (
                      <div key={index} className="border-b pb-2">
                        <div className="text-sm font-medium text-gray-700 mb-2">
                          {objective.substring(0, 50)}...
                        </div>
                        <div className="grid grid-cols-5 gap-1">
                          {[1,2,3,4,5].map((rating) => (
                            <button 
                              key={rating}
                              className="w-full h-8 text-xs border rounded hover:bg-purple-100 transition-colors"
                            >
                              {rating}
                            </button>
                          ))}
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>Not confident</span>
                          <span>Very confident</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Application Skills */}
                <div className="bg-white p-4 rounded border">
                  <h5 className="font-medium text-green-800 mb-3 flex items-center">
                    <Calculator className="h-4 w-4 mr-2" />
                    Application Skills
                  </h5>
                  <div className="space-y-3">
                    {[
                      'Formula application and substitution',
                      'Unit conversions and consistency',
                      'Multi-step problem solving',
                      'Real-world problem identification',
                      'Answer verification and reasonableness'
                    ].map((skill, index) => (
                      <div key={index} className="border-b pb-2">
                        <div className="text-sm font-medium text-gray-700 mb-2">{skill}</div>
                        <div className="grid grid-cols-5 gap-1">
                          {[1,2,3,4,5].map((rating) => (
                            <button 
                              key={rating}
                              className="w-full h-8 text-xs border rounded hover:bg-green-100 transition-colors"
                            >
                              {rating}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exam Readiness */}
                <div className="bg-white p-4 rounded border">
                  <h5 className="font-medium text-blue-800 mb-3 flex items-center">
                    <Award className="h-4 w-4 mr-2" />
                    Exam Readiness
                  </h5>
                  <div className="space-y-3">
                    {[
                      'Time management in exams',
                      'Question interpretation skills',
                      'Working memory and recall',
                      'Stress management during tests',
                      'Review and checking techniques'
                    ].map((skill, index) => (
                      <div key={index} className="border-b pb-2">
                        <div className="text-sm font-medium text-gray-700 mb-2">{skill}</div>
                        <div className="grid grid-cols-5 gap-1">
                          {[1,2,3,4,5].map((rating) => (
                            <button 
                              key={rating}
                              className="w-full h-8 text-xs border rounded hover:bg-blue-100 transition-colors"
                            >
                              {rating}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Progress Tracking Dashboard */}
              <div className="mt-6 bg-white p-4 rounded border">
                <h5 className="font-medium text-gray-800 mb-3">📈 Your Progress Dashboard</h5>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-purple-50 rounded">
                    <div className="text-2xl font-bold text-purple-600">0%</div>
                    <div className="text-sm text-purple-700">Overall Mastery</div>
                    <div className="w-full bg-purple-200 rounded-full h-2 mt-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '0%'}}></div>
                    </div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded">
                    <div className="text-2xl font-bold text-green-600">0%</div>
                    <div className="text-sm text-green-700">Application Skills</div>
                    <div className="w-full bg-green-200 rounded-full h-2 mt-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '0%'}}></div>
                    </div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded">
                    <div className="text-2xl font-bold text-blue-600">0%</div>
                    <div className="text-sm text-blue-700">Exam Ready</div>
                    <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '0%'}}></div>
                    </div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded">
                    <div className="text-2xl font-bold text-orange-600">0</div>
                    <div className="text-sm text-orange-700">Study Hours</div>
                    <div className="text-xs text-orange-600 mt-1">Recommended: 6h</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Personalized Learning Plan */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-4">🎯 Your Personalized Study Plan</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded border">
                  <div className="font-medium text-red-700 mb-2">🚨 Priority Actions (Scores 1-2)</div>
                  <div className="text-sm text-red-600 space-y-2">
                    <div>📚 <strong>Immediate:</strong> Review basic concepts</div>
                    <div>👥 <strong>Support:</strong> Seek teacher/tutor help</div>
                    <div>🔄 <strong>Practice:</strong> Start with simple examples</div>
                    <div>📖 <strong>Resources:</strong> Use Siyavula textbook</div>
                    <div>⏰ <strong>Time:</strong> 2-3 hours daily</div>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded border">
                  <div className="font-medium text-yellow-700 mb-2">📈 Development Focus (Score 3)</div>
                  <div className="text-sm text-yellow-600 space-y-2">
                    <div>🎯 <strong>Target:</strong> Application problems</div>
                    <div>👫 <strong>Collaborate:</strong> Form study groups</div>
                    <div>📺 <strong>Reinforce:</strong> Kevin's Maths videos</div>
                    <div>🧮 <strong>Practice:</strong> Past paper questions</div>
                    <div>⏰ <strong>Time:</strong> 1-2 hours daily</div>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded border">
                  <div className="font-medium text-green-700 mb-2">🚀 Excellence Path (Scores 4-5)</div>
                  <div className="text-sm text-green-600 space-y-2">
                    <div>🏆 <strong>Challenge:</strong> Advanced problems</div>
                    <div>🎓 <strong>Teach:</strong> Help other students</div>
                    <div>🔬 <strong>Explore:</strong> Extension topics</div>
                    <div>📊 <strong>Test:</strong> Mock examinations</div>
                    <div>⏰ <strong>Time:</strong> 45-60 min daily</div>
                  </div>
                </div>
              </div>

              {/* Study Schedule Template */}
              <div className="mt-6 bg-white p-4 rounded border">
                <h5 className="font-medium text-indigo-800 mb-3">📅 Recommended Study Schedule</h5>
                <div className="grid grid-cols-1 md:grid-cols-7 gap-2 text-sm">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                    <div key={day} className="border rounded p-2">
                      <div className="font-medium text-center text-indigo-700">{day}</div>
                      <div className="text-xs text-center mt-1 space-y-1">
                        {index < 5 ? (
                          <>
                            <div>Theory (30min)</div>
                            <div>Practice (30min)</div>
                          </>
                        ) : index === 5 ? (
                          <>
                            <div>Review (45min)</div>
                            <div>Mock test (60min)</div>
                          </>
                        ) : (
                          <>
                            <div>Rest/Light review</div>
                            <div>Plan next week</div>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Knowledge Checks */}
            <div className="bg-white p-6 rounded-lg border">
              <h4 className="font-bold text-gray-800 mb-4">⚡ Quick Knowledge Checks</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 rounded border border-yellow-200">
                    <div className="font-medium text-yellow-800 mb-2">🧠 Memory Check (30 seconds)</div>
                    <div className="text-sm text-yellow-700 mb-3">
                      Without looking, write down the three most important formulas for {topic}:
                    </div>
                    <textarea 
                      className="w-full h-20 p-2 border rounded text-sm" 
                      placeholder="1. ... 2. ... 3. ..."
                    ></textarea>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded border border-blue-200">
                    <div className="font-medium text-blue-800 mb-2">🎯 Application Challenge</div>
                    <div className="text-sm text-blue-700 mb-3">
                      Create a South African example problem using {topic}:
                    </div>
                    <textarea 
                      className="w-full h-20 p-2 border rounded text-sm" 
                      placeholder="Describe your problem and solution..."
                    ></textarea>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded border border-green-200">
                    <div className="font-medium text-green-800 mb-2">📐 Calculation Speed Test</div>
                    <div className="text-sm text-green-700 mb-3">
                      {subject === 'physical-science' ? 
                        'Calculate: F = ma where m = 25 kg, a = 4.5 m/s²' :
                        subject === 'mathematics' ?
                        'Solve: 3x² - 12x + 9 = 0' :
                        'If population grows 8% annually, what is doubling time?'
                      }
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="text" className="flex-1 p-2 border rounded text-sm" placeholder="Your answer..." />
                      <Badge className="bg-green-600 text-white">
                        <Clock className="h-3 w-3 mr-1" />
                        Start
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-purple-50 rounded border border-purple-200">
                    <div className="font-medium text-purple-800 mb-2">🎓 Teaching Test</div>
                    <div className="text-sm text-purple-700 mb-3">
                      Explain {topic} to a Grade 8 student in simple terms:
                    </div>
                    <textarea 
                      className="w-full h-20 p-2 border rounded text-sm" 
                      placeholder="Use simple language and examples..."
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Learning Outcomes */}
      <Card className="border-l-4 border-purple-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-purple-600" />
            <span>CAPS Learning Outcomes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {capsContent.objectives.map((objective: string, index: number) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
                <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-purple-900 font-medium">{objective}</p>
                  <div className="mt-2 grid grid-cols-3 gap-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <span className="text-purple-600">Understanding:</span>
                      <div className="w-20 h-2 bg-purple-200 rounded-full">
                        <div className="w-0 h-full bg-purple-600 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-purple-600">Application:</span>
                      <div className="w-20 h-2 bg-purple-200 rounded-full">
                        <div className="w-0 h-full bg-purple-600 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-purple-600">Mastery:</span>
                      <div className="w-20 h-2 bg-purple-200 rounded-full">
                        <div className="w-0 h-full bg-purple-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Essential Formulas */}
      <Card className="border-l-4 border-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            <span>Essential Formulas & Equations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {capsContent.formulas?.map((formula: string, index: number) => (
              <div key={index} className="border-2 border-blue-200 rounded-lg p-4 bg-gradient-to-r from-blue-50 to-white">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="bg-blue-600 text-white">Formula {index + 1}</Badge>
                  <Badge variant="outline" className="text-blue-600">Essential</Badge>
                </div>
                <div className="font-mono text-lg font-bold text-blue-900 mb-3 p-3 bg-white rounded border">
                  {formula}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="p-2 bg-blue-50 rounded">
                    <span className="font-medium text-blue-800">When to use:</span>
                    <div className="text-blue-700">
                      {subject === 'physical-science' ? 'Physical quantity calculations' :
                       subject === 'mathematics' ? 'Mathematical problem solving' :
                       'Biological quantity calculations'}
                    </div>
                  </div>
                  <div className="p-2 bg-green-50 rounded">
                    <span className="font-medium text-green-800">Key variables:</span>
                    <div className="text-green-700">All symbols with SI units</div>
                  </div>
                  <div className="p-2 bg-red-50 rounded">
                    <span className="font-medium text-red-800">Common mistakes:</span>
                    <div className="text-red-700">Unit conversion errors</div>
                  </div>
                </div>
              </div>
            )) || []}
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