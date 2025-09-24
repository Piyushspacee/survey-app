"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Download, Share2, BarChart3, PieChartIcon, TrendingUp } from "lucide-react"
import { BarChartIcon } from "lucide-react" // Added import for BarChartIcon

interface Question {
  id: number
  question: string
  type: "single" | "multiple" | "rating"
  options: string[]
}

interface ResultsSlideProps {
  answers: Record<number, string | string[]>
  questions: Question[]
}

export function ResultsSlide({ answers, questions }: ResultsSlideProps) {
  // Calculate statistics
  const totalQuestions = questions.length
  const answeredQuestions = Object.keys(answers).length
  const completionRate = Math.round((answeredQuestions / totalQuestions) * 100)

  // Generate sample data for visualization (in a real app, this would come from a database)
  const generateSampleData = (question: Question) => {
    const userAnswer = answers[question.id]

    if (question.type === "rating" && question.options.length > 6) {
      // NPS-style rating
      return question.options.map((option, index) => ({
        name: option,
        value: Math.floor(Math.random() * 50) + (userAnswer === option ? 25 : 10),
        isUserAnswer: userAnswer === option,
      }))
    } else if (question.type === "single") {
      // Single choice
      return question.options.map((option) => ({
        name: option.length > 15 ? option.substring(0, 15) + "..." : option,
        value: Math.floor(Math.random() * 40) + (userAnswer === option ? 20 : 5),
        isUserAnswer: userAnswer === option,
      }))
    } else if (question.type === "multiple") {
      // Multiple choice
      const userAnswers = Array.isArray(userAnswer) ? userAnswer : []
      return question.options.map((option) => ({
        name: option.length > 15 ? option.substring(0, 15) + "..." : option,
        value: Math.floor(Math.random() * 30) + (userAnswers.includes(option) ? 15 : 5),
        isUserAnswer: userAnswers.includes(option),
      }))
    }

    return []
  }

  const chartColors = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
    "hsl(var(--chart-5))",
  ]

  return (
    <div className="w-full max-w-6xl space-y-8">
      {/* Header */}
      <Card className="p-8 gradient-card border-0 shadow-xl text-center">
        <div className="space-y-4">
          <div className="w-20 h-20 mx-auto gradient-primary rounded-2xl flex items-center justify-center">
            <BarChart3 className="w-10 h-10 text-primary-foreground" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Survey Results</h1>
            <p className="text-lg text-muted-foreground">
              Thank you for your feedback! Here's how your responses compare with others.
            </p>
          </div>

          <div className="flex justify-center gap-6 pt-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{completionRate}%</div>
              <div className="text-sm text-muted-foreground">Completion Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{answeredQuestions}</div>
              <div className="text-sm text-muted-foreground">Questions Answered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-chart-2">Live</div>
              <div className="text-sm text-muted-foreground">Real-time Data</div>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-4">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Download Report
            </Button>
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Share2 className="w-4 h-4" />
              Share Results
            </Button>
          </div>
        </div>
      </Card>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 gradient-card border-0 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Satisfaction Score</h3>
          </div>
          <div className="text-2xl font-bold text-primary mb-1">8.4/10</div>
          <p className="text-sm text-muted-foreground">Above average satisfaction rating</p>
        </Card>

        <Card className="p-6 gradient-card border-0 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <BarChartIcon className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground">Top Feature</h3>
          </div>
          <div className="text-2xl font-bold text-accent mb-1">Dashboard</div>
          <p className="text-sm text-muted-foreground">Most frequently used feature</p>
        </Card>

        <Card className="p-6 gradient-card border-0 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
              <PieChartIcon className="w-5 h-5 text-chart-2" />
            </div>
            <h3 className="font-semibold text-foreground">NPS Score</h3>
          </div>
          <div className="text-2xl font-bold text-chart-2 mb-1">+42</div>
          <p className="text-sm text-muted-foreground">Strong recommendation likelihood</p>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {questions.slice(0, 4).map((question, index) => {
          const data = generateSampleData(question)
          const isPieChart = question.type === "single" && question.options.length <= 6

          return (
            <Card key={question.id} className="p-6 gradient-card border-0 shadow-lg">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground text-balance">{question.question}</h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {question.type === "single"
                        ? "Single Choice"
                        : question.type === "multiple"
                          ? "Multiple Choice"
                          : "Rating"}
                    </Badge>
                    {answers[question.id] && (
                      <Badge variant="outline" className="text-xs text-primary border-primary">
                        Your Answer
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="h-64">
                  {isPieChart ? (
                    <ChartContainer
                      config={{
                        value: {
                          label: "Responses",
                          color: "hsl(var(--chart-1))",
                        },
                      }}
                      className="h-full w-full"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {data.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={
                                  entry.isUserAnswer ? "hsl(var(--primary))" : chartColors[index % chartColors.length]
                                }
                              />
                            ))}
                          </Pie>
                          <ChartTooltip content={<ChartTooltipContent />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  ) : (
                    <ChartContainer
                      config={{
                        value: {
                          label: "Responses",
                          color: "hsl(var(--chart-1))",
                        },
                      }}
                      className="h-full w-full"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis
                            dataKey="name"
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                          />
                          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="hsl(var(--chart-1))">
                            {data.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={entry.isUserAnswer ? "hsl(var(--primary))" : "hsl(var(--chart-1))"}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Summary */}
      <Card className="p-8 gradient-card border-0 shadow-xl text-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Thank You!</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Your feedback is invaluable in helping us improve our product. We'll use these insights to enhance your
            experience and build features that matter most to you.
          </p>
          <Button
            onClick={() => window.location.reload()}
            className="gradient-primary text-primary-foreground border-0"
          >
            Take Survey Again
          </Button>
        </div>
      </Card>
    </div>
  )
}
