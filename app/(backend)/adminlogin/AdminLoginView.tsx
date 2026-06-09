'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Info, AlertCircle, LockKeyhole, UserCircle2 } from "lucide-react";
import EditableImg from '@/@base/EditableImg';
import type { AdminLoginState, AdminLoginHandlers } from '@/backend/hooks/useAdminLogin';
interface Props {
  state: AdminLoginState;
  handlers: AdminLoginHandlers;
}
export const AdminLoginView = ({
  state,
  handlers
}: Props) => {
  return <section className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden" data-controller-name="Admin Authentication">
      <div className="container max-w-[480px] mx-auto">
        <Card className="border-border shadow-lg overflow-hidden bg-card">
          <CardHeader className="space-y-4 pb-6 text-center pt-8">
            <div className="mx-auto w-24 h-24 rounded-full overflow-hidden bg-muted flex items-center justify-center border-4 border-primary/20">
               <EditableImg propKey="pos_brand_logo" keywords="baked potato icon gourmet" description="Jacket Potato Brand Emblem" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-1">
              <p className="font-display text-xl font-bold tracking-tight text-primary uppercase">
                Jacket Potato POS & CRM
              </p>
              <CardTitle className="text-3xl font-display font-bold text-foreground">
                Admin Control Panel
              </CardTitle>
              <CardDescription className="text-muted-foreground font-medium">
                Secure access for authorised management only
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 px-8">
            {/* Dynamic Status Feedback */}
            {(state.statusMessage || state.errorMessage) && <Alert variant={state.errorMessage ? "destructive" : "default"} className="animate-in fade-in slide-in-from-top-2 duration-300">
                {state.errorMessage ? <AlertCircle className="h-4 w-4" /> : <Info className="h-4 w-4" />}
                <AlertTitle className="font-header font-bold">
                  {state.errorMessage ? "Authentication Error" : "System Notice"}
                </AlertTitle>
                <AlertDescription className="font-body opacity-90">
                  {state.errorMessage || state.statusMessage}
                </AlertDescription>
              </Alert>}

            <form onSubmit={handlers.handleSubmit} className="space-y-5">
              <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                <Badge variant="secondary" className="px-3 py-1 bg-secondary text-secondary-foreground font-bold tracking-widest rounded-sm">
                  ADMIN
                </Badge>
                <span className="text-xs font-header font-semibold text-muted-foreground uppercase tracking-wider">
                  Access Level Required
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-foreground/80">
                  <UserCircle2 className="w-4 h-4 text-secondary" />
                  <Label htmlFor="account_account" className="font-header font-bold text-sm">
                    Management Account
                  </Label>
                </div>
                <Input data-auto="account" id="account_account" type="text" autoComplete="username" className="h-12 px-4 rounded-md border-border bg-input focus-visible:ring-primary focus-visible:border-primary transition-all font-body" placeholder="Enter admin ID" value={state.form.account_account} onChange={e => handlers.handleFormChange('account_account', e.target.value)} disabled={state.isLoading} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-foreground/80">
                  <LockKeyhole className="w-4 h-4 text-secondary" />
                  <Label htmlFor="account_password" className="font-header font-bold text-sm">
                    Access Code
                  </Label>
                </div>
                <Input data-auto="password" id="account_password" type="password" autoComplete="current-password" className="h-12 px-4 rounded-md border-border bg-input focus-visible:ring-primary focus-visible:border-primary transition-all font-body" placeholder="••••••••" value={state.form.account_password} onChange={e => handlers.handleFormChange('account_password', e.target.value)} disabled={state.isLoading} />
              </div>

              <Button data-auto="submit" type="submit" className="w-full h-14 text-lg font-display font-bold rounded-md bg-primary text-primary-foreground hover:bg-primary/90 shadow-md active:scale-[0.98] transition-all mt-4" disabled={state.isLoading}>
                {state.isLoading ? <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Authenticating...
                  </span> : <span className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5" />
                    Access Dashboard
                  </span>}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4 bg-muted/30 border-t border-border/40 px-8 py-6">
            <div className="flex flex-col items-center gap-3 w-full">
              <p className="text-xs text-center text-muted-foreground font-body leading-relaxed max-w-[280px]">
                Authorised management personnel only. 
                <span className="block font-semibold text-secondary mt-1">All access attempts are logged for security.</span>
              </p>
              
              <div className="h-px w-12 bg-border/60" />

              <Button variant="link" className="text-secondary font-bold hover:text-secondary/80 p-0 h-auto" onClick={handlers.handleRegisterClick} disabled={state.isLoading}>
                Create Management Credentials
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </section>;
};
