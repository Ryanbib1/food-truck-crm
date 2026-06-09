'use client'

import { useRouter } from 'next/navigation'
import { useAppUserSession } from '@/tools/AppSession'
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogOverlay
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { create } from 'zustand'

/**
 * Frontend Authentication Configuration
 * Style: Earthy Brown & Butter Yellow (Tactile/Friendly)
 * Language: en-GB
 */

// Login Route
const LOGIN_ROUTE = '/appstafflogin'

// Dialog State Management
interface AuthDialogState {
  isOpen: boolean
  open: () => void
  close: () => void
}

export const useAuthDialog = create<AuthDialogState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false })
}))

// Get Token from App Session
export function getToken(): string | null {
  const session = useAppUserSession.getState()
  return session.token || null
}

// Clear Session
export function clearAuth(): void {
  useAppUserSession.getState().reset()
}

// Handle 401 Unauthorized
export function handleUnauthorized(): void {
  clearAuth()
  useAuthDialog.getState().open()
}

/**
 * AuthExpiredDialog Component
 * Positioned at the bottom for easy touch access on POS/Mobile interfaces.
 */
export function AuthExpiredDialog() {
  const router = useRouter()
  const { isOpen, close } = useAuthDialog()

  const handleLogin = () => {
    close()
    setTimeout(() => {
      router.push(LOGIN_ROUTE)
    }, 0)
  }

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      {/* Overlay with a soft tint */}
      <DialogOverlay className="absolute bg-black/40 backdrop-blur-[2px] z-50" />
      
      <DialogPrimitive.Content
        className={cn(
          "absolute bg-background text-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 grid w-full max-w-[calc(100%-2rem)] gap-6 rounded-lg border border-border z-50 p-6 shadow-lg duration-200",
          "bottom-4 left-1/2 -translate-x-1/2 font-body"
        )}
      >
        <DialogHeader className="gap-2">
          <DialogTitle className="font-header text-xl font-bold text-foreground">
            Initialise Login Account
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            You can log in to a test account to experience the full features of the system.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex flex-row gap-3 sm:justify-end">
          <Button 
            variant="outline" 
            onClick={close}
            className="flex-1 sm:flex-none border-secondary text-secondary hover:bg-muted active:scale-95 transition-all"
          >
            Maybe later
          </Button>
          <Button 
            onClick={handleLogin}
            className="flex-1 sm:flex-none bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 transition-all font-semibold shadow-sm"
          >
            Go to Login
          </Button>
        </DialogFooter>
      </DialogPrimitive.Content>
    </Dialog>
  )
}