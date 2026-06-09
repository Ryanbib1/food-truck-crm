'use client'

import { useRouter } from 'next/navigation'
import { useAdminSession } from '@/tools/BackendSession'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { create } from 'zustand'

// Login Route definition
const LOGIN_ROUTE = '/adminlogin'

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

/**
 * Get the current Token from Admin Session
 */
export function getToken(): string | null {
  const session = useAdminSession.getState()
  return session.token || null
}

/**
 * Clear Authentication State
 */
export function clearAuth(): void {
  useAdminSession.getState().reset()
}

/**
 * 401 Unauthorized Handler
 * Logic: Clears local session and triggers the global expiry dialog.
 * Note: If the user is already on the login page, the dialog is suppressed.
 */
export function handleUnauthorized(): void {
  clearAuth()
  
  // Do not show dialog if already on the login page (prevents loop)
  if (typeof window !== 'undefined' && window.location.pathname.includes(LOGIN_ROUTE)) {
    return
  }
  
  useAuthDialog.getState().open()
}

/**
 * AuthExpiredDialog Component
 * Mounted in the layout to handle session expiry or initial login prompts.
 * Styles adapted to "Potato" theme (warm browns, butter yellows, rounded corners).
 */
export function AuthExpiredDialog() {
  const router = useRouter()
  const { isOpen, close } = useAuthDialog()

  const handleLogin = () => {
    close()
    router.push(LOGIN_ROUTE)
  }

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      {/* 
        Positioning fixed to bottom-right as per instruction. 
        Styled with rounded-lg (1.25rem) and background-background (cream).
      */}
      <DialogContent className="fixed bottom-4 right-4 left-auto top-auto translate-x-0 translate-y-0 w-[90vw] max-w-[400px] border-border bg-background shadow-lg rounded-lg">
        <DialogHeader>
          <DialogTitle className="font-header text-foreground text-xl">
            Sign In Required
          </DialogTitle>
          <DialogDescription className="font-body text-muted-foreground">
            You can log in to a test account to explore the dashboard features.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-row justify-end gap-2 mt-4">
          <Button 
            variant="outline" 
            onClick={close}
            className="rounded-md border-secondary text-secondary hover:bg-muted active:scale-95 transition-all"
          >
            Maybe Later
          </Button>
          <Button 
            onClick={handleLogin}
            className="rounded-md bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all font-semibold"
          >
            Go to Login
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}