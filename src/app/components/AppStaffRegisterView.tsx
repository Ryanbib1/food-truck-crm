'use client';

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
export const AppStaffRegisterView = ({
  state,
  handlers
}: Props) => {
  return <main className="min-h-full bg-background flex flex-col no-scrollbar overflow-y-auto" data-api-unique-id="appstaffregisterview-r6fbd0a4de8b65e04-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
      {/* 
        Container with bottom padding to avoid primary tab bar 
        app_page_level = primary
       */}
      <div className="flex-1 flex flex-col px-6 pt-12 pb-32" data-api-unique-id="appstaffregisterview-r6448eb058608bdb4-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
        
        {/* Header Section */}
        <header data-controller-name="Welcome Header" className="flex flex-col items-center text-center mb-10" data-api-unique-id="appstaffregisterview-re23acb1ba1c21358-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
          <div className="icon-pill mb-6 animate-float-gentle" data-api-unique-id="appstaffregisterview-rc8213e8eb0e053cb-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
            <UserPlus size={32} strokeWidth={2.5} className="text-secondary-foreground" data-api-unique-id="appstaffregisterview-r9922c6a5dbf7b62e-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
          </div>
          <h1 className="text-h1 text-foreground mb-2" data-api-unique-id="appstaffregisterview-r59c24ff6058ef5bb-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
            Join the Crew
          </h1>
          <p className="text-body text-muted-foreground max-w-[280px]" data-api-unique-id="appstaffregisterview-rc4d9207912ea8fee-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
            Set up your staff account to start serving the best potatoes in town.
          </p>
        </header>

        {/* Registration Form Section */}
        <section data-controller-name="Staff Registration" className="flex-1" data-api-unique-id="appstaffregisterview-r46b25beec09b9367-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
          <form onSubmit={handlers.handleSubmit} className="space-y-6" data-api-unique-id="appstaffregisterview-r53c113b93c83c3e0-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
            <Card className="gap-0 border-none shadow-xl overflow-hidden bg-card" data-api-unique-id="appstaffregisterview-r43643482914c83b9-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
              <CardContent className="px-4 py-6 flex flex-col gap-5" data-api-unique-id="appstaffregisterview-r8bdf79d207828eca-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                
                {/* Display Name Field */}
                <div className="space-y-1.5" data-api-unique-id="appstaffregisterview-r59b1ba585b7f4742-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                  <Label htmlFor="displayName" className="text-caption text-muted-foreground ml-4" data-api-unique-id="appstaffregisterview-rb9f15945d27a00a8-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    What should we call you?
                  </Label>
                  <div className="relative" data-api-unique-id="appstaffregisterview-r1bffbeb388eaf23e-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} data-api-unique-id="appstaffregisterview-rbcf838f8fb10212c-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                    <Input id="displayName" type="text" placeholder="e.g., Jamie Oliver" className="input h-14 !pl-12 w-full font-semibold focus-visible:ring-primary" value={state.formFields.displayName} onChange={e => handlers.handleFormFieldChange('displayName', e.target.value)} disabled={state.isSubmitting} required data-api-unique-id="appstaffregisterview-rf032e22217b17210-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                  </div>
                </div>

                {/* Staff Username Field */}
                <div className="space-y-1.5" data-api-unique-id="appstaffregisterview-r52678e94ee50f98d-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                  <Label htmlFor="account" className="text-caption text-muted-foreground ml-4" data-api-unique-id="appstaffregisterview-r63d63242216ed604-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    Staff Username
                  </Label>
                  <div className="relative" data-api-unique-id="appstaffregisterview-r89a3efa894ab1eda-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} data-api-unique-id="appstaffregisterview-rd381de4454dbb8f5-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                    <Input id="account" type="text" placeholder="e.g., jamie.o" className="input h-14 !pl-12 w-full font-semibold focus-visible:ring-primary" value={state.formFields.account} onChange={e => handlers.handleFormFieldChange('account', e.target.value)} disabled={state.isSubmitting} required data-api-unique-id="appstaffregisterview-r7e9373f69d093085-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                  </div>
                  <p className="text-[10px] font-bold text-muted-foreground ml-4 uppercase tracking-wider" data-api-unique-id="appstaffregisterview-r0d068c7b5653dd28-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    Must be unique for your login
                  </p>
                </div>

                {/* Email Field */}
                <div className="space-y-1.5" data-api-unique-id="appstaffregisterview-rd40fb662d31d7e31-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                  <Label htmlFor="email" className="text-caption text-muted-foreground ml-4" data-api-unique-id="appstaffregisterview-rb1418a0c2558cfca-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    Email Address
                  </Label>
                  <div className="relative" data-api-unique-id="appstaffregisterview-red882babd8e36184-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} data-api-unique-id="appstaffregisterview-rb8bc6c5244465552-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                    <Input id="email" type="email" placeholder="e.g., jamie@jacketpotato.co.uk" className="input h-14 !pl-12 w-full font-semibold focus-visible:ring-primary" value={state.formFields.email} onChange={e => handlers.handleFormFieldChange('email', e.target.value)} disabled={state.isSubmitting} required data-api-unique-id="appstaffregisterview-rf45f7e8a554ab31d-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1.5" data-api-unique-id="appstaffregisterview-r232010fda71ed5e3-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                  <Label htmlFor="password" className="text-caption text-muted-foreground ml-4" data-api-unique-id="appstaffregisterview-rfbcb15d495c2fcf6-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    Password
                  </Label>
                  <div className="relative" data-api-unique-id="appstaffregisterview-r39cbd2cc49b50f06-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} data-api-unique-id="appstaffregisterview-rf94f87127fdc8b01-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                    <Input id="password" type={state.isPasswordVisible ? 'text' : 'password'} placeholder="••••••••" className="input h-14 !pl-12 !pr-14 w-full font-semibold focus-visible:ring-primary" value={state.formFields.password} onChange={e => handlers.handleFormFieldChange('password', e.target.value)} disabled={state.isSubmitting} required data-api-unique-id="appstaffregisterview-r5dd226a7ef9a61bb-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                    <MobileButton type="button" variant="ghost" size="sm" onClick={handlers.togglePasswordVisibility} className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 p-0 rounded-full text-muted-foreground active:bg-secondary active:text-secondary-foreground" aria-label={state.isPasswordVisible ? 'Hide password' : 'Show password'} data-api-unique-id="appstaffregisterview-r73987af61a42f0a1-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                      {state.isPasswordVisible ? <EyeOff size={20} strokeWidth={2.5} data-api-unique-id="appstaffregisterview-ra2161da271d4d1cc-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" /> : <Eye size={20} strokeWidth={2.5} data-api-unique-id="appstaffregisterview-rbc739e251bb4efe5-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />}
                    </MobileButton>
                  </div>
                </div>

                {/* Role Indicator (Read-only) */}
                <div className="space-y-1.5" data-api-unique-id="appstaffregisterview-rcb63be4f3fb7c94a-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                  <Label htmlFor="roleIndicator" className="text-caption text-muted-foreground ml-4" data-api-unique-id="appstaffregisterview-rb48a805b8b5a0a6f-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    Assigned Role
                  </Label>
                  <div className="flex items-center gap-3 px-5 h-14 rounded-full border-2 border-dashed border-border bg-muted/30" data-api-unique-id="appstaffregisterview-r190591f0c86b4e37-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                    <span className="text-xl" data-api-unique-id="appstaffregisterview-r7063b4aac5ea7eae-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">🥔</span>
                    <span className="font-extrabold text-foreground uppercase tracking-widest text-sm" data-api-unique-id="appstaffregisterview-r911d45afdc4a76bb-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                      STAFF MEMBER
                    </span>
                  </div>
                  <input id="roleIndicator" type="hidden" value="Role: STAFF 🥔" readOnly data-api-unique-id="appstaffregisterview-r9af85d1ed7a09b57-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView" />
                </div>
              </CardContent>
            </Card>

            {/* Submit Action */}
            <div className="pt-4" data-api-unique-id="appstaffregisterview-r4210709779682da7-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
              <MobileButton type="submit" className="btn-primary w-full h-16 text-lg shadow-glow" disabled={state.isSubmitting} data-api-unique-id="appstaffregisterview-r18eccd8eac961074-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
                {state.isSubmitting ? 'Preparing Account...' : 'Create Staff Account'}
              </MobileButton>
            </div>
          </form>
        </section>

        {/* Footer Navigation */}
        <footer data-controller-name="Login Redirection" className="mt-12 flex flex-col items-center gap-2" data-api-unique-id="appstaffregisterview-r0395fc5cb57885c3-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
          <p className="text-body text-muted-foreground" data-api-unique-id="appstaffregisterview-rb54e1a2f729f6562-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
            Already on the rota?
          </p>
          <MobileButton variant="ghost" onClick={handlers.navigateToLogin} disabled={state.isSubmitting} className="text-primary font-extrabold text-lg h-12 px-8 rounded-full active:bg-secondary/50" data-api-unique-id="appstaffregisterview-r2406e9609bb20bd5-s918220922" data-api-unique-page-name="src/app/components/AppStaffRegisterView">
            Log in here
          </MobileButton>
        </footer>
      </div>
    </main>;
};