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
  return <section className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden" data-controller-name="Admin Authentication" data-api-unique-id="adminloginview-rbbdded43001f0bb8-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
      <div className="container max-w-[480px] mx-auto" data-api-unique-id="adminloginview-rfef110b62c548bff-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
        <Card className="border-border shadow-lg overflow-hidden bg-card" data-api-unique-id="adminloginview-rd9a2879710e7d3a8-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
          <CardHeader className="space-y-4 pb-6 text-center pt-8" data-api-unique-id="adminloginview-ra32c9fb72db03e38-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
            <div className="mx-auto w-24 h-24 rounded-full overflow-hidden bg-muted flex items-center justify-center border-4 border-primary/20" data-api-unique-id="adminloginview-raa6666e775d246f1-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
               <EditableImg propKey="pos_brand_logo" keywords="baked potato icon gourmet" description="Jacket Potato Brand Emblem" className="w-full h-full object-cover" data-api-unique-id="adminloginview-red941dafe26df6d2-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />
            </div>
            <div className="space-y-1" data-api-unique-id="adminloginview-rf880047f4e1fd769-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
              <p className="font-display text-xl font-bold tracking-tight text-primary uppercase" data-api-unique-id="adminloginview-r603ef2295404ba84-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                Jacket Potato POS & CRM
              </p>
              <CardTitle className="text-3xl font-display font-bold text-foreground" data-api-unique-id="adminloginview-rc0a1d33fd1179fed-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                Admin Control Panel
              </CardTitle>
              <CardDescription className="text-muted-foreground font-medium" data-api-unique-id="adminloginview-r317bb65efcc201c3-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                Secure access for authorised management only
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 px-8" data-api-unique-id="adminloginview-r645f4d23f61323c7-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
            {/* Dynamic Status Feedback */}
            {(state.statusMessage || state.errorMessage) && <Alert variant={state.errorMessage ? "destructive" : "default"} className="animate-in fade-in slide-in-from-top-2 duration-300" data-api-unique-id="adminloginview-rf6eaeb1ab4b88265-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                {state.errorMessage ? <AlertCircle className="h-4 w-4" data-api-unique-id="adminloginview-rb071f74faa969fd9-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" /> : <Info className="h-4 w-4" data-api-unique-id="adminloginview-r9520db21bc7fbff7-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />}
                <AlertTitle className="font-header font-bold" data-api-unique-id="adminloginview-r04f96cce4d7a6e93-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  {state.errorMessage ? "Authentication Error" : "System Notice"}
                </AlertTitle>
                <AlertDescription className="font-body opacity-90" data-api-unique-id="adminloginview-r752d3a03dd0ce698-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  {state.errorMessage || state.statusMessage}
                </AlertDescription>
              </Alert>}

            <form onSubmit={handlers.handleSubmit} className="space-y-5" data-api-unique-id="adminloginview-r17b618fe8fc51322-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
              <div className="flex items-center gap-2 pb-2 border-b border-border/50" data-api-unique-id="adminloginview-r438cbba017b570ec-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                <Badge variant="secondary" className="px-3 py-1 bg-secondary text-secondary-foreground font-bold tracking-widest rounded-sm" data-api-unique-id="adminloginview-r8b09362b9c0259e4-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  ADMIN
                </Badge>
                <span className="text-xs font-header font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="adminloginview-r118e2446d88098f3-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  Access Level Required
                </span>
              </div>

              <div className="space-y-2" data-api-unique-id="adminloginview-reebea81fca15b097-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                <div className="flex items-center gap-2 text-foreground/80" data-api-unique-id="adminloginview-r9139cefd73532d86-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  <UserCircle2 className="w-4 h-4 text-secondary" data-api-unique-id="adminloginview-rbf80a61680184e1a-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />
                  <Label htmlFor="account_account" className="font-header font-bold text-sm" data-api-unique-id="adminloginview-rae863921bec65d76-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                    Management Account
                  </Label>
                </div>
                <Input data-auto="account" id="account_account" type="text" autoComplete="username" className="h-12 px-4 rounded-md border-border bg-input focus-visible:ring-primary focus-visible:border-primary transition-all font-body" placeholder="Enter admin ID" value={state.form.account_account} onChange={e => handlers.handleFormChange('account_account', e.target.value)} disabled={state.isLoading} data-api-unique-id="adminloginview-r63919f37494e7639-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />
              </div>

              <div className="space-y-2" data-api-unique-id="adminloginview-rcfdeee39c94bdb7e-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                <div className="flex items-center gap-2 text-foreground/80" data-api-unique-id="adminloginview-ra1cb88b174e5d699-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  <LockKeyhole className="w-4 h-4 text-secondary" data-api-unique-id="adminloginview-r8f5c73cf7e79d6b8-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />
                  <Label htmlFor="account_password" className="font-header font-bold text-sm" data-api-unique-id="adminloginview-r6be195a16d8a6c20-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                    Access Code
                  </Label>
                </div>
                <Input data-auto="password" id="account_password" type="password" autoComplete="current-password" className="h-12 px-4 rounded-md border-border bg-input focus-visible:ring-primary focus-visible:border-primary transition-all font-body" placeholder="••••••••" value={state.form.account_password} onChange={e => handlers.handleFormChange('account_password', e.target.value)} disabled={state.isLoading} data-api-unique-id="adminloginview-r9a6e9b5ada971576-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />
              </div>

              <Button data-auto="submit" type="submit" className="w-full h-14 text-lg font-display font-bold rounded-md bg-primary text-primary-foreground hover:bg-primary/90 shadow-md active:scale-[0.98] transition-all mt-4" disabled={state.isLoading} data-api-unique-id="adminloginview-r259a881612ccb86f-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                {state.isLoading ? <span className="flex items-center gap-2" data-api-unique-id="adminloginview-ra4cec6a877c0a2df-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                    <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" data-api-unique-id="adminloginview-r47f86283d443aa8f-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />
                    Authenticating...
                  </span> : <span className="flex items-center gap-2" data-api-unique-id="adminloginview-r9ee599579b111791-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                    <ShieldCheck className="w-5 h-5" data-api-unique-id="adminloginview-rd4f29ef95264ae73-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />
                    Access Dashboard
                  </span>}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4 bg-muted/30 border-t border-border/40 px-8 py-6" data-api-unique-id="adminloginview-rd6563f08590ac229-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
            <div className="flex flex-col items-center gap-3 w-full" data-api-unique-id="adminloginview-r9bc0fb1616300e2e-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
              <p className="text-xs text-center text-muted-foreground font-body leading-relaxed max-w-[280px]" data-api-unique-id="adminloginview-rc631fcc0e1e14033-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                Authorised management personnel only. 
                <span className="block font-semibold text-secondary mt-1" data-api-unique-id="adminloginview-r939dc0767f363b0a-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">All access attempts are logged for security.</span>
              </p>
              
              <div className="h-px w-12 bg-border/60" data-api-unique-id="adminloginview-rc9812228520448ec-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView" />

              <Button variant="link" className="text-secondary font-bold hover:text-secondary/80 p-0 h-auto" onClick={handlers.handleRegisterClick} disabled={state.isLoading} data-api-unique-id="adminloginview-rc571633fc604cea3-s2322759176" data-api-unique-page-name="src/backend/components/AdminLoginView">
                Create Management Credentials
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </section>;
};