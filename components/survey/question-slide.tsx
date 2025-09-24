"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface Question {
  id: number
  question: string
  type: "single" | "multiple" | "rating"
  options: string[]
}

interface QuestionSlideProps {
  question: Question
  answer: string | string[] | undefined
  onAnswer: (questionId: number, answer: string | string[]) => void
}

export function QuestionSlide({ question, answer, onAnswer }: QuestionSlideProps) {
  const handleSingleAnswer = (value: string) => {
    onAnswer(question.id, value)
  }

  const handleMultipleAnswer = (option: string, checked: boolean) => {
    const currentAnswers = Array.isArray(answer) ? answer : []
    if (checked) {
      onAnswer(question.id, [...currentAnswers, option])
    } else {
      onAnswer(
        question.id,
        currentAnswers.filter((a) => a !== option),
      )
    }
  }

  const handleRatingAnswer = (rating: string) => {
    onAnswer(question.id, rating)
  }

  return (
    <Card className="w-full max-w-2xl p-8 gradient-card border-0 shadow-xl">
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-bold text-balance text-foreground">{question.question}</h2>
          <p className="text-sm text-muted-foreground">
            {question.type === "multiple" ? "Select all that apply" : "Choose one option"}
          </p>
        </div>

        <div className="space-y-4">
          {question.type === "single" && (
            <RadioGroup
              value={typeof answer === "string" ? answer : ""}
              onValueChange={handleSingleAnswer}
              className="space-y-3"
            >
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-4 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {question.type === "multiple" && (
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-4 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <Checkbox
                    id={`option-${index}`}
                    checked={Array.isArray(answer) && answer.includes(option)}
                    onCheckedChange={(checked) => handleMultipleAnswer(option, checked as boolean)}
                  />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          )}

          {question.type === "rating" && (
            <div className="space-y-4">
              {question.options.length <= 6 ? (
                // Star rating for satisfaction questions
                <div className="flex justify-center gap-2">
                  {question.options.map((option, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="lg"
                      onClick={() => handleRatingAnswer(option)}
                      className={cn(
                        "p-3 hover:bg-primary/10",
                        answer === option && "bg-primary text-primary-foreground",
                      )}
                    >
                      <Star
                        className={cn("w-8 h-8", answer === option ? "fill-current" : "fill-muted stroke-current")}
                      />
                    </Button>
                  ))}
                </div>
              ) : (
                // Number scale for NPS questions
                <div className="grid grid-cols-6 gap-2 md:grid-cols-11">
                  {question.options.map((option, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      onClick={() => handleRatingAnswer(option)}
                      className={cn(
                        "aspect-square text-lg font-semibold",
                        answer === option && "gradient-primary text-primary-foreground border-0",
                      )}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              )}

              {question.options.length > 6 && (
                <div className="flex justify-between text-xs text-muted-foreground px-2">
                  <span>Not likely</span>
                  <span>Very likely</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
