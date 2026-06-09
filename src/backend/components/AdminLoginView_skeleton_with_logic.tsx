'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AdminLogin, AdminDashboard } from '@/backend/route-params';
import type { AdminLoginInput } from '@/backend/actions/AdminLogin';
import { loginAdmin } from '@/backend/actions/AdminLogin';
import { toast } from "sonner";
import { useAdminSession } from '@/tools/BackendSession';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

// ===== Enums & Mappings =====
const URL_STATUS_MESSAGES: Record<string, string> = {
  EXPIRED: 'Your session has expired. Please log in again.',
  UNAUTHORISED: 'You are not authorised to view this page. Please log in with appropriate credentials.'
};
export default function AdminLoginPage() {
  // ===== Hooks & Context =====
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    status
  } = AdminLogin.getParams(searchParams);
  const {
    set: setAdminSession
  } = useAdminSession();

  // ===== State =====
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [form, setForm] = useState<AdminLoginInput>({
    account_account: '',
    account_password: ''
  });

  // ===== Handlers =====
  const handleFormChange = <K extends keyof AdminLoginInput,>(field: K, value: AdminLoginInput[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear inline error when user starts typing again
    if (errorMessage) {
      setErrorMessage('');
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.account_account || !form.account_password) {
      setErrorMessage('Please enter both account and password.');
      return;
    }
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await loginAdmin(form);
      setAdminSession({
        token: data.token,
        user_id: data.user.user_id,
        username: data.user.user_account
      });
      toast.success("Login successful");
      AdminDashboard.navigateToDefault(router);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Authentication failed. Please try again.';
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };
  const handleRegisterClick = () => {
    toast.info("Registration is currently restricted to system administrators. Please contact support.");
  };

  // ===== Render =====
  const statusMessage = status ? URL_STATUS_MESSAGES[status] || status : null;
  return <main data-api-unique-id='adminloginview-skeleton-with-logic-rdd2dbbfb6dec935e-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
      <section data-api-unique-id='adminloginview-skeleton-with-logic-rca935bba7b79fc8b-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
        <Card data-api-unique-id='adminloginview-skeleton-with-logic-rd685f824df25ac12-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='adminloginview-skeleton-with-logic-r45ff8a53214936fa-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
            <div data-api-unique-id='adminloginview-skeleton-with-logic-rc0837a2d95a42ba9-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
              <p data-api-unique-id='adminloginview-skeleton-with-logic-rcb210eab21eccf92-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Jacket Potato POS & CRM</p>
            </div>
            <CardTitle data-api-unique-id='adminloginview-skeleton-with-logic-re2b51db6cf76187a-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Admin Control Panel</CardTitle>
            <CardDescription data-api-unique-id='adminloginview-skeleton-with-logic-rde4a9651b7accf99-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Authorised management personnel authentication</CardDescription>
          </CardHeader>
          
          <CardContent data-api-unique-id='adminloginview-skeleton-with-logic-rb031dc25bae6d83f-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
            {(statusMessage || errorMessage) && <Alert variant={errorMessage ? "destructive" : "default"} data-api-unique-id='adminloginview-skeleton-with-logic-r03638089faf029b2-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                <AlertTitle data-api-unique-id='adminloginview-skeleton-with-logic-rf4e1fe18874676c0-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>{errorMessage ? "Authentication Error" : "System Notice"}</AlertTitle>
                <AlertDescription data-api-unique-id='adminloginview-skeleton-with-logic-r3a47f422076fffc5-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>{errorMessage || statusMessage}</AlertDescription>
              </Alert>}

            <form onSubmit={handleSubmit} data-api-unique-id='adminloginview-skeleton-with-logic-r267a06a2a61a98f1-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
              <div data-api-unique-id='adminloginview-skeleton-with-logic-rccaf7943c189b56b-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                <Badge variant="secondary" data-api-unique-id='adminloginview-skeleton-with-logic-r68ac9928c61c6800-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>ADMIN</Badge>
                <span data-api-unique-id='adminloginview-skeleton-with-logic-re15315dacde46056-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Role Indicator</span>
              </div>

              <div data-api-unique-id='adminloginview-skeleton-with-logic-r85454518aab8ff45-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                <Label htmlFor="account_account" data-api-unique-id='adminloginview-skeleton-with-logic-r13e7cb40369c8129-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Account</Label>
                <Input id="account_account" type="text" placeholder="Enter admin account" value={form.account_account} onChange={e => handleFormChange('account_account', e.target.value)} disabled={isLoading} data-api-unique-id='adminloginview-skeleton-with-logic-r93730433fdf1a380-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='adminloginview-skeleton-with-logic-r16fed86787248dc1-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                <Label htmlFor="account_password" data-api-unique-id='adminloginview-skeleton-with-logic-r61dd904ddcf99c3b-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Password</Label>
                <Input id="account_password" type="password" placeholder="Enter secure password" value={form.account_password} onChange={e => handleFormChange('account_password', e.target.value)} disabled={isLoading} data-api-unique-id='adminloginview-skeleton-with-logic-ra3eddbe6315fda1a-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='adminloginview-skeleton-with-logic-r659cc16ad45310a5-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                <Button type="submit" disabled={isLoading} data-api-unique-id='adminloginview-skeleton-with-logic-r8b68b32d9d680d0c-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                  {isLoading ? 'Authenticating...' : 'Access Dashboard'}
                </Button>
              </div>
            </form>
          </CardContent>

          <CardFooter data-api-unique-id='adminloginview-skeleton-with-logic-r270b713dd2583bc3-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
            <p data-api-unique-id='adminloginview-skeleton-with-logic-r477ec72b682f4382-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>System Access Guidance Note: Authorised management personnel only. Actions are logged.</p>
            <Button variant="link" onClick={handleRegisterClick} disabled={isLoading} data-api-unique-id='adminloginview-skeleton-with-logic-r5c6f45abaf0a0196-s1067490805' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
              Register new Admin account
            </Button>
          </CardFooter>
        </Card>
      </section>
    </main>;
}