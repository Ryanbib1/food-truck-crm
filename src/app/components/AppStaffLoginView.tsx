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
  return <main className="flex flex-col min-h-full bg-background px-6 pt-12 pb-32 no-scrollbar overflow-y-auto container-texture" data-api-unique-id="appstaffloginview-rf854cc81fd627ae8-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
      {/* Header Section */}
      <header className="flex flex-col items-center text-center mb-10" data-controller-name="Welcome Header" data-api-unique-id="appstaffloginview-re320ff394186696e-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
        <div className="icon-pill mb-6 animate-float-gentle" data-api-unique-id="appstaffloginview-r35a68968cd92941d-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
          <UtensilsCrossed size={32} strokeWidth={2.5} data-api-unique-id="appstaffloginview-rbe0e94cdd94c5464-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView" />
        </div>
        <h1 className="text-h1 text-foreground mb-3 line-clamp-2" data-api-unique-id="appstaffloginview-r243f25288f3459f0-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
          Welcome to the Stand
        </h1>
        <p className="text-body text-muted-foreground max-w-[280px]" data-api-unique-id="appstaffloginview-raa3532e88a62f1d7-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
          Ready for service? Log in to fire up the oven.
        </p>
      </header>

      {/* Login Credentials Section */}
      <section className="flex flex-col gap-6" data-controller-name="Login Credentials" data-api-unique-id="appstaffloginview-r4c2e28f839b8d098-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
        <div className="flex justify-center w-full" data-api-unique-id="appstaffloginview-r6d9a06fe0fe1fe13-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
          <Tabs value={formFields.login_role} className="w-full max-w-[320px]" data-api-unique-id="appstaffloginview-r7b15f4f16d754f24-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
            <TabsList className="tab-bar w-full grid grid-cols-2 h-auto p-1 bg-tab-bar border-2 border-border rounded-full" data-api-unique-id="appstaffloginview-r37f6eea9293740cd-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
              <TabsTrigger value="STAFF" data-auto="role" data-value="STAFF" disabled={false} className="tab-item data-[state=active]:tab-item-active data-[state=active]:shadow-sm font-bold py-2.5 rounded-full transition-all duration-300" data-api-unique-id="appstaffloginview-rc8d6b77cbcf94485-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                {roleLabels.STAFF}
              </TabsTrigger>
              <TabsTrigger value="ADMIN" data-auto="role" data-value="ADMIN" disabled={true} className="tab-item data-[state=active]:tab-item-active data-[state=active]:shadow-sm font-bold py-2.5 rounded-full transition-all duration-300 opacity-50" data-api-unique-id="appstaffloginview-rd0b344c3f144018a-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                {roleLabels.ADMIN}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Card className="card gap-0 border-none shadow-lg overflow-hidden" data-api-unique-id="appstaffloginview-r93b77f833b76a73c-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
          <CardContent className="px-5 py-8 flex flex-col gap-6" data-api-unique-id="appstaffloginview-ra31ad7e821fd1b24-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" data-api-unique-id="appstaffloginview-r5d23e70b9299b8b0-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
              {/* Account Input */}
              <div className="flex flex-col gap-2" data-api-unique-id="appstaffloginview-rea2f934b7ff958cb-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                <Label htmlFor="accountInput" className="text-caption text-foreground ml-4" data-api-unique-id="appstaffloginview-r85bb3e54c3ca0cd5-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                  Account ID or Email
                </Label>
                <div className="relative group" data-api-unique-id="appstaffloginview-r520dc82f5eee2971-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none transition-colors group-focus-within:text-primary" data-api-unique-id="appstaffloginview-rc6d1603dfb353c94-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                    <User size={20} strokeWidth={2.5} data-api-unique-id="appstaffloginview-rfdc538a3d963409b-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView" />
                  </span>
                  <Input id="accountInput" data-auto="account" type="text" placeholder="Enter your account or email" value={formFields.login_account} onChange={e => handleFormChange('login_account', e.target.value)} disabled={isLoading} className="input !pl-12 w-full focus-visible:ring-2 focus-visible:ring-primary/20" data-api-unique-id="appstaffloginview-re10ea75b11246f29-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView" />
                </div>
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-2" data-api-unique-id="appstaffloginview-rcdd02cf071827025-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                <Label htmlFor="passwordInput" className="text-caption text-foreground ml-4" data-api-unique-id="appstaffloginview-rcd9aa628074cd9a1-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                  Password
                </Label>
                <div className="relative group" data-api-unique-id="appstaffloginview-redbfbea099a1cb5a-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none transition-colors group-focus-within:text-primary" data-api-unique-id="appstaffloginview-r5b3ac1dddc2d366e-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                    <Lock size={20} strokeWidth={2.5} data-api-unique-id="appstaffloginview-r938d9882fbec4818-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView" />
                  </span>
                  <Input id="passwordInput" data-auto="password" type="password" placeholder="Enter your password" value={formFields.login_password} onChange={e => handleFormChange('login_password', e.target.value)} disabled={isLoading} className="input !pl-12 w-full focus-visible:ring-2 focus-visible:ring-primary/20" data-api-unique-id="appstaffloginview-rb79145e700c9dcb0-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView" />
                </div>
              </div>

              {/* Error Message */}
              {errorMessage && <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-3 animate-in fade-in slide-in-from-top-1" data-api-unique-id="appstaffloginview-ra571030e7b9852e0-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                  <p className="text-sm font-bold text-destructive text-center line-clamp-2" data-api-unique-id="appstaffloginview-r231095014432dfc2-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                    {errorMessage}
                  </p>
                </div>}

              {/* Submit Button */}
              <div className="mt-2" data-api-unique-id="appstaffloginview-r66d62d6bbdf0990f-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                <MobileButton type="submit" data-auto="submit" disabled={isLoading} className="btn btn-primary w-full h-14 text-lg shadow-glow active:scale-[0.98]" data-api-unique-id="appstaffloginview-re763281bc1180b7f-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                  {isLoading ? <span className="flex items-center gap-2" data-api-unique-id="appstaffloginview-recb5145367845f48-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" data-api-unique-id="appstaffloginview-r909ef13a234e824c-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView" />
                      Starting...
                    </span> : 'Start Shift'}
                </MobileButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Registration and Tips Section */}
      <aside className="mt-10 flex flex-col gap-8 items-center" data-controller-name="Registration and Tips" data-api-unique-id="appstaffloginview-r1d629e1ad2874eb4-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
        <div className="flex items-start gap-3 bg-secondary/30 p-4 rounded-2xl border border-secondary/50 max-w-[320px]" data-api-unique-id="appstaffloginview-rbb9056b7c9321406-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
          <Tablet className="text-secondary-foreground shrink-0 mt-0.5" size={20} strokeWidth={2.5} data-api-unique-id="appstaffloginview-r0c464d685dc9ff85-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView" />
          <p className="text-sm font-bold text-secondary-foreground/80 leading-snug" data-api-unique-id="appstaffloginview-r44ac930f9f504ca1-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
            Tablet/Counter Setup: Please ensure device orientation is locked.
          </p>
        </div>

        <div className="flex flex-col items-center gap-1" data-api-unique-id="appstaffloginview-r08f4738a2bdeddb5-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
          <span className="text-muted-foreground text-sm font-bold" data-api-unique-id="appstaffloginview-re82b6b293cb9fda3-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">New to the crew?</span>
          <MobileButton variant="link" onClick={handleRegisterNavigation} disabled={isLoading} className="text-primary font-extrabold text-lg h-auto p-0 underline decoration-2 underline-offset-4" data-api-unique-id="appstaffloginview-raaf7474627e90128-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView">
            Register here
          </MobileButton>
        </div>
      </aside>

      {/* Layout Grid Overlay (Decorative) */}
      <div className="fixed inset-0 pointer-events-none overlay-grid opacity-[0.03] z-[-1]" data-api-unique-id="appstaffloginview-refebce0fa949a9c9-s715402155" data-api-unique-page-name="src/app/components/AppStaffLoginView" />
    </main>;
};
export default AppStaffLoginView;