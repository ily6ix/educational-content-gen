import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Star, Clock, Target, Zap, BookOpen } from 'lucide-react';

interface QualityMetrics {
  templateName: string;
  parameters: string[];
  outputLength: number;
  clarityScore: number;
  factualAccuracy: number;
  customizationScore: number;
  averageGenerationTime: number;
  userRating: number;
}

const qualityData: QualityMetrics[] = [
  {
    templateName: 'Lesson Plan',
    parameters: ['Topic', 'Grade Level', 'Duration', 'Learning Objectives'],
    outputLength: 1200,
    clarityScore: 92,
    factualAccuracy: 88,
    customizationScore: 95,
    averageGenerationTime: 2.3,
    userRating: 4.7
  },
  {
    templateName: 'Multiple Choice Quiz',
    parameters: ['Topic', 'Grade Level', 'Question Count', 'Difficulty'],
    outputLength: 800,
    clarityScore: 89,
    factualAccuracy: 94,
    customizationScore: 87,
    averageGenerationTime: 1.8,
    userRating: 4.5
  },
  {
    templateName: 'Study Guide',
    parameters: ['Topic', 'Grade Level', 'Format', 'Key Points'],
    outputLength: 1000,
    clarityScore: 90,
    factualAccuracy: 91,
    customizationScore: 89,
    averageGenerationTime: 2.1,
    userRating: 4.6
  },
  {
    templateName: 'Discussion Questions',
    parameters: ['Topic', 'Grade Level', 'Discussion Type', 'Question Count'],
    outputLength: 600,
    clarityScore: 94,
    factualAccuracy: 86,
    customizationScore: 91,
    averageGenerationTime: 1.5,
    userRating: 4.4
  },
  {
    templateName: 'Concept Summary',
    parameters: ['Topic', 'Grade Level', 'Complexity', 'Examples'],
    outputLength: 900,
    clarityScore: 95,
    factualAccuracy: 90,
    customizationScore: 88,
    averageGenerationTime: 1.9,
    userRating: 4.8
  }
];

export function QualityMatrix() {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreVariant = (score: number): "default" | "secondary" | "destructive" | "outline" => {
    if (score >= 90) return 'default';
    if (score >= 80) return 'secondary';
    return 'destructive';
  };

  return (
    <div className="w-full space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Quality Comparison Matrix</h2>
        <p className="text-muted-foreground">
          Performance metrics and quality analysis across all content templates
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center space-x-2 p-4">
            <BookOpen className="h-8 w-8 text-blue-500" />
            <div>
              <p className="text-2xl font-bold">{qualityData.length}</p>
              <p className="text-xs text-muted-foreground">Templates</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center space-x-2 p-4">
            <Target className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-2xl font-bold">
                {Math.round(qualityData.reduce((acc, item) => acc + item.clarityScore, 0) / qualityData.length)}%
              </p>
              <p className="text-xs text-muted-foreground">Avg Clarity</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center space-x-2 p-4">
            <Clock className="h-8 w-8 text-purple-500" />
            <div>
              <p className="text-2xl font-bold">
                {(qualityData.reduce((acc, item) => acc + item.averageGenerationTime, 0) / qualityData.length).toFixed(1)}s
              </p>
              <p className="text-xs text-muted-foreground">Avg Time</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center space-x-2 p-4">
            <Star className="h-8 w-8 text-yellow-500" />
            <div>
              <p className="text-2xl font-bold">
                {(qualityData.reduce((acc, item) => acc + item.userRating, 0) / qualityData.length).toFixed(1)}
              </p>
              <p className="text-xs text-muted-foreground">Avg Rating</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Comparison Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Quality Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Template</th>
                  <th className="text-left p-3">Parameters</th>
                  <th className="text-center p-3">Output Length</th>
                  <th className="text-center p-3">Clarity Score</th>
                  <th className="text-center p-3">Accuracy</th>
                  <th className="text-center p-3">Customization</th>
                  <th className="text-center p-3">Gen Time</th>
                  <th className="text-center p-3">User Rating</th>
                </tr>
              </thead>
              <tbody>
                {qualityData.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-muted/50">
                    <td className="p-3">
                      <div className="font-medium">{item.templateName}</div>
                    </td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-1">
                        {item.parameters.slice(0, 2).map((param, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {param}
                          </Badge>
                        ))}
                        {item.parameters.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{item.parameters.length - 2}
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <Badge variant="outline">
                        {item.outputLength} chars
                      </Badge>
                    </td>
                    <td className="p-3 text-center">
                      <div className="space-y-1">
                        <Badge variant={getScoreVariant(item.clarityScore)}>
                          {item.clarityScore}%
                        </Badge>
                        <Progress value={item.clarityScore} className="h-1" />
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <div className="space-y-1">
                        <Badge variant={getScoreVariant(item.factualAccuracy)}>
                          {item.factualAccuracy}%
                        </Badge>
                        <Progress value={item.factualAccuracy} className="h-1" />
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <div className="space-y-1">
                        <Badge variant={getScoreVariant(item.customizationScore)}>
                          {item.customizationScore}%
                        </Badge>
                        <Progress value={item.customizationScore} className="h-1" />
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <Badge variant="outline">
                        {item.averageGenerationTime}s
                      </Badge>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{item.userRating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {qualityData
                .sort((a, b) => (b.clarityScore + b.factualAccuracy + b.customizationScore) - (a.clarityScore + a.factualAccuracy + a.customizationScore))
                .slice(0, 3)
                .map((item, index) => {
                  const totalScore = item.clarityScore + item.factualAccuracy + item.customizationScore;
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <div className="font-medium">{item.templateName}</div>
                        <div className="text-sm text-muted-foreground">
                          Overall Score: {Math.round(totalScore / 3)}%
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{item.userRating}</span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Optimization Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <div className="font-medium text-blue-900">Clarity Enhancement</div>
                <div className="text-sm text-blue-700">
                  Focus on improving discussion questions clarity (94% → 96%)
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                <div className="font-medium text-green-900">Speed Optimization</div>
                <div className="text-sm text-green-700">
                  Quiz generation is fastest at 1.8s average
                </div>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                <div className="font-medium text-yellow-900">Accuracy Focus</div>
                <div className="text-sm text-yellow-700">
                  Boost discussion questions accuracy (86% → 90%)
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}