// App Session Store
// 使用方法: import { useAppUserSession } from '@/tools/AppSession';
import { createPersistStore } from './storeFactory';

export type AppUserRole = 'STAFF';

export class AppUserSession{ 
    token: string;
    user_id: string;
    username: string;
    role: AppUserRole;
    constructor() { 
        this.token='';
        this.user_id='';
        this.username='';
        this.role='STAFF';
    }
}

export const useAppUserSession = createPersistStore<AppUserSession>('AppUserSession', { token: '', user_id: '', username: '', role: 'STAFF' });
