"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Smartphone, ArrowRight } from "lucide-react"

interface MobileInputSlideProps {
  onSubmit: (mobile: string) => void
}

export function MobileInputSlide({ onSubmit }: MobileInputSlideProps) {
  const [mobile, setMobile] = useState("")
  const [error, setError] = useState("")

  const validateMobile = (value: string) => {
    const cleanValue = value.replace(/\D/g, "")
    if (cleanValue.length !== 10) {
      setError("Please enter a valid 10-digit mobile number")
      return false
    }
    setError("")
    return true
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateMobile(mobile)) {
      onSubmit(mobile)
    }
  }

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10)
    setMobile(value)
    if (error && value.length === 10) {
      setError("")
    }
  }

  const isValid = mobile.length === 10

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary mb-6">
          <Smartphone className="w-8 h-8 text-primary-foreground" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-4">Welcome to Our Survey</h2>
        <p className="text-muted-foreground text-lg">Please enter your mobile number to get started</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="mobile" className="text-sm font-medium text-foreground">
            Mobile Number
          </Label>
          <div className="relative">
            <Input
              id="mobile"
              type="tel"
              value={mobile}
              onChange={handleMobileChange}
              placeholder="Enter 10-digit mobile number"
              className={`text-lg py-3 pl-4 pr-12 ${error ? "border-destructive focus:border-destructive" : ""}`}
              autoFocus
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <span className="text-sm">{mobile.length}/10</span>
            </div>
          </div>
          {error && <p className="text-sm text-destructive mt-1">{error}</p>}
        </div>

        <Button
          type="submit"
          disabled={!isValid}
          className="w-full gradient-primary text-primary-foreground border-0 hover:opacity-90 transition-opacity py-3 text-lg font-medium"
        >
          Start Survey
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </form>

      <div className="text-center mt-6">
        <p className="text-xs text-muted-foreground">
          Your mobile number will be kept confidential and used only for survey purposes
        </p>
      </div>
    </div>
  )
}
