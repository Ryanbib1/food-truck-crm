'use client';

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { MobileButton } from '@/components/ui/mobileButton';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Search, UserPlus, Trash2, Check, Plus, Minus, Wallet, User, Star, ShoppingBag, AlertCircle, Sparkles } from 'lucide-react';
import EditableImg from '@/@base/EditableImg';
import type { AppNewOrderState, AppNewOrderHandlers } from '@/app/hooks/useAppNewOrder';
import type { PaymentMethodType } from '@/app/actions/AppNewOrder';
interface Props {
  state: AppNewOrderState;
  handlers: AppNewOrderHandlers;
}
export const AppNewOrderView = ({
  state,
  handlers
}: Props) => {
  if (state.isLoadingInitial) {
    return <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4" data-api-unique-id='appneworderview-rafffe1c8acff3a54-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        <div className="animate-pulse-glow w-16 h-16 bg-secondary rounded-full flex items-center justify-center" data-api-unique-id='appneworderview-r3565fc97f9e1fe4c-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <ShoppingBag className="text-primary size-8" strokeWidth={2.5} data-api-unique-id='appneworderview-r7eb4264fc271e9c0-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
        </div>
        <p className="text-body font-bold text-muted-foreground" data-api-unique-id='appneworderview-r37b2ad7f924f6d12-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Loading order session...</p>
      </div>;
  }
  const toppingGroups = state.toppings.reduce<Record<string, typeof state.toppings>>((groups, item) => {
    const key = item.isPremiumReward ? 'Premium Toppings' : 'Classic Toppings';
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {});
  return <div className="min-h-full bg-background font-body text-foreground pb-40 bg-[radial-gradient(circle_at_top,_rgba(255,184,77,0.12),_transparent_38%),linear-gradient(180deg,_rgba(255,248,240,0.96)_0%,_rgba(255,255,255,1)_38%)]" data-api-unique-id='appneworderview-r0c841582a184560c-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
      {/* 1. Page Header */}
      <header data-controller-name="Order Header" className="pt-10 pb-6 px-4 flex flex-col gap-3" data-api-unique-id='appneworderview-r9b5674f1fd47d5a8-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        <div className="flex items-center justify-between" data-api-unique-id='appneworderview-r73c3d671d3b8a94d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <h1 className="text-h2 text-foreground truncate" data-api-unique-id='appneworderview-r1fa1d1752d8d3904-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>New Order</h1>
          <MobileButton variant="ghost" size="sm" onClick={handlers.handleClearOrder} disabled={Object.keys(state.build).length === 0} className="text-destructive border-destructive/20 active:bg-destructive/10" data-api-unique-id='appneworderview-r855c782f025dc3cd-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
            <Trash2 className="size-4 mr-1.5" strokeWidth={2.5} data-api-unique-id='appneworderview-rd42171f1edb33840-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
            Clear
          </MobileButton>
        </div>
        {state.params.reorderFromOrderId && <div className="flex items-center" data-api-unique-id='appneworderview-r98e3a2472dba9cb7-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        <div className="flex items-center gap-2 flex-wrap" data-api-unique-id='appneworderview-r2a821bf55d532953-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <Badge className="rounded-full border-none bg-secondary text-secondary-foreground px-3 py-1 shadow-sm" data-api-unique-id='appneworderview-r71a23694b8681faf-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
            Warm kitchen flow
          </Badge>
          <span className="text-sm text-muted-foreground font-semibold" data-api-unique-id='appneworderview-r1b980c4707cb41dc-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Fast build flow aligned with the live dashboard visual language.</span>
        </div>

            <Badge variant="secondary" className="rounded-full px-3 py-1 bg-accent/20 text-accent-foreground border-none" data-api-unique-id='appneworderview-r471132d4aeaec241-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              <Star className="size-3 mr-1 fill-current" data-api-unique-id='appneworderview-r34d9441071ddb168-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
              Reordering #{state.params.reorderFromOrderId.slice(-6)}
            </Badge>
          </div>}
      </header>

      {/* 2. Customer Section */}
      <section data-controller-name="Customer Selection" className="px-4 mb-6" data-api-unique-id='appneworderview-rbe0f2dd8478e70ca-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        {!state.activeCustomer ? <div className="space-y-4" data-api-unique-id='appneworderview-ra7a2c3fe0897c8b3-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
            <div className="relative group" data-api-unique-id='appneworderview-re973c2ac6cdaabb1-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground pointer-events-none" strokeWidth={2.5} data-api-unique-id='appneworderview-r16ae04eee02b591a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
              <Input placeholder="Search by Name or Phone" value={state.searchKeyword} onChange={handlers.handleCustomerSearchChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} className="!pl-12 h-14 text-lg shadow-sm border-2 focus-visible:ring-primary" data-api-unique-id='appneworderview-rffacbd62ffa8ce5c-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
            </div>
            
            {state.searchResults.length > 0 && <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto no-scrollbar py-2" data-api-unique-id='appneworderview-r8e4fb52439de3d8c-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                {state.searchResults.map((c, index) => <Card key={c.id} className="gap-0 border-2 border-transparent active:border-primary transition-all overflow-hidden" onClick={() => handlers.handleSelectCustomer(c.id)} data-api-unique-id='appneworderview-r0e3ad32128b423fe-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                    <CardContent className="p-4 flex items-center gap-4" data-api-unique-id='appneworderview-r1c7266e214a682c8-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                      <div className="icon-pill size-12 shrink-0" data-api-unique-id='appneworderview-rbb42cf6003ff4715-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                        <User className="size-6" strokeWidth={2.5} data-api-unique-id='appneworderview-r2ac725b9d58999b1-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1' />
                      </div>
                      <div className="flex-1 min-w-0" data-api-unique-id='appneworderview-rc523cc304ef1c4fa-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                        <p className="text-base font-bold truncate" data-api-unique-id='appneworderview-rd2b81df50dc479ca-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>{c.name}</p>
                        <p className="text-sm text-muted-foreground truncate" data-api-unique-id='appneworderview-rb540f85eb56e7f23-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>{c.phone}</p>
                      </div>
                      <Badge variant="outline" className="rounded-full border-2 border-secondary text-secondary-foreground" data-api-unique-id='appneworderview-r09e8c142d0a53468-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                        {c.loyaltyPoints} Pts
                      </Badge>
                    </CardContent>
                  </Card>)}
              </div>}

            <Sheet open={state.isCreateDialogOpen} onOpenChange={handlers.setIsCreateDialogOpen} data-api-unique-id='appneworderview-re5f51897bdc82be3-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              <SheetTrigger asChild data-api-unique-id='appneworderview-r860ffb29042a1ad5-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <MobileButton className="w-full h-14 text-lg btn-secondary" data-api-unique-id='appneworderview-r88b3e98b8d53e5c8-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <UserPlus className="size-5 mr-2" strokeWidth={2.5} data-api-unique-id='appneworderview-r08d49656e6c7c653-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                  Add New Customer
                </MobileButton>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-[24px] h-[85vh] bg-popover border-t-2 border-border p-0 overflow-hidden flex flex-col" data-api-unique-id='appneworderview-re0bab937994502bb-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <SheetHeader className="p-6 border-b border-border" data-api-unique-id='appneworderview-rd990d48a583ab022-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <SheetTitle className="text-h3 text-left" data-api-unique-id='appneworderview-r377dc6f16ed65fdb-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Create Customer</SheetTitle>
                </SheetHeader>
                <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-5" data-api-unique-id='appneworderview-re8f48ee84263b402-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <div className="space-y-2" data-api-unique-id='appneworderview-r4ba48cfcdbac844a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    <label className="text-caption" data-api-unique-id='appneworderview-raf0f36e26273ddc4-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Full Name</label>
                    <Input placeholder="e.g. John Doe" value={state.newCustomerForm.name} onChange={e => handlers.handleNewCustomerChange('name', e.target.value)} className="h-12 border-2" data-api-unique-id='appneworderview-r9f1fc335e60e9f14-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='appneworderview-r0d6e33c4a13fbc26-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    <label className="text-caption" data-api-unique-id='appneworderview-r2be9ab4058a3e5ca-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Phone Number</label>
                    <Input placeholder="Digits only" value={state.newCustomerForm.phone} onChange={e => handlers.handleNewCustomerChange('phone', e.target.value)} className="h-12 border-2" data-api-unique-id='appneworderview-ra99546afa2c86cc9-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='appneworderview-rcbe8c7b9fbf39ae7-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    <label className="text-caption" data-api-unique-id='appneworderview-re166238449d5ecab-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Email (Optional)</label>
                    <Input placeholder="email@example.com" value={state.newCustomerForm.email} onChange={e => handlers.handleNewCustomerChange('email', e.target.value)} className="h-12 border-2" data-api-unique-id='appneworderview-r91e42ddb64ee1169-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='appneworderview-rde0590fe598baba3-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    <label className="text-caption" data-api-unique-id='appneworderview-r650316fe50b2d286-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Dietary Notes</label>
                    <Textarea placeholder="Any allergies or preferences?" value={state.newCustomerForm.dietaryNotesText} onChange={e => handlers.handleNewCustomerChange('dietaryNotesText', e.target.value)} className="rounded-2xl border-2 min-h-[100px]" data-api-unique-id='appneworderview-r6675d2f9cf459154-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='appneworderview-r3f97f6dd0ea9f5fa-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    <label className="text-caption" data-api-unique-id='appneworderview-r6bd3c7ee7cf056cc-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Tags</label>
                    <Input placeholder="VEGAN, DAIRY_FREE..." value={state.dietaryTagsInput} onChange={e => handlers.setDietaryTagsInput(e.target.value)} className="h-12 border-2" data-api-unique-id='appneworderview-r8ce410e8ef1901d8-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                  </div>
                </div>
                <div className="p-6 bg-card border-t border-border" data-api-unique-id='appneworderview-rc524983529f6e4aa-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <MobileButton onClick={handlers.handleSubmitNewCustomer} className="w-full h-14 btn-primary text-lg" data-api-unique-id='appneworderview-rd393ea5eca637491-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    Save & Select
                  </MobileButton>
                </div>
              </SheetContent>
            </Sheet>
          </div> : <Card className="gap-0 card-feature overflow-hidden relative" data-api-unique-id='appneworderview-r2da5fbe5589cdcc4-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
            <div className="absolute top-0 right-0 p-4" data-api-unique-id='appneworderview-rf5d21949e0880196-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              <MobileButton variant="ghost" size="sm" onClick={handlers.handleClearCustomer} className="h-8 rounded-full bg-background/50 text-muted-foreground border-none" data-api-unique-id='appneworderview-r7e88e3fec0887d0f-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                Change
              </MobileButton>
            </div>
            <CardContent className="p-5" data-api-unique-id='appneworderview-r1e408972cbe4c943-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              <div className="flex items-start gap-4 mb-4" data-api-unique-id='appneworderview-r749289008af65c37-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <div className="icon-pill size-14 shrink-0 bg-primary text-primary-foreground" data-api-unique-id='appneworderview-rf42f206815482057-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <User className="size-7" strokeWidth={2.5} data-api-unique-id='appneworderview-r0298caafebc624b7-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                </div>
                <div className="flex-1 min-w-0" data-api-unique-id='appneworderview-r1aee83f5cbc76f64-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <h3 className="text-h3 truncate leading-tight" data-api-unique-id='appneworderview-rafad9b99293b976a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>{state.activeCustomer.name}</h3>
                  <p className="text-body text-muted-foreground font-semibold" data-api-unique-id='appneworderview-rf7e227d72639bf7c-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>{state.activeCustomer.phone}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4" data-api-unique-id='appneworderview-r632a0d5c289938a7-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <Badge className="rounded-full bg-accent text-accent-foreground border-none px-3 py-1" data-api-unique-id='appneworderview-rc2a1f9a1b982ad8f-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  Visit {state.activeCustomer.visitCount + 1}
                </Badge>
                <Badge className="rounded-full bg-secondary text-secondary-foreground border-none px-3 py-1" data-api-unique-id='appneworderview-rb23f8cc67c271c18-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  {state.activeCustomer.loyaltyPoints} Points
                </Badge>
                {state.activeCustomer.paymentPreference && <Badge className="rounded-full bg-muted text-muted-foreground border-2 border-border px-3 py-1" data-api-unique-id='appneworderview-r24060083e16e9b3d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    Prefers {state.PAYMENT_METHOD_LABELS[state.activeCustomer.paymentPreference]}
                  </Badge>}
              </div>

              {state.activeCustomer.dietaryTags && state.activeCustomer.dietaryTags.length > 0 && <div className="flex flex-wrap gap-1.5 mb-3" data-api-unique-id='appneworderview-r0ead0cb6aee45f16-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  {state.activeCustomer.dietaryTags.map((tag, index) => <span key={tag} className="text-[10px] font-extrabold tracking-wider bg-destructive/10 text-destructive px-2 py-0.5 rounded-full uppercase" data-api-unique-id='appneworderview-rf398c3ab61c05304-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                      {tag}
                    </span>)}
                </div>}

              {state.activeCustomer.dietaryNotesText && <div className="bg-muted/50 p-3 rounded-xl border border-border/50" data-api-unique-id='appneworderview-re421cd1f111840d5-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <p className="text-sm text-muted-foreground line-clamp-2 italic" data-api-unique-id='appneworderview-r75d6d026d1d13200-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    <AlertCircle className="size-3 inline mr-1" data-api-unique-id='appneworderview-r715cde7fd4f306c8-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                    Notes: {state.activeCustomer.dietaryNotesText}
                  </p>
                </div>}
            </CardContent>
          </Card>}
      </section>

      {/* 3. Loyalty & Rewards Banner */}
      {state.activeCustomer?.isRewardAvailable && state.loyaltyProgram && <section data-controller-name="Loyalty Rewards" className="px-4 mb-6" data-api-unique-id='appneworderview-re61615e950654c8e-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <Card className="gap-0 border-2 border-accent bg-gradient-to-r from-accent/15 via-accent/5 to-secondary/20 overflow-hidden shadow-md" data-api-unique-id='appneworderview-rc09c4eef6ad3e701-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
            <CardContent className="p-5 flex items-center justify-between gap-4" data-api-unique-id='appneworderview-r0cf901b1739e8e59-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              <div className="flex items-center gap-3 flex-1 min-w-0" data-api-unique-id='appneworderview-r504f57091bcf06e9-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <div className="size-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground shrink-0 shadow-sm" data-api-unique-id='appneworderview-rdca4a4881b4705db-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <Star className="size-6 fill-current" data-api-unique-id='appneworderview-raef5f5e495e00c13-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                </div>
                <div className="flex-1 min-w-0" data-api-unique-id='appneworderview-r0b75d022f28e8257-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <div className="flex items-center gap-2 mb-1 flex-wrap" data-api-unique-id='appneworderview-r856a6d9398e3abdb-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                    <p className="text-sm font-extrabold text-accent-foreground uppercase tracking-tight" data-api-unique-id='appneworderview-r584b64a7d7c8aeb3-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Free Premium Topping Unlocked</p>
                    <Badge className="rounded-full bg-background/80 text-accent-foreground border-none px-2 py-0.5 text-[10px] font-black" data-api-unique-id='appneworderview-r1739bcf5dced3ed1-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>{state.activeCustomer.loyaltyPoints} pts</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground" data-api-unique-id='appneworderview-rde1358790c6ff73b-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>{state.loyaltyProgram.rewardDescription}</p>
                  <p className="text-xs font-bold text-muted-foreground mt-1" data-api-unique-id='appneworderview-r8509473732c80597-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Turn this on to deduct one premium topping automatically from the final total.</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0" data-api-unique-id='appneworderview-r70b82aaed8c4ea3a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='appneworderview-raf85fec6cdce725a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Redeem</span>
                <Switch checked={state.rewardApplied} onCheckedChange={handlers.setRewardApplied} className="data-[state=checked]:bg-primary" data-api-unique-id='appneworderview-r1917e8458125fd86-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
              </div>
            </CardContent>
            {state.rewardApplied && !state.orderSummary.hasPremiumForReward && <div className="bg-destructive/10 px-4 py-2 border-t border-destructive/20" data-api-unique-id='appneworderview-r98e72b6061a2d74d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <p className="text-xs font-bold text-destructive flex items-center" data-api-unique-id='appneworderview-rb962a0c7d1ea77ff-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <AlertCircle className="size-3 mr-1" data-api-unique-id='appneworderview-r2c2fa6942d218f02-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                  Select a premium topping to apply reward
                </p>
              </div>}
          </Card>
        </section>}

      {/* 4. Menu Section: Bases */}
      <section data-controller-name="Base Selection" className="mb-8" data-api-unique-id='appneworderview-r3139d23f341c07e9-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        <div className="px-4 mb-3 flex items-center justify-between" data-api-unique-id='appneworderview-r30482772bf17b41d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <h3 className="text-h3" data-api-unique-id='appneworderview-r4225472971d9cb73-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>1. Select Base</h3>
          <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black" data-api-unique-id='appneworderview-r5a250108a04ecc2d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>REQUIRED</Badge>
        </div>
        
        <div className="px-4 grid grid-cols-2 gap-3" data-api-unique-id='appneworderview-r0f5611e389912733-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          {state.bases.length === 0 ? <div className="col-span-2 py-8 text-center text-muted-foreground bg-muted/30 rounded-3xl border-2 border-dashed border-border" data-api-unique-id='appneworderview-r6f25030ad07a81be-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              No bases available.
            </div> : state.bases.map((item, index) => {
          const isSelected = (state.build[item.id] || 0) > 0;
          const isOOS = item.stockState === 'OUT_OF_STOCK';
          return <Card key={item.id} onClick={() => !isOOS && handlers.handleSetItemQuantity(item, isSelected ? -1 : 1)} className={`gap-0 overflow-hidden border-2 transition-all active:scale-95 ${isSelected ? 'border-primary bg-secondary/30' : 'border-transparent'} ${isOOS ? 'opacity-60 grayscale' : ''}`} data-api-unique-id='appneworderview-r8bdaedc10e09eea6-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                  <div className="aspect-square relative overflow-hidden bg-muted" data-api-unique-id='appneworderview-r0a8a5e34e0eb8f55-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                    <EditableImg propKey={`base-${item.id}`} keywords={`jacket potato ${item.name}`} className="w-full h-full object-cover" data-api-unique-id='appneworderview-r23217e12faa07aaa-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1' />
                    {isSelected && <div className="absolute inset-0 bg-primary/20 flex items-center justify-center" data-api-unique-id='appneworderview-r396d792db778d637-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                        <div className="bg-primary text-primary-foreground rounded-full p-1 shadow-glow animate-float-gentle" data-api-unique-id='appneworderview-r88882b7fe00bea99-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                          <Check className="size-6" strokeWidth={3} data-api-unique-id='appneworderview-r2617ca93a0281b50-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1' />
                        </div>
                      </div>}
                    {isOOS && <div className="absolute inset-0 bg-black/40 flex items-center justify-center" data-api-unique-id='appneworderview-rcfece01d7741e4cb-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                        <Badge variant="destructive" className="rounded-full px-2 py-0.5 uppercase text-[10px] font-black" data-api-unique-id='appneworderview-r80a67bcd8471f2e2-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                          {state.STOCK_STATE_LABELS[item.stockState]}
                        </Badge>
                      </div>}
                  </div>
                  <CardContent className="p-3" data-api-unique-id='appneworderview-r6190ea4c4464307e-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                    <p className="text-sm font-bold line-clamp-1" data-api-unique-id='appneworderview-r6f5e9b73ad31f0f7-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>{item.name}</p>
                    <p className="text-base font-black text-primary" data-api-unique-id='appneworderview-rea290c5da9f7826c-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>£{item.price.toFixed(2)}</p>
                  </CardContent>
                </Card>;
        })}
        </div>
      </section>

      {/* 5. Menu Section: Toppings */}
      <section data-controller-name="Toppings Selection" className="mb-8" data-api-unique-id='appneworderview-ra063db89a6daf6dd-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        <div className="px-4 mb-3" data-api-unique-id='appneworderview-rd265cf85ade35eba-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <h3 className="text-h3" data-api-unique-id='appneworderview-rf0785ed89806aff8-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>2. Add Toppings</h3>
        </div>
        
        <div className="px-4 space-y-4" data-api-unique-id='appneworderview-rfc3eefe14a745691-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          {state.toppings.length === 0 ? <div className="py-8 text-center text-muted-foreground bg-muted/30 rounded-3xl border-2 border-dashed border-border" data-api-unique-id='appneworderview-r97ff6625847c270d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              No toppings available.
            </div> : Object.entries(toppingGroups).map(([groupName, items], index) => <div key={groupName} className="space-y-3" data-api-unique-id='appneworderview-r993e143d3bd70b58-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                <div className="flex items-center justify-between gap-3 px-1" data-api-unique-id='appneworderview-r87c03a2ab164ae8e-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                  <div className="flex items-center gap-2" data-api-unique-id='appneworderview-rf8df0e46b60ddbaf-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                    <div className={`size-8 rounded-full flex items-center justify-center ${groupName === 'Premium Toppings' ? 'bg-accent/20 text-accent-foreground' : 'bg-secondary text-secondary-foreground'}`} data-api-unique-id='appneworderview-r213a195709241f19-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                      <Sparkles className="size-4" strokeWidth={2.5} data-api-unique-id='appneworderview-re57fa4dd8aee9177-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1' />
                    </div>
                    <div data-api-unique-id='appneworderview-r90dba6b8c253148f-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                      <p className="text-sm font-black tracking-tight" data-api-unique-id='appneworderview-r2b4a30360b1963ea-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>{groupName}</p>
                      <p className="text-[11px] text-muted-foreground font-semibold" data-api-unique-id='appneworderview-r79d835831a0f1775-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>{groupName === 'Premium Toppings' ? 'Eligible for reward redemption when available.' : 'Classic add-ons for every build.'}</p>
                    </div>
                  </div>
                  <Badge className="rounded-full bg-muted text-muted-foreground border-none px-3 py-1 text-[10px] font-black" data-api-unique-id='appneworderview-r005d87f111aabd10-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>{items.length} items</Badge>
                </div>

                <div className="space-y-3" data-api-unique-id='appneworderview-re3519731086df63f-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                  {items.map((item, index1) => {
              const qty = state.build[item.id] || 0;
              const isOOS = item.stockState === 'OUT_OF_STOCK';
              const isFreeInstance = state.rewardApplied && state.orderSummary.freeRewardItemId === item.id;
              return <Card key={item.id} className={`gap-0 border-2 transition-all overflow-hidden ${qty > 0 ? 'border-primary bg-primary/5 shadow-sm' : 'border-transparent bg-card/90'} ${isOOS ? 'opacity-75' : ''}`} data-api-unique-id='appneworderview-r01f26fb0fe218933-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                        <CardContent className="p-3 flex items-center gap-4 relative" data-api-unique-id='appneworderview-rb21472ae81b03234-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                          <div className="size-16 rounded-2xl overflow-hidden bg-muted shrink-0 border-2 border-border/20 relative" data-api-unique-id='appneworderview-rf522c9eb5ab46ea2-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                            <EditableImg propKey={`topping-${item.id}`} keywords={`${item.name} food topping`} className="w-full h-full object-cover" data-api-unique-id='appneworderview-reb892fea01ee13f0-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1' />
                            {isOOS && <div className="absolute inset-0 bg-black/45 flex items-center justify-center" data-api-unique-id='appneworderview-rf07b3fdff1163c2f-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                                <Badge variant="destructive" className="rounded-full px-2.5 py-1 uppercase text-[10px] font-black shadow-sm" data-api-unique-id='appneworderview-re3b83a99a0e9867a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                                  {state.STOCK_STATE_LABELS[item.stockState]}
                                </Badge>
                              </div>}
                          </div>
                          <div className="flex-1 min-w-0" data-api-unique-id='appneworderview-rcd519a9752d7e4b2-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                            <div className="flex flex-wrap items-center gap-1 mb-0.5" data-api-unique-id='appneworderview-r52ba459187b0dbc8-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                              <p className="text-base font-bold truncate" data-api-unique-id='appneworderview-r23834b58825cb4d5-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1' data-api-bind-info={`items-${index1}-name`} data-api-map-var-name='item'>{item.name}</p>
                              {item.isPremiumReward && <span className="text-[8px] font-black bg-accent/20 text-accent-foreground px-1.5 py-0.5 rounded uppercase" data-api-unique-id='appneworderview-rf927c5c0fe6d888e-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>PREMIUM</span>}
                              {isFreeInstance && <span className="text-[8px] font-black bg-primary text-primary-foreground px-1.5 py-0.5 rounded uppercase animate-pulse" data-api-unique-id='appneworderview-r55074b6b7b7164a1-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>FREE</span>}
                            </div>
                            <div className="flex items-center gap-2 flex-wrap" data-api-unique-id='appneworderview-rdee5d46fbb58051e-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                              <p className="text-sm font-extrabold text-primary" data-api-unique-id='appneworderview-rcc0eb5bba757a9f1-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>+£{item.price.toFixed(2)}</p>
                              <Badge variant="outline" className="rounded-full border-border text-muted-foreground px-2 py-0.5 text-[10px] font-black" data-api-unique-id='appneworderview-ra0420ac7dd7ea59b-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>Price tag</Badge>
                            </div>
                            {isOOS && <p className="text-[10px] font-bold text-destructive uppercase tracking-widest mt-1" data-api-unique-id='appneworderview-r1fdaec8b419a099d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                                Temporarily unavailable
                              </p>}
                          </div>
                          
                          <div className="flex items-center bg-muted rounded-full p-1 border-2 border-border shadow-inner shrink-0" data-api-unique-id='appneworderview-rd042084680bcfa52-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                            <MobileButton disabled={isOOS || qty <= 0} onClick={() => handlers.handleSetItemQuantity(item, -1)} variant="ghost" className="size-10 p-0 rounded-full bg-background active:bg-secondary border-none shadow-sm disabled:opacity-50" data-api-unique-id='appneworderview-r2b39d31b727fba43-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                              <Minus className="size-4" strokeWidth={3} data-api-unique-id='appneworderview-r1f9341c1038c7485-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1' />
                            </MobileButton>
                            <span className="w-8 text-center font-black text-lg" data-api-unique-id='appneworderview-r7c2e18446fff1b0c-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>{qty}</span>
                            <MobileButton disabled={isOOS} onClick={() => handlers.handleSetItemQuantity(item, 1)} variant="ghost" className="size-10 p-0 rounded-full bg-primary text-primary-foreground active:bg-primary-active border-none shadow-glow disabled:opacity-50" data-api-unique-id='appneworderview-r15cac9d72917acbc-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                              <Plus className="size-4" strokeWidth={3} data-api-unique-id='appneworderview-r554f9fd13367a2f1-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1' />
                            </MobileButton>
                          </div>
                        </CardContent>
                      </Card>;
            })}
                </div>
              </div>)}
        </div>
      </section>

      {/* 6. Order Summary */}
      <section data-controller-name="Order Summary" className="px-4 mb-8" data-api-unique-id='appneworderview-rbbe896ba0831c046-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        <div className="mb-3" data-api-unique-id='appneworderview-r6c9a61ad1da05748-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <h3 className="text-h3" data-api-unique-id='appneworderview-rac06da5df43c7e1d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>3. Build Summary</h3>
        </div>
        
        <Card className="gap-0 border-2 border-border bg-card shadow-sm" data-api-unique-id='appneworderview-rd664b9f66015f251-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <CardContent className="p-5" data-api-unique-id='appneworderview-r095d1157b298719a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
            {state.orderSummary.lines.length === 0 ? <div className="flex flex-col items-center py-6 text-muted-foreground italic" data-api-unique-id='appneworderview-r7348dcf9a1955ccf-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <ShoppingBag className="size-8 mb-2 opacity-20" data-api-unique-id='appneworderview-rf4b0384980c601bf-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                <p className="text-sm" data-api-unique-id='appneworderview-r6213467799ba8f50-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Your potato is currently empty</p>
              </div> : <div className="space-y-3 mb-6" data-api-unique-id='appneworderview-r2471ce24a367fe2f-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                {state.orderSummary.lines.map((line, index) => <div key={line.id} className="flex justify-between items-start gap-4" data-api-unique-id='appneworderview-reeb3f243d1fd0213-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                    <div className="flex-1 min-w-0" data-api-unique-id='appneworderview-r4d323ed0d2c54ab8-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                      <p className="text-sm font-bold truncate" data-api-unique-id='appneworderview-rdefe4d957c209eff-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>{line.name}</p>
                      <p className="text-xs text-muted-foreground font-semibold" data-api-unique-id='appneworderview-r4066be4cdc152826-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>Qty: {line.qty}</p>
                    </div>
                    <p className="text-sm font-black whitespace-nowrap" data-api-unique-id='appneworderview-ra5ecb661afef5465-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>£{(line.price * line.qty).toFixed(2)}</p>
                  </div>)}
              </div>}
            
            <div className="divider mb-4" data-api-unique-id='appneworderview-rb9f7129ea6296f97-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
            
            <div className="space-y-2" data-api-unique-id='appneworderview-r492adb243a147865-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              <div className="flex justify-between items-center" data-api-unique-id='appneworderview-r8c39f4c46b1c17e5-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <span className="text-sm text-muted-foreground font-bold uppercase tracking-wider" data-api-unique-id='appneworderview-r0e6129fadb6f611d-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Subtotal</span>
                <span className="text-sm font-bold" data-api-unique-id='appneworderview-r7684d92fd67a3c53-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>£{state.orderSummary.subtotal.toFixed(2)}</span>
              </div>
              
              {state.orderSummary.discount > 0 && <div className="flex justify-between items-center text-primary" data-api-unique-id='appneworderview-r0662138043323405-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                  <span className="text-sm font-bold uppercase tracking-wider" data-api-unique-id='appneworderview-r9ec964f13a437d59-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Reward Applied</span>
                  <span className="text-sm font-black" data-api-unique-id='appneworderview-r5989979ed22788f0-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>-£{state.orderSummary.discount.toFixed(2)}</span>
                </div>}
              
              <div className="flex justify-between items-center pt-2" data-api-unique-id='appneworderview-re02d0bf780b12f10-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <span className="text-lg font-black uppercase tracking-tight" data-api-unique-id='appneworderview-ra4186235957f31c6-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Total</span>
                <span className="text-2xl font-black text-foreground" data-api-unique-id='appneworderview-r4f3c0a086c0faef0-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>£{state.orderSummary.total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 7. Payment Method Section */}
      <section data-controller-name="Payment Method" className="px-4 mb-10" data-api-unique-id='appneworderview-rd4a127ade9ad1243-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        <div className="mb-3 flex items-center gap-2" data-api-unique-id='appneworderview-rcaafb081d78ce57a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          <Wallet className="size-5 text-primary" strokeWidth={2.5} data-api-unique-id='appneworderview-rb9aed5b79db3528a-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
          <h3 className="text-h3" data-api-unique-id='appneworderview-ra5506df00044f4ff-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>4. Payment Method</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-3" data-api-unique-id='appneworderview-r7225c7875be325a7-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          {(['CASH', 'CREDIT_CARD', 'ZELLE'] as PaymentMethodType[]).map((method, index) => {
          const isActive = state.paymentMethod === method;
          return <MobileButton key={method} variant={isActive ? "default" : "outline"} onClick={() => handlers.setPaymentMethod(method)} className={`h-20 flex-col gap-1 rounded-3xl border-2 transition-all ${isActive ? 'btn-primary shadow-glow' : 'border-border bg-background text-muted-foreground active:bg-secondary/20'}`} data-api-unique-id='appneworderview-r8a22761e47a5fb70-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                <span className="text-[10px] font-black uppercase tracking-wider leading-none" data-api-unique-id='appneworderview-r3639a5060a99952b-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                  {state.PAYMENT_METHOD_LABELS[method].split(' ')[0]}
                </span>
                <span className="text-xs font-bold leading-tight" data-api-unique-id='appneworderview-raafb3718e7b016d2-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' data-api-in-loop='1'>
                  {state.PAYMENT_METHOD_LABELS[method].split(' ').slice(1).join(' ') || state.PAYMENT_METHOD_LABELS[method]}
                </span>
              </MobileButton>;
        })}
        </div>
      </section>

      {/* 8. Checkout Footer */}
      <footer data-controller-name="Checkout Action" className="!fixed bottom-24 left-0 right-0 px-4 py-4 bg-background/95 border-t border-border shadow-2xl z-50" data-api-unique-id='appneworderview-rfcc0bddee6c93893-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
        <div className="max-w-md mx-auto space-y-3" data-api-unique-id='appneworderview-r01e347825712bf32-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
          {!state.canPlaceOrder && <div className="bg-destructive/10 p-3 rounded-2xl flex items-start gap-2 border border-destructive/20" data-api-unique-id='appneworderview-re5f14fcd60235188-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
              <AlertCircle className="size-4 text-destructive shrink-0 mt-0.5" data-api-unique-id='appneworderview-rd63f3a88f622238b-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
              <p className="text-xs font-bold text-destructive leading-relaxed" data-api-unique-id='appneworderview-r5965c7cb68c5ae3f-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                {state.orderSummary.baseCount !== 1 && "Select exactly one Base. "}
                {state.paymentMethod === null && "Select a Payment Method. "}
                {state.rewardApplied && !state.orderSummary.hasPremiumForReward && "Select a premium topping for reward."}
              </p>
            </div>}
          
          <MobileButton disabled={!state.canPlaceOrder || state.isPlacingOrder} onClick={handlers.handlePlaceOrder} className="w-full h-16 text-xl btn-primary shadow-glow active:scale-95 transition-transform" data-api-unique-id='appneworderview-r589043730b9df892-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
            {state.isPlacingOrder ? <div className="flex items-center gap-2" data-api-unique-id='appneworderview-r24edb39552cf3be6-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <div className="size-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" data-api-unique-id='appneworderview-r2502182c6c49f5e5-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView' />
                <span data-api-unique-id='appneworderview-re51055837bda18a4-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Placing Order...</span>
              </div> : <div className="flex items-center justify-between w-full px-2" data-api-unique-id='appneworderview-r7c6158b4e578fe5e-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>
                <span className="font-black" data-api-unique-id='appneworderview-r0eeef8d7995df27f-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>Place Order</span>
                <span className="bg-primary-active px-3 py-1 rounded-full text-base" data-api-unique-id='appneworderview-r8eaef7b63413c17b-s174322753' data-api-unique-page-name='src/app/components/AppNewOrderView'>£{state.orderSummary.total.toFixed(2)}</span>
              </div>}
          </MobileButton>
        </div>
      </footer>
    </div>;
};