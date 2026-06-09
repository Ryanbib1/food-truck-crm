'use client'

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
export const AdminRegisterView = ({ state, handlers }: Props) => {
  const { isLoading, formData } = state;
  const { handleFormFieldChange, handleSubmit, handleReturnToLogin } = handlers;

  return (
    <main className="min-h-screen w-full bg-background flex items-center justify-center overflow-hidden font-body text-foreground">
      {/* 
          Constraint: Only 1 Section, full-width background, 
          data-controller-name identifies the functional area.
      */}
      <section 
        data-controller-name="Admin Account Initialisation"
        className="w-full py-0"
      >
        <div className="container mx-auto px-8 flex justify-center items-center">
          <Card className="w-full max-w-3xl border-none shadow-lg bg-card overflow-hidden rounded-lg">
            {/* Split layout for a modern, compact registration experience */}
            <div className="flex flex-col md:flex-row h-full">
              
              {/* Left Side: Brand Visual & Context */}
              <div className="hidden md:flex md:w-5/12 bg-muted/50 p-8 flex-col justify-between relative border-r border-border">
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-primary rounded-xl flex items-center justify-center shadow-md">
                    <div className="w-14 h-14">
                      <EditableImg 
                        propKey="brand_logo"
                        keywords="jacket potato logo minimalist"
                        description="Food truck brand mascot or logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-display font-bold leading-tight text-foreground">
                      Master Access Setup
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Initialize the core administrative layer for your Jacket Potato POS & CRM system.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-card rounded-md border border-border/50 shadow-sm">
                    <div className="bg-accent rounded-full p-1.5">
                      <ShieldCheck className="w-4 h-4 text-accent-foreground" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold">Enterprise Security</p>
                      <p className="text-muted-foreground">Full system privileges</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-semibold px-3 py-1 text-xs">
                    SYSTEM TIER: ADMIN
                  </Badge>
                </div>
              </div>

              {/* Right Side: Registration Form */}
              <div className="flex-1 p-6 md:p-8">
                <form onSubmit={handleSubmit} className="h-full flex flex-col">
                  <div className="mb-6">
                    <h1 className="text-xl font-header font-semibold text-foreground flex items-center gap-2">
                      Admin Registration
                    </h1>
                    <p className="text-xs text-muted-foreground mt-1">
                      Fill in the details to create your master account.
                    </p>
                  </div>

                  <fieldset disabled={isLoading} className="space-y-4 flex-1">
                    {/* User & Display Name Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="account" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Username
                        </Label>
                        <Input
                          id="account"
                          type="text"
                          placeholder="master_admin"
                          className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md"
                          value={formData.account}
                          onChange={(e) => handleFormFieldChange('account', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="displayName" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Display Name
                        </Label>
                        <Input
                          id="displayName"
                          type="text"
                          placeholder="Alex Miller"
                          className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md"
                          value={formData.displayName}
                          onChange={(e) => handleFormFieldChange('displayName', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="admin@foodtruck.com"
                        className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md"
                        value={formData.email}
                        onChange={(e) => handleFormFieldChange('email', e.target.value)}
                        required
                      />
                    </div>

                    {/* Phone & Password Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Phone (Optional)
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="07700 900077"
                          className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md"
                          value={formData.phone ?? ''}
                          onChange={(e) => handleFormFieldChange('phone', e.target.value)}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Secure Password
                        </Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="••••••••"
                          className="h-10 px-3 bg-muted/30 border-border focus:ring-primary rounded-md"
                          value={formData.password}
                          onChange={(e) => handleFormFieldChange('password', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="text-[10px] text-muted-foreground italic">
                        * This account will be granted permanent administrative privileges. Ensure password strength.
                      </p>
                    </div>
                  </fieldset>

                  <div className="mt-8 space-y-3">
                    <Button 
                      type="submit" 
                      disabled={isLoading} 
                      className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-bold text-base shadow-sm active:scale-[0.98]"
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Initialising...
                        </span>
                      ) : 'Create Admin Account'}
                    </Button>
                    
                    <Button 
                      type="button" 
                      variant="ghost" 
                      onClick={handleReturnToLogin}
                      disabled={isLoading}
                      className="w-full h-10 text-muted-foreground hover:text-foreground hover:bg-muted/50 text-sm font-medium"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Already configured? Return to Login
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default AdminRegisterView;
