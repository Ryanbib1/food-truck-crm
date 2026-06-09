'use client'

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AppStaffLogin } from '@/app/route-params';
import { registerStaffAccount } from '@/app/actions/AppStaffRegister';
import type { RegisterStaffInput } from '@/app/actions/AppStaffRegister';
import { toast } from 'sonner';

interface FormFields {
  displayName: string;
  account: string;
  email: string;
  password: string;
}

export interface AppStaffRegisterState {
  /** 表单字段数据 */
  formFields: FormFields;
  /** 是否正在提交中 */
  isSubmitting: boolean;
  /** 密码是否可见 */
  isPasswordVisible: boolean;
}

export interface AppStaffRegisterHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 切换密码可见性 */
  togglePasswordVisibility: () => void;
  /** 提交注册表单 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  /** 跳转至登录页面 */
  navigateToLogin: () => void;
}

export const useAppStaffRegister = (): {
  state: AppStaffRegisterState;
  handlers: AppStaffRegisterHandlers;
} => {
  const router = useRouter();

  // ===== State =====
  const [formFields, setFormFields] = useState<FormFields>({
    displayName: '',
    account: '',
    email: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(
    <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
      setFormFields((prev) => ({
        ...prev,
        [field]: value,
      }));
    },
    []
  );

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible((prev) => !prev);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formFields.displayName.trim() ||
      !formFields.account.trim() ||
      !formFields.email.trim() ||
      !formFields.password
    ) {
      toast.error('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: RegisterStaffInput = {
        account_user_displayName: formFields.displayName,
        account_user_account: formFields.account,
        account_user_email: formFields.email,
        account_user_password: formFields.password,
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

  return {
    state: {
      formFields,
      isSubmitting,
      isPasswordVisible,
    },
    handlers: {
      handleFormFieldChange,
      togglePasswordVisibility,
      handleSubmit,
      navigateToLogin,
    },
  };
};
