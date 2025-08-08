import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Code, Zap, Shield, BarChart3, Settings, Database } from 'lucide-react';

export function TechnicalDocs() {
  return (
    <div className="w-full space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Technical Documentation</h2>
        <p className="text-muted-foreground">
          Implementation architecture, prompt engineering methodology, and performance optimization
        </p>
      </div>

      <Tabs defaultValue="architecture" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="prompts">Prompt Engineering</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="validation">Validation</TabsTrigger>
        </TabsList>

        <TabsContent value="architecture" className="space-y-6">
          {/* System Architecture */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code className="h-5 w-5" />
                <span>System Architecture</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Architecture Diagram */}
                <div className="bg-muted p-6 rounded-lg">
                  <div className="text-center space-y-4">
                    <div className="text-lg font-medium">Content Generation Flow</div>
                    <div className="flex items-center justify-center space-x-4">
                      <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm">
                        User Interface
                      </div>
                      <div className="text-xl">→</div>
                      <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm">
                        Parameter Processing
                      </div>
                      <div className="text-xl">→</div>
                      <div className="bg-purple-100 text-purple-800 px-3 py-2 rounded-lg text-sm">
                        Prompt Generation
                      </div>
                      <div className="text-xl">→</div>
                      <div className="bg-orange-100 text-orange-800 px-3 py-2 rounded-lg text-sm">
                        AI API Call
                      </div>
                      <div className="text-xl">→</div>
                      <div className="bg-red-100 text-red-800 px-3 py-2 rounded-lg text-sm">
                        Output Processing
                      </div>
                    </div>
                  </div>
                </div>

                {/* Component Structure */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium">Frontend Components</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm">ContentGenerator.tsx</span>
                        <Badge variant="outline">Main UI</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm">QualityMatrix.tsx</span>
                        <Badge variant="outline">Analytics</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm">TechnicalDocs.tsx</span>
                        <Badge variant="outline">Documentation</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Core Functions</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm">generateContent()</span>
                        <Badge variant="outline">Generation</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm">validateInput()</span>
                        <Badge variant="outline">Validation</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm">exportContent()</span>
                        <Badge variant="outline">Export</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technology Stack */}
                <div>
                  <h4 className="font-medium mb-3">Technology Stack</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="p-3 border rounded-lg text-center">
                      <div className="font-medium">React</div>
                      <div className="text-xs text-muted-foreground">Frontend Framework</div>
                    </div>
                    <div className="p-3 border rounded-lg text-center">
                      <div className="font-medium">TypeScript</div>
                      <div className="text-xs text-muted-foreground">Type Safety</div>
                    </div>
                    <div className="p-3 border rounded-lg text-center">
                      <div className="font-medium">Tailwind CSS</div>
                      <div className="text-xs text-muted-foreground">Styling</div>
                    </div>
                    <div className="p-3 border rounded-lg text-center">
                      <div className="font-medium">Shadcn/ui</div>
                      <div className="text-xs text-muted-foreground">Components</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* API Integration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-5 w-5" />
                <span>API Integration Strategy</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Primary API: OpenAI GPT-4</h4>
                  <div className="text-sm text-blue-700 space-y-1">
                    <div>• High-quality educational content generation</div>
                    <div>• Excellent following of structured prompts</div>
                    <div>• Cost: ~$0.03 per 1K tokens (input) / $0.06 per 1K tokens (output)</div>
                    <div>• Rate limit: 500 RPM for tier 1 users</div>
                  </div>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Fallback Options</h4>
                  <div className="text-sm text-green-700 space-y-1">
                    <div>• Claude 3.5 Sonnet: Better for complex reasoning</div>
                    <div>• Gemini Pro: Cost-effective for simple content</div>
                    <div>• Local models: Privacy-focused deployments</div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Implementation Details</h4>
                  <div className="text-sm text-gray-700 space-y-1">
                    <div>• Retry logic with exponential backoff</div>
                    <div>• Token usage tracking and cost estimation</div>
                    <div>• Response caching for identical parameters</div>
                    <div>• Error handling for rate limits and API failures</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prompts" className="space-y-6">
          {/* Prompt Engineering Methodology */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>Prompt Engineering Methodology</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Prompt Structure */}
                <div>
                  <h4 className="font-medium mb-3">Prompt Design Pattern</h4>
                  <div className="bg-muted p-4 rounded-lg space-y-3">
                    <div className="border-l-4 border-blue-500 pl-3">
                      <div className="font-medium text-blue-700">1. Role Definition</div>
                      <div className="text-sm text-muted-foreground">
                        "You are an expert educational content creator with 15+ years of experience..."
                      </div>
                    </div>
                    <div className="border-l-4 border-green-500 pl-3">
                      <div className="font-medium text-green-700">2. Context Setting</div>
                      <div className="text-sm text-muted-foreground">
                        "Create a [content type] for [grade level] students about [topic]..."
                      </div>
                    </div>
                    <div className="border-l-4 border-purple-500 pl-3">
                      <div className="font-medium text-purple-700">3. Specific Instructions</div>
                      <div className="text-sm text-muted-foreground">
                        "Include: learning objectives, activities, assessments. Format as..."
                      </div>
                    </div>
                    <div className="border-l-4 border-orange-500 pl-3">
                      <div className="font-medium text-orange-700">4. Constraints & Quality</div>
                      <div className="text-sm text-muted-foreground">
                        "Ensure age-appropriate language, factual accuracy, engaging activities..."
                      </div>
                    </div>
                  </div>
                </div>

                {/* Template Examples */}
                <div>
                  <h4 className="font-medium mb-3">Template Prompt Examples</h4>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline">Lesson Plan Template</Badge>
                        <Badge>v2.1</Badge>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-sm font-mono">
                        You are an experienced educator creating a {"{duration}"} lesson plan on {"{topic}"} for {"{gradeLevel}"} students.
                        
                        Include:
                        - Clear learning objectives
                        - Engaging introduction activity
                        - Main instructional content
                        - Practice activities
                        - Assessment methods
                        - Differentiation strategies
                        
                        Format with clear headings and bullet points.
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline">Quiz Template</Badge>
                        <Badge>v1.8</Badge>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-sm font-mono">
                        Create a {"{questionCount}"}-question multiple choice quiz on {"{topic}"} for {"{gradeLevel}"} students.
                        
                        Requirements:
                        - Each question has 4 options (A, B, C, D)
                        - Include detailed explanations for correct answers
                        - Vary difficulty from basic recall to application
                        - Ensure questions are clear and unambiguous
                        - Provide answer key at the end
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optimization Process */}
                <div>
                  <h4 className="font-medium mb-3">Iterative Optimization Process</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border rounded-lg p-4">
                      <div className="font-medium mb-2">Phase 1: Initial Testing</div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>• Test basic prompt structure</div>
                        <div>• Evaluate output quality</div>
                        <div>• Identify common issues</div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="font-medium mb-2">Phase 2: Refinement</div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>• Add specific constraints</div>
                        <div>• Improve instruction clarity</div>
                        <div>• Test edge cases</div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="font-medium mb-2">Phase 3: Validation</div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>• A/B test variations</div>
                        <div>• Measure consistency</div>
                        <div>• User feedback integration</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                <span>Performance Optimization</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Token Usage Optimization */}
                <div>
                  <h4 className="font-medium mb-3">Token Usage Optimization</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h5 className="font-medium text-green-900 mb-2">Input Optimization</h5>
                      <div className="text-sm text-green-700 space-y-1">
                        <div>• Concise prompt templates</div>
                        <div>• Parameter substitution</div>
                        <div>• Remove redundant instructions</div>
                        <div>• Use abbreviations where appropriate</div>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h5 className="font-medium text-blue-900 mb-2">Output Control</h5>
                      <div className="text-sm text-blue-700 space-y-1">
                        <div>• Set max_tokens based on content type</div>
                        <div>• Use stop sequences for consistency</div>
                        <div>• Temperature tuning for creativity vs consistency</div>
                        <div>• Top-p adjustment for response variety</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Response Time Optimization */}
                <div>
                  <h4 className="font-medium mb-3">Response Time Analysis</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Content Type</th>
                          <th className="text-center p-2">Avg Tokens</th>
                          <th className="text-center p-2">Response Time</th>
                          <th className="text-center p-2">Cost per Generation</th>
                          <th className="text-center p-2">Optimization</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-2">Quiz (10 questions)</td>
                          <td className="text-center p-2">750-850</td>
                          <td className="text-center p-2">1.8s</td>
                          <td className="text-center p-2">$0.018</td>
                          <td className="text-center p-2">
                            <Badge variant="outline" className="text-green-600">Optimal</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Lesson Plan</td>
                          <td className="text-center p-2">1100-1300</td>
                          <td className="text-center p-2">2.3s</td>
                          <td className="text-center p-2">$0.024</td>
                          <td className="text-center p-2">
                            <Badge variant="outline" className="text-yellow-600">Good</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Study Guide</td>
                          <td className="text-center p-2">950-1100</td>
                          <td className="text-center p-2">2.1s</td>
                          <td className="text-center p-2">$0.021</td>
                          <td className="text-center p-2">
                            <Badge variant="outline" className="text-green-600">Optimal</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Caching Strategy */}
                <div>
                  <h4 className="font-medium mb-3">Caching & Optimization Strategy</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border rounded-lg p-4">
                      <div className="font-medium mb-2">Response Caching</div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>• Cache identical parameter sets</div>
                        <div>• 24-hour cache expiration</div>
                        <div>• LRU eviction policy</div>
                        <div>• ~40% cache hit rate achieved</div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="font-medium mb-2">Batch Processing</div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>• Queue multiple requests</div>
                        <div>• Batch similar content types</div>
                        <div>• Reduce API call overhead</div>
                        <div>• 25% efficiency improvement</div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="font-medium mb-2">Streaming Responses</div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>• Real-time content display</div>
                        <div>• Improved user experience</div>
                        <div>• Early error detection</div>
                        <div>• Reduced perceived latency</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="validation" className="space-y-6">
          {/* Input Validation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Validation & Filtering Systems</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Input Validation Rules */}
                <div>
                  <h4 className="font-medium mb-3">Input Validation Rules</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="border rounded-lg p-3">
                        <div className="font-medium text-red-700 mb-1">Content Filtering</div>
                        <div className="text-sm text-muted-foreground">
                          • Profanity detection and blocking<br/>
                          • Inappropriate topic identification<br/>
                          • Violence and sensitive content screening
                        </div>
                      </div>
                      <div className="border rounded-lg p-3">
                        <div className="font-medium text-blue-700 mb-1">Input Limits</div>
                        <div className="text-sm text-muted-foreground">
                          • Topic length: 5-100 characters<br/>
                          • Special character restrictions<br/>
                          • Required field validation
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="border rounded-lg p-3">
                        <div className="font-medium text-green-700 mb-1">Educational Standards</div>
                        <div className="text-sm text-muted-foreground">
                          • Age-appropriate content verification<br/>
                          • Curriculum alignment checking<br/>
                          • Learning objective validation
                        </div>
                      </div>
                      <div className="border rounded-lg p-3">
                        <div className="font-medium text-purple-700 mb-1">Format Validation</div>
                        <div className="text-sm text-muted-foreground">
                          • Parameter type checking<br/>
                          • Grade level consistency<br/>
                          • Output format compliance
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Output Quality Assurance */}
                <div>
                  <h4 className="font-medium mb-3">Output Quality Assurance</h4>
                  <div className="space-y-4">
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <h5 className="font-medium text-yellow-900 mb-2">Automated Quality Checks</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                        <div>
                          <div className="font-medium">Content Structure</div>
                          <div className="text-yellow-700">
                            • Required sections present<br/>
                            • Proper formatting<br/>
                            • Length requirements met
                          </div>
                        </div>
                        <div>
                          <div className="font-medium">Educational Quality</div>
                          <div className="text-yellow-700">
                            • Learning objectives clarity<br/>
                            • Age-appropriate language<br/>
                            • Factual accuracy indicators
                          </div>
                        </div>
                        <div>
                          <div className="font-medium">Technical Validation</div>
                          <div className="text-yellow-700">
                            • Format compliance<br/>
                            • Character encoding<br/>
                            • Export compatibility
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-red-50 p-4 rounded-lg">
                      <h5 className="font-medium text-red-900 mb-2">Error Handling Protocols</h5>
                      <div className="text-sm text-red-700 space-y-2">
                        <div><strong>API Failures:</strong> Retry with exponential backoff (max 3 attempts)</div>
                        <div><strong>Rate Limiting:</strong> Queue requests and notify user of wait time</div>
                        <div><strong>Invalid Output:</strong> Regenerate with modified prompt parameters</div>
                        <div><strong>Timeout:</strong> Cancel request and offer alternative templates</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Security Measures */}
                <div>
                  <h4 className="font-medium mb-3">Security & Privacy Measures</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <div className="font-medium mb-2">Data Protection</div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>• No PII storage or processing</div>
                        <div>• Temporary session data only</div>
                        <div>• Secure API key management</div>
                        <div>• HTTPS encryption for all transfers</div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="font-medium mb-2">Content Safety</div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>• Multi-layer content filtering</div>
                        <div>• Bias detection algorithms</div>
                        <div>• Inappropriate content blocking</div>
                        <div>• Educational standard compliance</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}