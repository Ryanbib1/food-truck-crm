'use client'

import { useState, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AdminLogin, AdminDashboard } from '@/backend/route-params';
import type { AdminLoginInput } from '@/backend/actions/AdminLogin';
import { loginAdmin } from '@/backend/actions/AdminLogin';
import { toast } from "sonner";
import { useAdminSession } from '@/tools/BackendSession';

// Inner Function / Constants
const URL_STATUS_MESSAGES: Record<string, string> = {
  EXPIRED: 'Your session has expired. Please log in again.',
  UNAUTHORISED: 'You are not authorised to view this page. Please log in with appropriate credentials.',
};

export interface AdminLoginState {
  /** 是否正在加载中 */
  isLoading: boolean;
  /** 错误信息提示 */
  errorMessage: string;
  /** 登录表单数据 */
  form: AdminLoginInput;
  /** 来自 URL 状态的系统通知消息 */
  statusMessage: string | null;
}

export interface AdminLoginHandlers {
  /** 处理表单字段变更 */
  handleFormChange: <K extends keyof AdminLoginInput>(field: K, value: AdminLoginInput[K]) => void;
  /** 处理表单提交登录 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  /** 处理注册点击提示 */
  handleRegisterClick: () => void;
}

export const useAdminLogin = (): { state: AdminLoginState, handlers: AdminLoginHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = AdminLogin.getParams(searchParams);
  const { set: setAdminSession } = useAdminSession();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [form, setForm] = useState<AdminLoginInput>({
    account_account: '',
    account_password: '',
  });

  const statusMessage = useMemo(() => {
    return status ? (URL_STATUS_MESSAGES[status] || status) : null;
  }, [status]);

  const handleFormChange = <K extends keyof AdminLoginInput>(field: K, value: AdminLoginInput[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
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

  return {
    state: {
      isLoading,
      errorMessage,
      form,
      statusMessage
    },
    handlers: {
      handleFormChange,
      handleSubmit,
      handleRegisterClick
    }
  };
};
