'use client';

import { useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppStaffLogin, AppTruckDashboard, AppStaffRegister } from '@/app/route-params';
import { submitStaffLogin } from '@/app/actions/AppStaffLogin';
import type { AppStaffLogin_SubmitInput, AppStaffLogin_Role } from '@/app/actions/AppStaffLogin';
import { useAppUserSession } from '@/tools/AppSession';
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ===== 枚举映射 =====
const ROLE_LABELS: Record<AppStaffLogin_Role, string> = {
  STAFF: 'Staff',
  ADMIN: 'Admin'
};
export default function AppStaffLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    account
  } = AppStaffLogin.getParams(searchParams);
  const {
    set: setSession
  } = useAppUserSession();

  // ===== State =====
  const [formFields, setFormFields] = useState<AppStaffLogin_SubmitInput>(() => ({
    login_account: account || '',
    login_password: '',
    login_role: 'STAFF'
  }));
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof AppStaffLogin_SubmitInput,>(field: K, value: AppStaffLogin_SubmitInput[K]) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error message when user starts typing again
    if (errorMessage) {
      setErrorMessage('');
    }
  }, [errorMessage]);
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formFields.login_account || !formFields.login_password) {
      setErrorMessage('Please enter both account ID and password.');
      return;
    }
    setIsLoading(true);
    setErrorMessage('');
    try {
      const response = await submitStaffLogin(formFields);

      // Update session store on successful login
      setSession({
        token: response.session.token,
        user_id: response.session.user_id,
        username: response.session.user_name,
        role: response.session.user_role as 'STAFF'
      });

      // Navigate to dashboard
      AppTruckDashboard.navigateTo(router);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('An unexpected error occurred during login.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [formFields, router, setSession]);
  const handleRegisterNavigation = useCallback(() => {
    AppStaffRegister.navigateTo(router);
  }, [router]);

  // ===== Render =====
  return <main data-api-unique-id='appstaffloginview-skeleton-with-logic-r93d9cdd0ab8d5aa9-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
      <header data-api-unique-id='appstaffloginview-skeleton-with-logic-r6a73478bdc0bd22b-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
        <h1 data-api-unique-id='appstaffloginview-skeleton-with-logic-r84d9728179f11327-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>Welcome to the Stand</h1>
        <p data-api-unique-id='appstaffloginview-skeleton-with-logic-r843da00c86330fe2-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>Ready for service? Log in to fire up the oven.</p>
      </header>

      <section data-api-unique-id='appstaffloginview-skeleton-with-logic-ra036b20a96fc6c0f-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
        <Tabs value={formFields.login_role} data-api-unique-id='appstaffloginview-skeleton-with-logic-re020219cc318b148-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
          <TabsList data-api-unique-id='appstaffloginview-skeleton-with-logic-rebeddf52b9d8ddf0-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
            <TabsTrigger value="STAFF" disabled={false} data-api-unique-id='appstaffloginview-skeleton-with-logic-r8e10e89676bda57f-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
              {ROLE_LABELS.STAFF}
            </TabsTrigger>
            <TabsTrigger value="ADMIN" disabled={true} data-api-unique-id='appstaffloginview-skeleton-with-logic-r5d5834ee80f06d00-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
              {ROLE_LABELS.ADMIN}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <form onSubmit={handleSubmit} data-api-unique-id='appstaffloginview-skeleton-with-logic-r0ec9160d201743bd-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
          <div data-api-unique-id='appstaffloginview-skeleton-with-logic-r868387d4ca78f833-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
            <Label htmlFor="accountInput" data-api-unique-id='appstaffloginview-skeleton-with-logic-r525f7187766abaf1-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>Account ID or Email</Label>
            <Input id="accountInput" type="text" placeholder="Enter your account or email" value={formFields.login_account} onChange={e => handleFormChange('login_account', e.target.value)} disabled={isLoading} data-api-unique-id='appstaffloginview-skeleton-with-logic-rf5cc9d7b89052887-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic' />
          </div>

          <div data-api-unique-id='appstaffloginview-skeleton-with-logic-r643b546f0fe5be95-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
            <Label htmlFor="passwordInput" data-api-unique-id='appstaffloginview-skeleton-with-logic-rae2d4c8c81840c7f-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>Password</Label>
            <Input id="passwordInput" type="password" placeholder="Enter your password" value={formFields.login_password} onChange={e => handleFormChange('login_password', e.target.value)} disabled={isLoading} data-api-unique-id='appstaffloginview-skeleton-with-logic-r639020822f8de74e-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic' />
          </div>

          {errorMessage && <div data-api-unique-id='appstaffloginview-skeleton-with-logic-r95430e8c7f6d8c5f-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
              <p data-api-unique-id='appstaffloginview-skeleton-with-logic-ra454da70cf4258ee-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>{errorMessage}</p>
            </div>}

          <div data-api-unique-id='appstaffloginview-skeleton-with-logic-rbbf8640337c804dc-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
            <Button type="submit" disabled={isLoading} data-api-unique-id='appstaffloginview-skeleton-with-logic-r28935c56d6cf6d25-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
              {isLoading ? 'Starting...' : 'Start Shift'}
            </Button>
          </div>
        </form>
      </section>

      <aside data-api-unique-id='appstaffloginview-skeleton-with-logic-r144f4e3db450a611-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
        <div data-api-unique-id='appstaffloginview-skeleton-with-logic-re54b5e021dfb2c02-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
          <p data-api-unique-id='appstaffloginview-skeleton-with-logic-re283c07ee08a1027-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>📱 Tablet/Counter Setup: Please ensure device orientation is locked.</p>
        </div>
        <div data-api-unique-id='appstaffloginview-skeleton-with-logic-r7cb2c9a2a6e2b325-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
          <span data-api-unique-id='appstaffloginview-skeleton-with-logic-r017a5ea9ae26b6b2-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>New to the crew? </span>
          <Button variant="link" onClick={handleRegisterNavigation} disabled={isLoading} data-api-unique-id='appstaffloginview-skeleton-with-logic-r46f17de2ea7c7c44-s1751565572' data-api-unique-page-name='src/app/components/AppStaffLoginView_skeleton_with_logic'>
            Register here
          </Button>
        </div>
      </aside>
    </main>;
}