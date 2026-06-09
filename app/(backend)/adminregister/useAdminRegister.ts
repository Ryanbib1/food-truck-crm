'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminLogin } from '@/backend/route-params';
import { registerAdmin } from '@/backend/actions/AdminRegister';
import type { RegisterAdminInput } from '@/backend/actions/AdminRegister';
import { toast } from 'sonner';

export interface AdminRegisterState {
  /** 是否正在提交/加载中 */
  isLoading: boolean;
  /** 管理员注册表单数据 */
  formData: RegisterAdminInput;
}

export interface AdminRegisterHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof RegisterAdminInput>(
    field: K,
    value: RegisterAdminInput[K]
  ) => void;
  /** 处理表单提交注册 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  /** 返回登录页面 */
  handleReturnToLogin: () => void;
}

export const useAdminRegister = (): {
  state: AdminRegisterState;
  handlers: AdminRegisterHandlers;
} => {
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
  const handleFormFieldChange = <K extends keyof RegisterAdminInput>(
    field: K,
    value: RegisterAdminInput[K]
  ) => {
    setFormData((prev) => ({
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
      AdminLogin.navigateToWithStatus(router, { status: 'ACCOUNT_CREATED' });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to register admin account');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReturnToLogin = () => {
    AdminLogin.navigateToStandard(router);
  };

  return {
    state: {
      isLoading,
      formData
    },
    handlers: {
      handleFormFieldChange,
      handleSubmit,
      handleReturnToLogin
    }
  };
};
