'use client';

import React from 'react';
import type { AdminRegisterState, AdminRegisterHandlers } from '@/backend/hooks/useAdminRegister';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import EditableImg from '@/@base/EditableImg';
import { ShieldCheck, User, Mail, Phone, Lock, ChevronLeft } from 'lucide-react';
interface Props {
  state: AdminRegisterState;
  handlers: AdminRegisterHandlers;
}

/**
 * AdminRegisterView
 * A premium, single-screen registration interface for the Food Truck POS system.
 * Designed with tactile targets, warm appetizing aesthetics, and strict grid discipline.
 */
export const AdminRegisterView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    formData
  } = state;
  const {
    handleFormFieldChange,
    handleSubmit,
    handleReturnToLogin
  } = handlers;
  return <main className="min-h-screen w-full bg-background flex items-center justify-center overflow-hidden font-body text-foreground" data-api-unique-id="adminregisterview-r46019ad6942f96a6-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
      {/* 
          Constraint: Only 1 Section, full-width background, 
          data-controller-name identifies the functional area.
       */}
      <section data-controller-name="Admin Account Initialisation" className="w-full py-0" data-api-unique-id="adminregisterview-r1e521804eb71d1bc-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
        <div className="container mx-auto px-8 flex justify-center items-center" data-api-unique-id="adminregisterview-r839b8fe3f491aa97-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
          <Card className="w-full max-w-3xl border-none shadow-lg bg-card overflow-hidden rounded-lg" data-api-unique-id="adminregisterview-r0c27663212f45b29-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
            {/* Split layout for a modern, compact registration experience */}
            <div className="flex flex-col md:flex-row h-full" data-api-unique-id="adminregisterview-r849cbdf7000c97f0-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
              
              {/* Left Side: Brand Visual & Context */}
              <div className="hidden md:flex md:w-5/12 bg-muted/50 p-8 flex-col justify-between relative border-r border-border" data-api-unique-id="adminregisterview-r84f98b4bf849b56c-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                <div className="space-y-6" data-api-unique-id="adminregisterview-rba858f472aa52122-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                  <div className="w-20 h-20 bg-primary rounded-xl flex items-center justify-center shadow-md" data-api-unique-id="adminregisterview-r956cba331b8703aa-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    <div className="w-14 h-14" data-api-unique-id="adminregisterview-rf44c6ce3b119654f-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <EditableImg propKey="brand_logo" keywords="jacket potato logo minimalist" description="Food truck brand mascot or logo" className="w-full h-full object-contain" data-api-unique-id="adminregisterview-r3a95b79298226636-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                    </div>
                  </div>
                  <div className="space-y-2" data-api-unique-id="adminregisterview-rbe8419b4748682f2-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    <h2 className="text-2xl font-display font-bold leading-tight text-foreground" data-api-unique-id="adminregisterview-r3322eb0d61a641c3-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      Master Access Setup
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed" data-api-unique-id="adminregisterview-r834adf2344b0e70d-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      Initialize the core administrative layer for your Jacket Potato POS & CRM system.
                    </p>
                  </div>
                </div>

                <div className="space-y-4" data-api-unique-id="adminregisterview-r7c2aadfc94d170ac-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                  <div className="flex items-center gap-3 p-3 bg-card rounded-md border border-border/50 shadow-sm" data-api-unique-id="adminregisterview-rd74a69024ef4ef23-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    <div className="bg-accent rounded-full p-1.5" data-api-unique-id="adminregisterview-r6fab8b4367d38521-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <ShieldCheck className="w-4 h-4 text-accent-foreground" data-api-unique-id="adminregisterview-rd7c2a347e8a4be41-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                    </div>
                    <div className="text-xs" data-api-unique-id="adminregisterview-r68958159a4241017-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <p className="font-bold" data-api-unique-id="adminregisterview-r6a9a5c748d70f5f8-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">Enterprise Security</p>
                      <p className="text-muted-foreground" data-api-unique-id="adminregisterview-rddf101c116ff24e1-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">Full system privileges</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-semibold px-3 py-1 text-xs" data-api-unique-id="adminregisterview-r1511b779bf3656d1-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    SYSTEM TIER: ADMIN
                  </Badge>
                </div>
              </div>

              {/* Right Side: Registration Form */}
              <div className="flex-1 p-6 md:p-8" data-api-unique-id="adminregisterview-r71fbde3a75644b3f-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                <form onSubmit={handleSubmit} className="h-full flex flex-col" data-api-unique-id="adminregisterview-r4bf97ee79877d982-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                  <div className="mb-6" data-api-unique-id="adminregisterview-r30da72be27f62ce5-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    <h1 className="text-xl font-header font-semibold text-foreground flex items-center gap-2" data-api-unique-id="adminregisterview-r6e3af17f45a3c155-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      Admin Registration
                    </h1>
                    <p className="text-xs text-muted-foreground mt-1" data-api-unique-id="adminregisterview-r776e4c748406f0c1-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      Fill in the details to create your master account.
                    </p>
                  </div>

                  <fieldset disabled={isLoading} className="space-y-4 flex-1" data-api-unique-id="adminregisterview-r6537c9cda7a6253f-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    {/* User & Display Name Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-api-unique-id="adminregisterview-r3a2239d138d79f30-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <div className="space-y-1.5" data-api-unique-id="adminregisterview-r53f609d6e1af2786-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        <Label htmlFor="account" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="adminregisterview-r1e9750037070a7b1-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                          Username
                        </Label>
                        <Input id="account" type="text" placeholder="master_admin" className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md" value={formData.account} onChange={e => handleFormFieldChange('account', e.target.value)} required data-api-unique-id="adminregisterview-rbb4a39a551145217-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                      </div>
                      <div className="space-y-1.5" data-api-unique-id="adminregisterview-r36a3b2b8e4665e7d-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        <Label htmlFor="displayName" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="adminregisterview-rbd35bb43828f6cfd-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                          Display Name
                        </Label>
                        <Input id="displayName" type="text" placeholder="Alex Miller" className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md" value={formData.displayName} onChange={e => handleFormFieldChange('displayName', e.target.value)} required data-api-unique-id="adminregisterview-r8e8f947a733cf817-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5" data-api-unique-id="adminregisterview-r16e587d9bdffc6a2-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="adminregisterview-rc5969d8a0b6aa9af-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        Email Address
                      </Label>
                      <Input id="email" type="email" placeholder="admin@foodtruck.com" className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md" value={formData.email} onChange={e => handleFormFieldChange('email', e.target.value)} required data-api-unique-id="adminregisterview-rcb22b25ba52561c1-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                    </div>

                    {/* Phone & Password Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-api-unique-id="adminregisterview-ra9cc803129196b85-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <div className="space-y-1.5" data-api-unique-id="adminregisterview-r2ae123a0dba4e42a-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        <Label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="adminregisterview-rd5ab9918e5d3e624-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                          Phone (Optional)
                        </Label>
                        <Input id="phone" type="tel" placeholder="07700 900077" className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md" value={formData.phone ?? ''} onChange={e => handleFormFieldChange('phone', e.target.value)} data-api-unique-id="adminregisterview-rd6dfee8dba9eefbf-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                      </div>
                      <div className="space-y-1.5" data-api-unique-id="adminregisterview-r5e32b512cf0a0d60-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="adminregisterview-r7894f438972a147c-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                          Secure Password
                        </Label>
                        <Input id="password" type="password" placeholder="••••••••" className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md" value={formData.password} onChange={e => handleFormFieldChange('password', e.target.value)} required data-api-unique-id="adminregisterview-r1aaff6d0b18636bd-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                      </div>
                    </div>

                    <div className="pt-2" data-api-unique-id="adminregisterview-re4ab094ae6f266f2-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <p className="text-[10px] text-muted-foreground italic" data-api-unique-id="adminregisterview-r86799266b7c2833e-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        * This account will be granted permanent administrative privileges. Ensure password strength.
                      </p>
                    </div>
                  </fieldset>

                  <div className="mt-8 space-y-3" data-api-unique-id="adminregisterview-r33d40ea94d29feaa-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    <Button type="submit" disabled={isLoading} className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-bold text-base shadow-sm active:scale-[0.98]" data-api-unique-id="adminregisterview-r57dab5446ce8b232-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      {isLoading ? <span className="flex items-center gap-2" data-api-unique-id="adminregisterview-r1e7a42147fa5e4b5-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                          <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" data-api-unique-id="adminregisterview-r46052c7bf2b7c2e4-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                          Initialising...
                        </span> : 'Create Admin Account'}
                    </Button>
                    
                    <Button type="button" variant="ghost" onClick={handleReturnToLogin} disabled={isLoading} className="w-full h-10 text-muted-foreground hover:text-foreground hover:bg-muted/50 text-sm font-medium" data-api-unique-id="adminregisterview-rf12740730dcc5697-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <ChevronLeft className="w-4 h-4 mr-1" data-api-unique-id="adminregisterview-r03242f9f07ef4499-s886962248" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                      Already configured? Return to Login
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>;
};
export default AdminRegisterView;