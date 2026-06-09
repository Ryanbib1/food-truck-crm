'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AppStaffLogin } from '@/app/route-params';
import { registerStaffAccount } from '@/app/actions/AppStaffRegister';
import type { RegisterStaffInput } from '@/app/actions/AppStaffRegister';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
interface FormFields {
  displayName: string;
  account: string;
  email: string;
  password: string;
}
export default function AppStaffRegisterPage() {
  const router = useRouter();

  // ===== State =====
  const [formFields, setFormFields] = useState<FormFields>({
    displayName: '',
    account: '',
    email: '',
    password: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible(prev => !prev);
  }, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formFields.displayName.trim() || !formFields.account.trim() || !formFields.email.trim() || !formFields.password) {
      toast.error('Please complete all required fields.');
      return;
    }
    setIsSubmitting(true);
    try {
      const payload: RegisterStaffInput = {
        account_user_displayName: formFields.displayName,
        account_user_account: formFields.account,
        account_user_email: formFields.email,
        account_user_password: formFields.password
      };
      const result = await registerStaffAccount(payload);
      toast.success('Staff account created successfully.');

      // Navigate to login page with pre-filled account
      AppStaffLogin.navigateWithAccount(router, {
        account: result.user.account_user_account
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to create staff account.');
    } finally {
      setIsSubmitting(false);
    }
  };
  const navigateToLogin = useCallback(() => {
    AppStaffLogin.navigateToDefault(router);
  }, [router]);

  // ===== Render =====
  return <main data-api-unique-id='appstaffregisterview-skeleton-with-logic-r539a72e3fadcce93-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
      <section data-api-unique-id='appstaffregisterview-skeleton-with-logic-rb2aecb5fd601a51a-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
        <header data-api-unique-id='appstaffregisterview-skeleton-with-logic-r929f5974cd9f9dbe-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
          <div data-api-unique-id='appstaffregisterview-skeleton-with-logic-re50b69bdf7e827cf-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
            {/* Visual badge placeholder */}
            <span role="img" aria-label="Brand Badge" data-api-unique-id='appstaffregisterview-skeleton-with-logic-r88fead599c216838-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>🥔</span>
          </div>
          <h1 data-api-unique-id='appstaffregisterview-skeleton-with-logic-r9a368841e85b1a8c-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>Join the Crew</h1>
          <p data-api-unique-id='appstaffregisterview-skeleton-with-logic-r51d988f41e62c0bb-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>Set up your staff account to start serving.</p>
        </header>

        <form onSubmit={handleSubmit} data-api-unique-id='appstaffregisterview-skeleton-with-logic-rc77f39783902bb5b-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
          <fieldset disabled={isSubmitting} data-api-unique-id='appstaffregisterview-skeleton-with-logic-r65ee5a088922476e-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
            <div data-api-unique-id='appstaffregisterview-skeleton-with-logic-r5e5e2b7791dc7ffb-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
              <Label htmlFor="displayName" data-api-unique-id='appstaffregisterview-skeleton-with-logic-rc8addb4a864203c0-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>What should we call you?</Label>
              <Input id="displayName" type="text" placeholder="e.g., Jamie Oliver" value={formFields.displayName} onChange={e => handleFormFieldChange('displayName', e.target.value)} required data-api-unique-id='appstaffregisterview-skeleton-with-logic-r89ab7af975670dfd-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='appstaffregisterview-skeleton-with-logic-rf7937c80c4932de1-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
              <Label htmlFor="account" data-api-unique-id='appstaffregisterview-skeleton-with-logic-r11aba2ef032db52d-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>Staff Username</Label>
              <Input id="account" type="text" placeholder="e.g., jamie.o" value={formFields.account} onChange={e => handleFormFieldChange('account', e.target.value)} required data-api-unique-id='appstaffregisterview-skeleton-with-logic-r150f67e16ec6c302-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic' />
              <p data-api-unique-id='appstaffregisterview-skeleton-with-logic-r83a186f8bd435d20-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>Must be unique for your account login.</p>
            </div>

            <div data-api-unique-id='appstaffregisterview-skeleton-with-logic-r66b6ae331f098b7a-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
              <Label htmlFor="email" data-api-unique-id='appstaffregisterview-skeleton-with-logic-rfd8b8783c4dac3ec-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>Email Address</Label>
              <Input id="email" type="email" placeholder="e.g., jamie@jacketpotato.co.uk" value={formFields.email} onChange={e => handleFormFieldChange('email', e.target.value)} required data-api-unique-id='appstaffregisterview-skeleton-with-logic-r5304af88e8ed4eab-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='appstaffregisterview-skeleton-with-logic-r052eae7b09e7bdf6-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
              <Label htmlFor="password" data-api-unique-id='appstaffregisterview-skeleton-with-logic-r19856fb83f2f6f3e-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>Password</Label>
              <div data-api-unique-id='appstaffregisterview-skeleton-with-logic-rb6277a51aa96d83e-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
                <Input id="password" type={isPasswordVisible ? 'text' : 'password'} placeholder="••••••••" value={formFields.password} onChange={e => handleFormFieldChange('password', e.target.value)} required data-api-unique-id='appstaffregisterview-skeleton-with-logic-rc6635c3cacc0b20f-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic' />
                <Button type="button" variant="ghost" onClick={togglePasswordVisibility} aria-label={isPasswordVisible ? 'Hide password' : 'Show password'} data-api-unique-id='appstaffregisterview-skeleton-with-logic-rda8909f5dd5904b4-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
                  {isPasswordVisible ? 'Hide' : 'Show'}
                </Button>
              </div>
            </div>

            <div data-api-unique-id='appstaffregisterview-skeleton-with-logic-r93fcb523bb814cd7-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
              <Label htmlFor="roleIndicator" data-api-unique-id='appstaffregisterview-skeleton-with-logic-r14079460d2ccce92-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>Role</Label>
              <Input id="roleIndicator" type="text" value="Role: STAFF 🥔" readOnly disabled data-api-unique-id='appstaffregisterview-skeleton-with-logic-r84ce777303e19fbb-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic' />
            </div>

            <Button type="submit" disabled={isSubmitting} data-api-unique-id='appstaffregisterview-skeleton-with-logic-r1d9c05f82974d6cc-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
              Create Staff Account
            </Button>
          </fieldset>
        </form>

        <footer data-api-unique-id='appstaffregisterview-skeleton-with-logic-ra75206bfd3f77761-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
          <p data-api-unique-id='appstaffregisterview-skeleton-with-logic-r8ae524dabf6d3e7e-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>Already on the rota?</p>
          <Button variant="link" onClick={navigateToLogin} disabled={isSubmitting} data-api-unique-id='appstaffregisterview-skeleton-with-logic-r6dadd88d5f8cb1d1-s1434841051' data-api-unique-page-name='src/app/components/AppStaffRegisterView_skeleton_with_logic'>
            Log in here
          </Button>
        </footer>
      </section>
    </main>;
}