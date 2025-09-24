"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MobileInputSlide } from "@/components/survey/mobile-input-slide"
import { WelcomeSlide } from "@/components/survey/welcome-slide"
import { QuestionSlide } from "@/components/survey/question-slide"
import { ResultsSlide } from "@/components/survey/results-slide"
import { ChevronLeft, ChevronRight } from "lucide-react"

const surveyQuestions = [
  {
    id: 1,
    question: "How would you rate your overall satisfaction with our product?",
    type: "rating" as const,
    options: ["Very Dissatisfied", "Dissatisfied", "Neutral", "Satisfied", "Very Satisfied"],
  },
  {
    id: 2,
    question: "Which features do you use most frequently?",
    type: "multiple" as const,
    options: ["Dashboard", "Analytics", "Reports", "Settings", "Integrations"],
  },
  {
    id: 3,
    question: "How likely are you to recommend us to a colleague?",
    type: "rating" as const,
    options: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
  },
  {
    id: 4,
    question: "What is your primary role?",
    type: "single" as const,
    options: ["Developer", "Designer", "Product Manager", "Marketing", "Executive", "Other"],
  },
  {
    id: 5,
    question: "How often do you use our platform?",
    type: "single" as const,
    options: ["Daily", "Weekly", "Monthly", "Rarely", "First time"],
  },
  {
    id: 6,
    question: "Which areas need the most improvement?",
    type: "multiple" as const,
    options: ["User Interface", "Performance", "Documentation", "Customer Support", "Features"],
  },
  {
    id: 7,
    question: "How would you rate our customer support?",
    type: "rating" as const,
    options: ["Poor", "Fair", "Good", "Very Good", "Excellent", "Haven't Used"],
  },
  {
    id: 8,
    question: "What's your company size?",
    type: "single" as const,
    options: ["1-10 employees", "11-50 employees", "51-200 employees", "201-1000 employees", "1000+ employees"],
  },
  {
    id: 9,
    question: "Which integrations are most important to you?",
    type: "multiple" as const,
    options: ["Slack", "GitHub", "Jira", "Salesforce", "Google Workspace", "Microsoft 365"],
  },
  {
    id: 10,
    question: "How did you first hear about us?",
    type: "single" as const,
    options: ["Search Engine", "Social Media", "Referral", "Advertisement", "Conference", "Other"],
  },
]

export default function SurveyApp() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mobileNumber, setMobileNumber] = useState("")
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({})
  const [isAnimating, setIsAnimating] = useState(false)

  const totalSlides = surveyQuestions.length + 3 // +3 for mobile, welcome and results
  const progress = mobileNumber ? ((currentSlide - 1) / (totalSlides - 2)) * 100 : 0

  const handleMobileSubmit = (mobile: string) => {
    setMobileNumber(mobile)
    nextSlide()
  }

  const handleAnswer = (questionId: number, answer: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }))
  }

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1 && !isAnimating) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentSlide((prev) => prev + 1)
        setIsAnimating(false)
      }, 150)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0 && !isAnimating) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentSlide((prev) => prev - 1)
        setIsAnimating(false)
      }, 150)
    }
  }

  const canProceed = () => {
    if (currentSlide === 0) return false // Mobile input slide - handled by form validation
    if (currentSlide === 1) return true // Welcome slide
    if (currentSlide === totalSlides - 1) return true // Results slide

    const questionIndex = currentSlide - 2 // Adjusted for mobile input slide
    const question = surveyQuestions[questionIndex]
    const answer = answers[question.id]

    return answer !== undefined && answer !== null && (Array.isArray(answer) ? answer.length > 0 : answer !== "")
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" && canProceed()) {
        nextSlide()
      } else if (event.key === "ArrowLeft") {
        prevSlide()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentSlide, answers])

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Progress */}
      {mobileNumber && (
        <div className="sticky top-0 z-10 bg-card/80 backdrop-blur-sm border-b">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-lg font-semibold text-foreground">Customer Survey</h1>
              <span className="text-sm text-muted-foreground">
                {currentSlide} of {totalSlides - 1}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div
          className={`min-h-[600px] flex items-center justify-center transition-all duration-300 ${
            isAnimating ? "opacity-50 scale-95" : "opacity-100 scale-100"
          }`}
        >
          {currentSlide === 0 && <MobileInputSlide onSubmit={handleMobileSubmit} />}

          {currentSlide === 1 && <WelcomeSlide onStart={nextSlide} />}

          {currentSlide > 1 && currentSlide <= surveyQuestions.length + 1 && (
            <QuestionSlide
              question={surveyQuestions[currentSlide - 2]}
              answer={answers[surveyQuestions[currentSlide - 2].id]}
              onAnswer={handleAnswer}
            />
          )}

          {currentSlide === totalSlides - 1 && <ResultsSlide answers={answers} questions={surveyQuestions} />}
        </div>

        {/* Navigation */}
        {currentSlide > 1 && currentSlide < totalSlides - 1 && (
          <div className="flex justify-between items-center mt-8">
            <Button
              variant="outline"
              onClick={prevSlide}
              disabled={currentSlide <= 1 || isAnimating}
              className="flex items-center gap-2 hover:bg-muted/50 transition-colors bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Use arrow keys to navigate</p>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalSlides - 1 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === currentSlide - 1 ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </div>

            <Button
              onClick={nextSlide}
              disabled={!canProceed() || isAnimating}
              className="flex items-center gap-2 gradient-primary text-primary-foreground border-0 hover:opacity-90 transition-opacity"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Footer hint */}
        {currentSlide > 1 && currentSlide < totalSlides - 1 && (
          <div className="text-center mt-6">
            <p className="text-xs text-muted-foreground">Answer required to continue • Press Enter or click Next</p>
          </div>
        )}
      </div>
    </div>
  )
}
