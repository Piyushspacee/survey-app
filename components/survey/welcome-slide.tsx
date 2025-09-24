"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, Users, TrendingUp } from "lucide-react"

interface WelcomeSlideProps {
  onStart: () => void
}

export function WelcomeSlide({ onStart }: WelcomeSlideProps) {
  return (
    <Card className="w-full max-w-2xl p-8 gradient-card border-0 shadow-xl">
      <div className="text-center space-y-6">
        <div className="w-20 h-20 mx-auto gradient-primary rounded-2xl flex items-center justify-center">
          <BarChart3 className="w-10 h-10 text-primary-foreground" />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-balance text-foreground">Help Us Improve Your Experience</h1>
          <p className="text-lg text-muted-foreground text-balance">
            Your feedback matters! This quick 10-question survey will help us understand your needs better and improve
            our product.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 py-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm font-medium text-foreground">10 Questions</p>
            <p className="text-xs text-muted-foreground">Quick & Easy</p>
          </div>

          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto bg-accent/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <p className="text-sm font-medium text-foreground">5 Minutes</p>
            <p className="text-xs text-muted-foreground">Average Time</p>
          </div>

          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto bg-chart-2/10 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-chart-2" />
            </div>
            <p className="text-sm font-medium text-foreground">Anonymous</p>
            <p className="text-xs text-muted-foreground">Your Privacy</p>
          </div>
        </div>

        <Button
          onClick={onStart}
          size="lg"
          className="w-full gradient-primary text-primary-foreground border-0 text-lg py-6"
        >
          Start Survey
        </Button>

        <p className="text-xs text-muted-foreground">
          Your responses are completely anonymous and will only be used to improve our services.
        </p>
      </div>
    </Card>
  )
}
