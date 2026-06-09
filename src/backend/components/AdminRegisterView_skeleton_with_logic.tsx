'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminLogin } from '@/backend/route-params';
import { registerAdmin } from '@/backend/actions/AdminRegister';
import type { RegisterAdminInput } from '@/backend/actions/AdminRegister';
import { toast } from 'sonner';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
export default function AdminRegisterPage() {
  const router = useRouter();

  // ===== State =====
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<RegisterAdminInput>({
    account: '',
    displayName: '',
    email: '',
    phone: '',
    password: ''
  });

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof RegisterAdminInput,>(field: K, value: RegisterAdminInput[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.account || !formData.displayName || !formData.email || !formData.password) {
      toast.error('Please complete all required fields');
      return;
    }
    try {
      setIsLoading(true);
      await registerAdmin(formData);
      toast.success('Admin account successfully initialised');
      AdminLogin.navigateToWithStatus(router, {
        status: 'ACCOUNT_CREATED'
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to register admin account');
    } finally {
      setIsLoading(false);
    }
  };
  const handleReturnToLogin = () => {
    AdminLogin.navigateToStandard(router);
  };

  // ===== Render =====
  return <main data-api-unique-id='adminregisterview-skeleton-with-logic-r747676a2bb43db16-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
      <Card data-api-unique-id='adminregisterview-skeleton-with-logic-r7a3cb6fa644639e0-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='adminregisterview-skeleton-with-logic-rde662a91ea0d311a-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='adminregisterview-skeleton-with-logic-r1881bac3e68cd990-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Initialise Admin Account</CardTitle>
          <CardDescription data-api-unique-id='adminregisterview-skeleton-with-logic-rc747912c1d7332f2-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
            Configure the master POS & CRM administrator account. This account will have full system access.
          </CardDescription>
        </CardHeader>
        
        <form onSubmit={handleSubmit} data-api-unique-id='adminregisterview-skeleton-with-logic-r58da18f1167671a4-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
          <CardContent data-api-unique-id='adminregisterview-skeleton-with-logic-r40b3f5e35bef852d-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
            <fieldset disabled={isLoading} data-api-unique-id='adminregisterview-skeleton-with-logic-r79da208c0436e322-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
              <div data-api-unique-id='adminregisterview-skeleton-with-logic-rddf3957085b00713-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                <Label htmlFor="account" data-api-unique-id='adminregisterview-skeleton-with-logic-rc0b01a69c8e6613b-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Account Username (Required)</Label>
                <Input id="account" type="text" placeholder="e.g. masteradmin" value={formData.account} onChange={e => handleFormFieldChange('account', e.target.value)} disabled={isLoading} required data-api-unique-id='adminregisterview-skeleton-with-logic-r478726cf368eabb5-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='adminregisterview-skeleton-with-logic-r114b3e27a40b9af3-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                <Label htmlFor="displayName" data-api-unique-id='adminregisterview-skeleton-with-logic-rd41f46e6792f7145-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Display Name (Required)</Label>
                <Input id="displayName" type="text" placeholder="e.g. John Doe" value={formData.displayName} onChange={e => handleFormFieldChange('displayName', e.target.value)} disabled={isLoading} required data-api-unique-id='adminregisterview-skeleton-with-logic-r7305240b1729b229-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='adminregisterview-skeleton-with-logic-r55aad6ec75538da7-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                <Label htmlFor="email" data-api-unique-id='adminregisterview-skeleton-with-logic-r257cc1dc32545280-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Email Address (Required)</Label>
                <Input id="email" type="email" placeholder="admin@jacketpotatofoodtruck.com" value={formData.email} onChange={e => handleFormFieldChange('email', e.target.value)} disabled={isLoading} required data-api-unique-id='adminregisterview-skeleton-with-logic-rad5339db1b5ae80b-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='adminregisterview-skeleton-with-logic-rfafe5683d82a0a41-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                <Label htmlFor="phone" data-api-unique-id='adminregisterview-skeleton-with-logic-r840c4d9935674f5c-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Phone Number (Optional)</Label>
                <Input id="phone" type="tel" placeholder="e.g. 07700 900077" value={formData.phone ?? ''} onChange={e => handleFormFieldChange('phone', e.target.value)} disabled={isLoading} data-api-unique-id='adminregisterview-skeleton-with-logic-r551e5fed692ec52f-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='adminregisterview-skeleton-with-logic-re0435d00417009af-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                <Label htmlFor="password" data-api-unique-id='adminregisterview-skeleton-with-logic-rdf440c6f5875b7dc-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Password (Required)</Label>
                <Input id="password" type="password" placeholder="Enter a secure password" value={formData.password} onChange={e => handleFormFieldChange('password', e.target.value)} disabled={isLoading} required data-api-unique-id='adminregisterview-skeleton-with-logic-r789e0a9e6f3121fa-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='adminregisterview-skeleton-with-logic-r11e20cb869705bf0-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                <Label data-api-unique-id='adminregisterview-skeleton-with-logic-reaebb3896d76b695-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Account Tier Indicator</Label>
                <div data-api-unique-id='adminregisterview-skeleton-with-logic-r85e677f16aa9b0bb-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                  <Badge variant="default" data-api-unique-id='adminregisterview-skeleton-with-logic-ra678883d67c1d660-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>ADMIN</Badge>
                </div>
                <p data-api-unique-id='adminregisterview-skeleton-with-logic-r76ae473a6ca82e8c-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                  This account will be permanently assigned master administrative privileges.
                </p>
              </div>
            </fieldset>
          </CardContent>

          <CardFooter data-api-unique-id='adminregisterview-skeleton-with-logic-r31ed445b55f395f8-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
            <div data-api-unique-id='adminregisterview-skeleton-with-logic-r6cabc75ec9b38f3f-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
              <Button type="submit" disabled={isLoading} size="lg" data-api-unique-id='adminregisterview-skeleton-with-logic-r059c56c543c96438-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                {isLoading ? 'Initialising...' : 'Create Admin Account'}
              </Button>
            </div>
            
            <div data-api-unique-id='adminregisterview-skeleton-with-logic-r5d4d71b32f2683fd-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
              <Button type="button" variant="ghost" onClick={handleReturnToLogin} disabled={isLoading} data-api-unique-id='adminregisterview-skeleton-with-logic-re8b8f05d8cf26a92-s2275549840' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
                Already configured? Return to Admin Login
              </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </main>;
}