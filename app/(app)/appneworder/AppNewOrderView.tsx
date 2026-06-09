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
    return <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="animate-pulse-glow w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
          <ShoppingBag className="text-primary size-8" strokeWidth={2.5} />
        </div>
        <p className="text-body font-bold text-muted-foreground">Loading order session...</p>
      </div>;
  }
  const toppingGroups = state.toppings.reduce<Record<string, typeof state.toppings>>((groups, item) => {
    const key = item.isPremiumReward ? 'Premium Toppings' : 'Classic Toppings';
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {});

  return <div className="min-h-full bg-background font-body text-foreground pb-40 bg-[radial-gradient(circle_at_top,_rgba(255,184,77,0.12),_transparent_38%),linear-gradient(180deg,_rgba(255,248,240,0.96)_0%,_rgba(255,255,255,1)_38%)]">
      {/* 1. Page Header */}
      <header data-controller-name="Order Header" className="pt-10 pb-6 px-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h1 className="text-h2 text-foreground truncate">New Order</h1>
          <MobileButton variant="ghost" size="sm" onClick={handlers.handleClearOrder} disabled={Object.keys(state.build).length === 0} className="text-destructive border-destructive/20 active:bg-destructive/10">
            <Trash2 className="size-4 mr-1.5" strokeWidth={2.5} />
            Clear
          </MobileButton>
        </div>
        {state.params.reorderFromOrderId && <div className="flex items-center">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className="rounded-full border-none bg-secondary text-secondary-foreground px-3 py-1 shadow-sm">
            Warm kitchen flow
          </Badge>
          <span className="text-sm text-muted-foreground font-semibold">Fast build flow aligned with the live dashboard visual language.</span>
        </div>

            <Badge variant="secondary" className="rounded-full px-3 py-1 bg-accent/20 text-accent-foreground border-none">
              <Star className="size-3 mr-1 fill-current" />
              Reordering #{state.params.reorderFromOrderId.slice(-6)}
            </Badge>
          </div>}
      </header>

      {/* 2. Customer Section */}
      <section data-controller-name="Customer Selection" className="px-4 mb-6">
        {!state.activeCustomer ? <div className="space-y-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground pointer-events-none" strokeWidth={2.5} />
              <Input placeholder="Search by Name or Phone" value={state.searchKeyword} onChange={handlers.handleCustomerSearchChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} className="!pl-12 h-14 text-lg shadow-sm border-2 focus-visible:ring-primary" />
            </div>
            
            {state.searchResults.length > 0 && <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto no-scrollbar py-2">
                {state.searchResults.map((c, index) => <Card key={c.id} className="gap-0 border-2 border-transparent active:border-primary transition-all overflow-hidden" onClick={() => handlers.handleSelectCustomer(c.id)}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="icon-pill size-12 shrink-0">
                        <User className="size-6" strokeWidth={2.5} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-bold truncate">{c.name}</p>
                        <p className="text-sm text-muted-foreground truncate">{c.phone}</p>
                      </div>
                      <Badge variant="outline" className="rounded-full border-2 border-secondary text-secondary-foreground">
                        {c.loyaltyPoints} Pts
                      </Badge>
                    </CardContent>
                  </Card>)}
              </div>}

            <Sheet open={state.isCreateDialogOpen} onOpenChange={handlers.setIsCreateDialogOpen}>
              <SheetTrigger asChild>
                <MobileButton className="w-full h-14 text-lg btn-secondary">
                  <UserPlus className="size-5 mr-2" strokeWidth={2.5} />
                  Add New Customer
                </MobileButton>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-[24px] h-[85vh] bg-popover border-t-2 border-border p-0 overflow-hidden flex flex-col">
                <SheetHeader className="p-6 border-b border-border">
                  <SheetTitle className="text-h3 text-left">Create Customer</SheetTitle>
                </SheetHeader>
                <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-5">
                  <div className="space-y-2">
                    <label className="text-caption">Full Name</label>
                    <Input placeholder="e.g. John Doe" value={state.newCustomerForm.name} onChange={e => handlers.handleNewCustomerChange('name', e.target.value)} className="h-12 border-2" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-caption">Phone Number</label>
                    <Input placeholder="Digits only" value={state.newCustomerForm.phone} onChange={e => handlers.handleNewCustomerChange('phone', e.target.value)} className="h-12 border-2" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-caption">Email (Optional)</label>
                    <Input placeholder="email@example.com" value={state.newCustomerForm.email} onChange={e => handlers.handleNewCustomerChange('email', e.target.value)} className="h-12 border-2" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-caption">Dietary Notes</label>
                    <Textarea placeholder="Any allergies or preferences?" value={state.newCustomerForm.dietaryNotesText} onChange={e => handlers.handleNewCustomerChange('dietaryNotesText', e.target.value)} className="rounded-2xl border-2 min-h-[100px]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-caption">Tags</label>
                    <Input placeholder="VEGAN, DAIRY_FREE..." value={state.dietaryTagsInput} onChange={e => handlers.setDietaryTagsInput(e.target.value)} className="h-12 border-2" />
                  </div>
                </div>
                <div className="p-6 bg-card border-t border-border">
                  <MobileButton onClick={handlers.handleSubmitNewCustomer} className="w-full h-14 btn-primary text-lg">
                    Save & Select
                  </MobileButton>
                </div>
              </SheetContent>
            </Sheet>
          </div> : <Card className="gap-0 card-feature overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4">
              <MobileButton variant="ghost" size="sm" onClick={handlers.handleClearCustomer} className="h-8 rounded-full bg-background/50 text-muted-foreground border-none">
                Change
              </MobileButton>
            </div>
            <CardContent className="p-5">
              <div className="flex items-start gap-4 mb-4">
                <div className="icon-pill size-14 shrink-0 bg-primary text-primary-foreground">
                  <User className="size-7" strokeWidth={2.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-h3 truncate leading-tight">{state.activeCustomer.name}</h3>
                  <p className="text-body text-muted-foreground font-semibold">{state.activeCustomer.phone}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="rounded-full bg-accent text-accent-foreground border-none px-3 py-1">
                  Visit {state.activeCustomer.visitCount + 1}
                </Badge>
                <Badge className="rounded-full bg-secondary text-secondary-foreground border-none px-3 py-1">
                  {state.activeCustomer.loyaltyPoints} Points
                </Badge>
                {state.activeCustomer.paymentPreference && <Badge className="rounded-full bg-muted text-muted-foreground border-2 border-border px-3 py-1">
                    Prefers {state.PAYMENT_METHOD_LABELS[state.activeCustomer.paymentPreference]}
                  </Badge>}
              </div>

              {state.activeCustomer.dietaryTags && state.activeCustomer.dietaryTags.length > 0 && <div className="flex flex-wrap gap-1.5 mb-3">
                  {state.activeCustomer.dietaryTags.map((tag, index) => <span key={tag} className="text-[10px] font-extrabold tracking-wider bg-destructive/10 text-destructive px-2 py-0.5 rounded-full uppercase">
                      {tag}
                    </span>)}
                </div>}

              {state.activeCustomer.dietaryNotesText && <div className="bg-muted/50 p-3 rounded-xl border border-border/50">
                  <p className="text-sm text-muted-foreground line-clamp-2 italic">
                    <AlertCircle className="size-3 inline mr-1" />
                    Notes: {state.activeCustomer.dietaryNotesText}
                  </p>
                </div>}
            </CardContent>
          </Card>}
      </section>

      {/* 3. Loyalty & Rewards Banner */}
      {state.activeCustomer?.isRewardAvailable && state.loyaltyProgram && <section data-controller-name="Loyalty Rewards" className="px-4 mb-6">
          <Card className="gap-0 border-2 border-accent bg-gradient-to-r from-accent/15 via-accent/5 to-secondary/20 overflow-hidden shadow-md">
            <CardContent className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="size-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground shrink-0 shadow-sm">
                  <Star className="size-6 fill-current" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <p className="text-sm font-extrabold text-accent-foreground uppercase tracking-tight">Free Premium Topping Unlocked</p>
                    <Badge className="rounded-full bg-background/80 text-accent-foreground border-none px-2 py-0.5 text-[10px] font-black">{state.activeCustomer.loyaltyPoints} pts</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{state.loyaltyProgram.rewardDescription}</p>
                  <p className="text-xs font-bold text-muted-foreground mt-1">Turn this on to deduct one premium topping automatically from the final total.</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Redeem</span>
                <Switch checked={state.rewardApplied} onCheckedChange={handlers.setRewardApplied} className="data-[state=checked]:bg-primary" />
              </div>
            </CardContent>
            {state.rewardApplied && !state.orderSummary.hasPremiumForReward && <div className="bg-destructive/10 px-4 py-2 border-t border-destructive/20">
                <p className="text-xs font-bold text-destructive flex items-center">
                  <AlertCircle className="size-3 mr-1" />
                  Select a premium topping to apply reward
                </p>
              </div>}
          </Card>
        </section>}

      {/* 4. Menu Section: Bases */}
      <section data-controller-name="Base Selection" className="mb-8">
        <div className="px-4 mb-3 flex items-center justify-between">
          <h3 className="text-h3">1. Select Base</h3>
          <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black">REQUIRED</Badge>
        </div>
        
        <div className="px-4 grid grid-cols-2 gap-3">
          {state.bases.length === 0 ? <div className="col-span-2 py-8 text-center text-muted-foreground bg-muted/30 rounded-3xl border-2 border-dashed border-border">
              No bases available.
            </div> : state.bases.map((item, index) => {
          const isSelected = (state.build[item.id] || 0) > 0;
          const isOOS = item.stockState === 'OUT_OF_STOCK';
          return <Card key={item.id} onClick={() => !isOOS && handlers.handleSetItemQuantity(item, isSelected ? -1 : 1)} className={`gap-0 overflow-hidden border-2 transition-all active:scale-95 ${isSelected ? 'border-primary bg-secondary/30' : 'border-transparent'} ${isOOS ? 'opacity-60 grayscale' : ''}`}>
                  <div className="aspect-square relative overflow-hidden bg-muted">
                    <EditableImg propKey={`base-${item.id}`} keywords={`jacket potato ${item.name}`} className="w-full h-full object-cover" />
                    {isSelected && <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <div className="bg-primary text-primary-foreground rounded-full p-1 shadow-glow animate-float-gentle">
                          <Check className="size-6" strokeWidth={3} />
                        </div>
                      </div>}
                    {isOOS && <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Badge variant="destructive" className="rounded-full px-2 py-0.5 uppercase text-[10px] font-black">
                          {state.STOCK_STATE_LABELS[item.stockState]}
                        </Badge>
                      </div>}
                  </div>
                  <CardContent className="p-3">
                    <p className="text-sm font-bold line-clamp-1">{item.name}</p>
                    <p className="text-base font-black text-primary">£{item.price.toFixed(2)}</p>
                  </CardContent>
                </Card>;
        })}
        </div>
      </section>

      {/* 5. Menu Section: Toppings */}
      <section data-controller-name="Toppings Selection" className="mb-8">
        <div className="px-4 mb-3">
          <h3 className="text-h3">2. Add Toppings</h3>
        </div>
        
        <div className="px-4 space-y-4">
          {state.toppings.length === 0 ? <div className="py-8 text-center text-muted-foreground bg-muted/30 rounded-3xl border-2 border-dashed border-border">
              No toppings available.
            </div> : Object.entries(toppingGroups).map(([groupName, items]) => <div key={groupName} className="space-y-3">
                <div className="flex items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-2">
                    <div className={`size-8 rounded-full flex items-center justify-center ${groupName === 'Premium Toppings' ? 'bg-accent/20 text-accent-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                      <Sparkles className="size-4" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-sm font-black tracking-tight">{groupName}</p>
                      <p className="text-[11px] text-muted-foreground font-semibold">{groupName === 'Premium Toppings' ? 'Eligible for reward redemption when available.' : 'Classic add-ons for every build.'}</p>
                    </div>
                  </div>
                  <Badge className="rounded-full bg-muted text-muted-foreground border-none px-3 py-1 text-[10px] font-black">{items.length} items</Badge>
                </div>

                <div className="space-y-3">
                  {items.map((item, index) => {
              const qty = state.build[item.id] || 0;
              const isOOS = item.stockState === 'OUT_OF_STOCK';
              const isFreeInstance = state.rewardApplied && state.orderSummary.freeRewardItemId === item.id;
              return <Card key={item.id} className={`gap-0 border-2 transition-all overflow-hidden ${qty > 0 ? 'border-primary bg-primary/5 shadow-sm' : 'border-transparent bg-card/90'} ${isOOS ? 'opacity-75' : ''}`}>
                        <CardContent className="p-3 flex items-center gap-4 relative">
                          <div className="size-16 rounded-2xl overflow-hidden bg-muted shrink-0 border-2 border-border/20 relative">
                            <EditableImg propKey={`topping-${item.id}`} keywords={`${item.name} food topping`} className="w-full h-full object-cover" />
                            {isOOS && <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                                <Badge variant="destructive" className="rounded-full px-2.5 py-1 uppercase text-[10px] font-black shadow-sm">
                                  {state.STOCK_STATE_LABELS[item.stockState]}
                                </Badge>
                              </div>}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-1 mb-0.5">
                              <p className="text-base font-bold truncate">{item.name}</p>
                              {item.isPremiumReward && <span className="text-[8px] font-black bg-accent/20 text-accent-foreground px-1.5 py-0.5 rounded uppercase">PREMIUM</span>}
                              {isFreeInstance && <span className="text-[8px] font-black bg-primary text-primary-foreground px-1.5 py-0.5 rounded uppercase animate-pulse">FREE</span>}
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="text-sm font-extrabold text-primary">+£{item.price.toFixed(2)}</p>
                              <Badge variant="outline" className="rounded-full border-border text-muted-foreground px-2 py-0.5 text-[10px] font-black">Price tag</Badge>
                            </div>
                            {isOOS && <p className="text-[10px] font-bold text-destructive uppercase tracking-widest mt-1">
                                Temporarily unavailable
                              </p>}
                          </div>
                          
                          <div className="flex items-center bg-muted rounded-full p-1 border-2 border-border shadow-inner shrink-0">
                            <MobileButton disabled={isOOS || qty <= 0} onClick={() => handlers.handleSetItemQuantity(item, -1)} variant="ghost" className="size-10 p-0 rounded-full bg-background active:bg-secondary border-none shadow-sm disabled:opacity-50">
                              <Minus className="size-4" strokeWidth={3} />
                            </MobileButton>
                            <span className="w-8 text-center font-black text-lg">{qty}</span>
                            <MobileButton disabled={isOOS} onClick={() => handlers.handleSetItemQuantity(item, 1)} variant="ghost" className="size-10 p-0 rounded-full bg-primary text-primary-foreground active:bg-primary-active border-none shadow-glow disabled:opacity-50">
                              <Plus className="size-4" strokeWidth={3} />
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
      <section data-controller-name="Order Summary" className="px-4 mb-8">
        <div className="mb-3">
          <h3 className="text-h3">3. Build Summary</h3>
        </div>
        
        <Card className="gap-0 border-2 border-border bg-card shadow-sm">
          <CardContent className="p-5">
            {state.orderSummary.lines.length === 0 ? <div className="flex flex-col items-center py-6 text-muted-foreground italic">
                <ShoppingBag className="size-8 mb-2 opacity-20" />
                <p className="text-sm">Your potato is currently empty</p>
              </div> : <div className="space-y-3 mb-6">
                {state.orderSummary.lines.map((line, index) => <div key={line.id} className="flex justify-between items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{line.name}</p>
                      <p className="text-xs text-muted-foreground font-semibold">Qty: {line.qty}</p>
                    </div>
                    <p className="text-sm font-black whitespace-nowrap">£{(line.price * line.qty).toFixed(2)}</p>
                  </div>)}
              </div>}
            
            <div className="divider mb-4" />
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground font-bold uppercase tracking-wider">Subtotal</span>
                <span className="text-sm font-bold">£{state.orderSummary.subtotal.toFixed(2)}</span>
              </div>
              
              {state.orderSummary.discount > 0 && <div className="flex justify-between items-center text-primary">
                  <span className="text-sm font-bold uppercase tracking-wider">Reward Applied</span>
                  <span className="text-sm font-black">-£{state.orderSummary.discount.toFixed(2)}</span>
                </div>}
              
              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-black uppercase tracking-tight">Total</span>
                <span className="text-2xl font-black text-foreground">£{state.orderSummary.total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 7. Payment Method Section */}
      <section data-controller-name="Payment Method" className="px-4 mb-10">
        <div className="mb-3 flex items-center gap-2">
          <Wallet className="size-5 text-primary" strokeWidth={2.5} />
          <h3 className="text-h3">4. Payment Method</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {(['CASH', 'CREDIT_CARD', 'ZELLE'] as PaymentMethodType[]).map((method, index) => {
          const isActive = state.paymentMethod === method;
          return <MobileButton key={method} variant={isActive ? "default" : "outline"} onClick={() => handlers.setPaymentMethod(method)} className={`h-20 flex-col gap-1 rounded-3xl border-2 transition-all ${isActive ? 'btn-primary shadow-glow' : 'border-border bg-background text-muted-foreground active:bg-secondary/20'}`}>
                <span className="text-[10px] font-black uppercase tracking-wider leading-none">
                  {state.PAYMENT_METHOD_LABELS[method].split(' ')[0]}
                </span>
                <span className="text-xs font-bold leading-tight">
                  {state.PAYMENT_METHOD_LABELS[method].split(' ').slice(1).join(' ') || state.PAYMENT_METHOD_LABELS[method]}
                </span>
              </MobileButton>;
        })}
        </div>
      </section>

      {/* 8. Checkout Footer */}
      <footer data-controller-name="Checkout Action" className="!fixed bottom-24 left-0 right-0 px-4 py-4 bg-background/95 border-t border-border shadow-2xl z-50">
        <div className="max-w-md mx-auto space-y-3">
          {!state.canPlaceOrder && <div className="bg-destructive/10 p-3 rounded-2xl flex items-start gap-2 border border-destructive/20">
              <AlertCircle className="size-4 text-destructive shrink-0 mt-0.5" />
              <p className="text-xs font-bold text-destructive leading-relaxed">
                {state.orderSummary.baseCount !== 1 && "Select exactly one Base. "}
                {state.paymentMethod === null && "Select a Payment Method. "}
                {state.rewardApplied && !state.orderSummary.hasPremiumForReward && "Select a premium topping for reward."}
              </p>
            </div>}
          
          <MobileButton disabled={!state.canPlaceOrder || state.isPlacingOrder} onClick={handlers.handlePlaceOrder} className="w-full h-16 text-xl btn-primary shadow-glow active:scale-95 transition-transform">
            {state.isPlacingOrder ? <div className="flex items-center gap-2">
                <div className="size-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                <span>Placing Order...</span>
              </div> : <div className="flex items-center justify-between w-full px-2">
                <span className="font-black">Place Order</span>
                <span className="bg-primary-active px-3 py-1 rounded-full text-base">£{state.orderSummary.total.toFixed(2)}</span>
              </div>}
          </MobileButton>
        </div>
      </footer>
    </div>;
};
