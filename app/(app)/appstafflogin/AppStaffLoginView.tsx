'use client';

import React from 'react';
import { User, Lock, Tablet, UtensilsCrossed } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MobileButton } from '@/components/ui/mobileButton';
import { Card, CardContent } from "@/components/ui/card";
import type { AppStaffLoginState, AppStaffLoginHandlers } from '@/app/hooks/useAppStaffLogin';
interface Props {
  state: AppStaffLoginState;
  handlers: AppStaffLoginHandlers;
}
export const AppStaffLoginView = ({
  state,
  handlers
}: Props) => {
  const {
    formFields,
    isLoading,
    errorMessage,
    roleLabels
  } = state;
  const {
    handleFormChange,
    handleSubmit,
    handleRegisterNavigation
  } = handlers;
  return <main className="flex flex-col min-h-full bg-background px-6 pt-12 pb-32 no-scrollbar overflow-y-auto container-texture">
      {/* Header Section */}
      <header className="flex flex-col items-center text-center mb-10" data-controller-name="Welcome Header">
        <div className="icon-pill mb-6 animate-float-gentle">
          <UtensilsCrossed size={32} strokeWidth={2.5} />
        </div>
        <h1 className="text-h1 text-foreground mb-3 line-clamp-2">
          Welcome to the Stand
        </h1>
        <p className="text-body text-muted-foreground max-w-[280px]">
          Ready for service? Log in to fire up the oven.
        </p>
      </header>

      {/* Login Credentials Section */}
      <section className="flex flex-col gap-6" data-controller-name="Login Credentials">
        <div className="flex justify-center w-full">
          <Tabs value={formFields.login_role} className="w-full max-w-[320px]">
            <TabsList className="tab-bar w-full grid grid-cols-2 h-auto p-1 bg-tab-bar border-2 border-border rounded-full">
              <TabsTrigger value="STAFF" data-auto="role" data-value="STAFF" disabled={false} className="tab-item data-[state=active]:tab-item-active data-[state=active]:shadow-sm font-bold py-2.5 rounded-full transition-all duration-300">
                {roleLabels.STAFF}
              </TabsTrigger>
              <TabsTrigger value="ADMIN" data-auto="role" data-value="ADMIN" disabled={true} className="tab-item data-[state=active]:tab-item-active data-[state=active]:shadow-sm font-bold py-2.5 rounded-full transition-all duration-300 opacity-50">
                {roleLabels.ADMIN}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Card className="card gap-0 border-none shadow-lg overflow-hidden">
          <CardContent className="px-5 py-8 flex flex-col gap-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Account Input */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="accountInput" className="text-caption text-foreground ml-4">
                  Account ID or Email
                </Label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none transition-colors group-focus-within:text-primary">
                    <User size={20} strokeWidth={2.5} />
                  </span>
                  <Input id="accountInput" data-auto="account" type="text" placeholder="Enter your account or email" value={formFields.login_account} onChange={e => handleFormChange('login_account', e.target.value)} disabled={isLoading} className="input !pl-12 w-full focus-visible:ring-2 focus-visible:ring-primary/20" />
                </div>
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="passwordInput" className="text-caption text-foreground ml-4">
                  Password
                </Label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none transition-colors group-focus-within:text-primary">
                    <Lock size={20} strokeWidth={2.5} />
                  </span>
                  <Input id="passwordInput" data-auto="password" type="password" placeholder="Enter your password" value={formFields.login_password} onChange={e => handleFormChange('login_password', e.target.value)} disabled={isLoading} className="input !pl-12 w-full focus-visible:ring-2 focus-visible:ring-primary/20" />
                </div>
              </div>

              {/* Error Message */}
              {errorMessage && <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-3 animate-in fade-in slide-in-from-top-1">
                  <p className="text-sm font-bold text-destructive text-center line-clamp-2">
                    {errorMessage}
                  </p>
                </div>}

              {/* Submit Button */}
              <div className="mt-2">
                <MobileButton type="submit" data-auto="submit" disabled={isLoading} className="btn btn-primary w-full h-14 text-lg shadow-glow active:scale-[0.98]">
                  {isLoading ? <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Starting...
                    </span> : 'Start Shift'}
                </MobileButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Registration and Tips Section */}
      <aside className="mt-10 flex flex-col gap-8 items-center" data-controller-name="Registration and Tips">
        <div className="flex items-start gap-3 bg-secondary/30 p-4 rounded-2xl border border-secondary/50 max-w-[320px]">
          <Tablet className="text-secondary-foreground shrink-0 mt-0.5" size={20} strokeWidth={2.5} />
          <p className="text-sm font-bold text-secondary-foreground/80 leading-snug">
            Tablet/Counter Setup: Please ensure device orientation is locked.
          </p>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="text-muted-foreground text-sm font-bold">New to the crew?</span>
          <MobileButton variant="link" onClick={handleRegisterNavigation} disabled={isLoading} className="text-primary font-extrabold text-lg h-auto p-0 underline decoration-2 underline-offset-4">
            Register here
          </MobileButton>
        </div>
      </aside>

      {/* Layout Grid Overlay (Decorative) */}
      <div className="fixed inset-0 pointer-events-none overlay-grid opacity-[0.03] z-[-1]" />
    </main>;
};
export default AppStaffLoginView;
