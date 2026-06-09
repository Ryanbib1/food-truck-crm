'use client'

import { useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppStaffLogin, AppTruckDashboard, AppStaffRegister } from '@/app/route-params';
import { submitStaffLogin } from '@/app/actions/AppStaffLogin';
import type { AppStaffLogin_SubmitInput, AppStaffLogin_Role } from '@/app/actions/AppStaffLogin';
import { useAppUserSession } from '@/tools/AppSession';
import { toast } from "sonner";

// ===== 枚举映射 =====
const ROLE_LABELS: Record<AppStaffLogin_Role, string> = {
  STAFF: 'Staff',
  ADMIN: 'Admin',
};

export interface AppStaffLoginState {
  /** 表单字段数据 */
  formFields: AppStaffLogin_SubmitInput;
  /** 是否正在加载中 */
  isLoading: boolean;
  /** 错误信息 */
  errorMessage: string;
  /** 角色展示文本映射 */
  roleLabels: Record<AppStaffLogin_Role, string>;
}

export interface AppStaffLoginHandlers {
  /** 处理表单字段变更 */
  handleFormChange: <K extends keyof AppStaffLogin_SubmitInput>(
    field: K,
    value: AppStaffLogin_SubmitInput[K]
  ) => void;
  /** 处理表单提交登录 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  /** 跳转至注册页面 */
  handleRegisterNavigation: () => void;
}

export function useAppStaffLogin(): {
  state: AppStaffLoginState;
  handlers: AppStaffLoginHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { account } = AppStaffLogin.getParams(searchParams);
  
  const { set: setSession } = useAppUserSession();

  // ===== State =====
  const [formFields, setFormFields] = useState<AppStaffLogin_SubmitInput>(() => ({
    login_account: account || '',
    login_password: '',
    login_role: 'STAFF',
  }));

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof AppStaffLogin_SubmitInput>(
    field: K,
    value: AppStaffLogin_SubmitInput[K]
  ) => {
    setFormFields((prev) => ({
      ...prev,
      [field]: value
    }));
    // 用户重新输入时清除错误信息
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
      
      // 登录成功后更新 session 存储
      setSession({
        token: response.session.token,
        user_id: response.session.user_id,
        username: response.session.user_name,
        role: response.session.user_role as 'STAFF',
      });

      // 跳转至仪表盘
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

  return {
    state: {
      formFields,
      isLoading,
      errorMessage,
      roleLabels: ROLE_LABELS
    },
    handlers: {
      handleFormChange,
      handleSubmit,
      handleRegisterNavigation
    }
  };
}
