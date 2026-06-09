'use client'

import React from 'react';
import { MobileButton } from '@/components/ui/mobileButton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, EyeOff, UserPlus, ShieldCheck, Mail, User, Lock } from 'lucide-react';
import type { AppStaffRegisterState, AppStaffRegisterHandlers } from '@/app/hooks/useAppStaffRegister';

interface Props {
  state: AppStaffRegisterState;
  handlers: AppStaffRegisterHandlers;
}

/**
 * AppStaffRegisterView - Mobile-optimized staff registration page
 * Refined for the "Jacket Potato" food truck design system.
 */
export const AppStaffRegisterView = ({ state, handlers }: Props) => {
  return (
    <main className="min-h-full bg-background flex flex-col no-scrollbar overflow-y-auto">
      {/* 
        Container with bottom padding to avoid primary tab bar 
        app_page_level = primary
      */}
      <div className="flex-1 flex flex-col px-6 pt-12 pb-32">
        
        {/* Header Section */}
        <header 
          data-controller-name="Welcome Header"
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="icon-pill mb-6 animate-float-gentle">
            <UserPlus size={32} strokeWidth={2.5} className="text-secondary-foreground" />
          </div>
          <h1 className="text-h1 text-foreground mb-2">
            Join the Crew
          </h1>
          <p className="text-body text-muted-foreground max-w-[280px]">
            Set up your staff account to start serving the best potatoes in town.
          </p>
        </header>

        {/* Registration Form Section */}
        <section data-controller-name="Staff Registration" className="flex-1">
          <form onSubmit={handlers.handleSubmit} className="space-y-6">
            <Card className="gap-0 border-none shadow-xl overflow-hidden bg-card">
              <CardContent className="px-4 py-6 flex flex-col gap-5">
                
                {/* Display Name Field */}
                <div className="space-y-1.5">
                  <Label 
                    htmlFor="displayName" 
                    className="text-caption text-muted-foreground ml-4"
                  >
                    What should we call you?
                  </Label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} />
                    <Input
                      id="displayName"
                      type="text"
                      placeholder="e.g., Jamie Oliver"
                      className="input h-14 !pl-12 w-full font-semibold focus-visible:ring-primary"
                      value={state.formFields.displayName}
                      onChange={(e) => handlers.handleFormFieldChange('displayName', e.target.value)}
                      disabled={state.isSubmitting}
                      required
                    />
                  </div>
                </div>

                {/* Staff Username Field */}
                <div className="space-y-1.5">
                  <Label 
                    htmlFor="account" 
                    className="text-caption text-muted-foreground ml-4"
                  >
                    Staff Username
                  </Label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} />
                    <Input
                      id="account"
                      type="text"
                      placeholder="e.g., jamie.o"
                      className="input h-14 !pl-12 w-full font-semibold focus-visible:ring-primary"
                      value={state.formFields.account}
                      onChange={(e) => handlers.handleFormFieldChange('account', e.target.value)}
                      disabled={state.isSubmitting}
                      required
                    />
                  </div>
                  <p className="text-[10px] font-bold text-muted-foreground ml-4 uppercase tracking-wider">
                    Must be unique for your login
                  </p>
                </div>

                {/* Email Field */}
                <div className="space-y-1.5">
                  <Label 
                    htmlFor="email" 
                    className="text-caption text-muted-foreground ml-4"
                  >
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} />
                    <Input
                      id="email"
                      type="email"
                      placeholder="e.g., jamie@jacketpotato.co.uk"
                      className="input h-14 !pl-12 w-full font-semibold focus-visible:ring-primary"
                      value={state.formFields.email}
                      onChange={(e) => handlers.handleFormFieldChange('email', e.target.value)}
                      disabled={state.isSubmitting}
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1.5">
                  <Label 
                    htmlFor="password" 
                    className="text-caption text-muted-foreground ml-4"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} />
                    <Input
                      id="password"
                      type={state.isPasswordVisible ? 'text' : 'password'}
                      placeholder="••••••••"
                      className="input h-14 !pl-12 !pr-14 w-full font-semibold focus-visible:ring-primary"
                      value={state.formFields.password}
                      onChange={(e) => handlers.handleFormFieldChange('password', e.target.value)}
                      disabled={state.isSubmitting}
                      required
                    />
                    <MobileButton
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handlers.togglePasswordVisibility}
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 p-0 rounded-full text-muted-foreground active:bg-secondary active:text-secondary-foreground"
                      aria-label={state.isPasswordVisible ? 'Hide password' : 'Show password'}
                    >
                      {state.isPasswordVisible ? <EyeOff size={20} strokeWidth={2.5} /> : <Eye size={20} strokeWidth={2.5} />}
                    </MobileButton>
                  </div>
                </div>

                {/* Role Indicator (Read-only) */}
                <div className="space-y-1.5">
                  <Label 
                    htmlFor="roleIndicator" 
                    className="text-caption text-muted-foreground ml-4"
                  >
                    Assigned Role
                  </Label>
                  <div className="flex items-center gap-3 px-5 h-14 rounded-full border-2 border-dashed border-border bg-muted/30">
                    <span className="text-xl">🥔</span>
                    <span className="font-extrabold text-foreground uppercase tracking-widest text-sm">
                      STAFF MEMBER
                    </span>
                  </div>
                  <input 
                    id="roleIndicator" 
                    type="hidden" 
                    value="Role: STAFF 🥔" 
                    readOnly 
                  />
                </div>
              </CardContent>
            </Card>

            {/* Submit Action */}
            <div className="pt-4">
              <MobileButton 
                type="submit" 
                className="btn-primary w-full h-16 text-lg shadow-glow"
                disabled={state.isSubmitting}
              >
                {state.isSubmitting ? 'Preparing Account...' : 'Create Staff Account'}
              </MobileButton>
            </div>
          </form>
        </section>

        {/* Footer Navigation */}
        <footer 
          data-controller-name="Login Redirection"
          className="mt-12 flex flex-col items-center gap-2"
        >
          <p className="text-body text-muted-foreground">
            Already on the rota?
          </p>
          <MobileButton 
            variant="ghost" 
            onClick={handlers.navigateToLogin} 
            disabled={state.isSubmitting}
            className="text-primary font-extrabold text-lg h-12 px-8 rounded-full active:bg-secondary/50"
          >
            Log in here
          </MobileButton>
        </footer>
      </div>
    </main>
  );
};
