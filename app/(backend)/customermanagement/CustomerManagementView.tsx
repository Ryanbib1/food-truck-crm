'use client'

import React from 'react';
import { 
  Users, 
  Plus, 
  ChevronLeft, 
  Search, 
  Filter, 
  Trash2, 
  Edit3, 
  Phone, 
  Mail, 
  Wallet, 
  History, 
  Star,
  AlertTriangle,
  RefreshCcw,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

import type { CustomerManagementState, CustomerManagementHandlers } from '@/backend/hooks/useCustomerManagement';

const PAYMENT_METHOD_LABELS = {
  CASH: 'Cash',
  CREDIT_CARD: 'Credit Card',
  ZELLE: 'Zelle'
};

const DIETARY_TAG_OPTIONS = [
  'DAIRY_FREE',
  'CLEAN_INGREDIENTS_ONLY',
  'EXTRA_BUTTER',
  'VEGAN',
  'GLUTEN_FREE',
  'NUT_FREE'
];

interface Props {
  state: CustomerManagementState;
  handlers: CustomerManagementHandlers;
}

export const CustomerManagementView = ({ state, handlers }: Props) => {
  const { 
    filterState, 
    loading, 
    data, 
    pagination, 
    total, 
    totalPages, 
    modalState, 
    formData, 
    submitting 
  } = state;

  const {
    handleFilterChange,
    applyFilters,
    clearFilters,
    openAddModal,
    openEditModal,
    openDeleteModal,
    closeModal,
    handleFormChange,
    handleSaveCustomer,
    handleDeleteConfirm,
    setPage,
    navigateToDashboard
  } = handlers;

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* --- Header Section --- */}
      <section className="w-full bg-card border-b shadow-sm" data-controller-name="Header Section">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer" onClick={navigateToDashboard}>
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Admin Dashboard</span>
              </div>
              <h1 className="text-3xl font-bold font-display tracking-tight flex items-center gap-3">
                <Users className="w-8 h-8 text-primary" />
                Customer Management
              </h1>
            </div>
            <Button 
              size="lg" 
              onClick={openAddModal} 
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 h-12 shadow-md transition-all active:scale-95 font-header font-bold"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add New Customer
            </Button>
          </div>
        </div>
      </section>

      {/* --- Filter & Search Toolbar --- */}
      <section className="w-full" data-controller-name="Filter Toolbar">
        <div className="container mx-auto px-8 py-6">
          <Card className="border-none shadow-sm bg-muted/40">
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4 items-end">
                {/* Search */}
                <div className="flex-1 min-w-[280px] space-y-1.5">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Search Records</Label>
                  <div className="relative">
                    <Input 
                      placeholder="Search Name or Phone" 
                      value={filterState.search_keyword}
                      onChange={(e) => handleFilterChange('search_keyword', e.target.value)}
                      className="h-10 pl-4 bg-white border-muted focus:ring-primary rounded-md"
                    />
                  </div>
                </div>

                {/* Payment Preference */}
                <div className="w-[180px] space-y-1.5 flex-shrink-0">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Payment preference</Label>
                  <Select 
                    value={filterState.payment_preference} 
                    onValueChange={(v) => handleFilterChange('payment_preference', v as any)}
                  >
                    <SelectTrigger className="h-10 bg-white border-muted">
                      <SelectValue placeholder="All Methods" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem value="ALL">All Methods</SelectItem>
                      {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Loyalty Range */}
                <div className="flex-shrink-0 space-y-1.5">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Loyalty points</Label>
                  <div className="flex items-center gap-2">
                    <Input 
                      type="number" 
                      placeholder="Min" 
                      className="w-20 h-10 bg-white border-muted"
                      value={filterState.loyalty_points_min}
                      onChange={(e) => handleFilterChange('loyalty_points_min', e.target.value === '' ? '' : Number(e.target.value))}
                    />
                    <span className="text-muted-foreground">-</span>
                    <Input 
                      type="number" 
                      placeholder="Max" 
                      className="w-20 h-10 bg-white border-muted"
                      value={filterState.loyalty_points_max}
                      onChange={(e) => handleFilterChange('loyalty_points_max', e.target.value === '' ? '' : Number(e.target.value))}
                    />
                  </div>
                </div>

                {/* Visit Range */}
                <div className="flex-shrink-0 space-y-1.5">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Visits range</Label>
                  <div className="flex items-center gap-2">
                    <Input 
                      type="number" 
                      placeholder="Min" 
                      className="w-20 h-10 bg-white border-muted"
                      value={filterState.visit_count_min}
                      onChange={(e) => handleFilterChange('visit_count_min', e.target.value === '' ? '' : Number(e.target.value))}
                    />
                    <span className="text-muted-foreground">-</span>
                    <Input 
                      type="number" 
                      placeholder="Max" 
                      className="w-20 h-10 bg-white border-muted"
                      value={filterState.visit_count_max}
                      onChange={(e) => handleFilterChange('visit_count_max', e.target.value === '' ? '' : Number(e.target.value))}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 ml-auto">
                  <Button variant="outline" onClick={clearFilters} className="h-10 border-muted text-muted-foreground hover:bg-muted/60 transition-colors">
                    <RefreshCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                  <Button onClick={applyFilters} className="h-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm transition-all">
                    <Filter className="w-4 h-4 mr-2" />
                    Apply
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* --- Customer Data Grid --- */}
      <section className="w-full flex-grow pb-12" data-controller-name="Customer Data Grid">
        <div className="container mx-auto px-8">
          <Card className="border shadow-md overflow-hidden bg-white">
            <div className="relative overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[200px] py-4 font-bold text-foreground">Customer</TableHead>
                    <TableHead className="w-[240px] font-bold text-foreground">Contact</TableHead>
                    <TableHead className="min-w-[200px] font-bold text-foreground">Dietary Profile</TableHead>
                    <TableHead className="w-[160px] font-bold text-foreground">Payment preference</TableHead>
                    <TableHead className="w-[180px] font-bold text-foreground">Engagement</TableHead>
                    <TableHead className="w-[140px] font-bold text-foreground">Loyalty points</TableHead>
                    <TableHead className="w-[140px] text-right pr-6 font-bold text-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i} className="animate-pulse">
                        <TableCell colSpan={7} className="h-16 bg-muted/20 border-b" />
                      </TableRow>
                    ))
                  ) : data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-[400px] text-center">
                        <div className="flex flex-col items-center justify-center text-muted-foreground gap-3">
                          <Users className="w-12 h-12 opacity-20" />
                          <p className="text-lg">No customers match your criteria.</p>
                          <Button variant="link" onClick={clearFilters} className="text-primary font-bold">Clear all filters</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.map((customer) => (
                      <TableRow key={customer.customer_id} className="group transition-colors hover:bg-muted/10">
                        <TableCell className="py-4 font-medium font-header">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                              {customer.customer_name.charAt(0)}
                            </div>
                            <span className="text-base text-foreground font-bold">{customer.customer_name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-foreground">
                              <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                              {customer.customer_phone}
                            </div>
                            {customer.customer_email && (
                              <div className="flex items-center gap-2 text-sm text-muted-foreground truncate max-w-[200px]">
                                <Mail className="w-3.5 h-3.5" />
                                {customer.customer_email}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            {customer.dietary_notes_text && (
                              <p className="text-xs text-muted-foreground line-clamp-1 italic">"{customer.dietary_notes_text}"</p>
                            )}
                            <div className="flex flex-wrap gap-1">
                              {customer.dietary_tags?.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-[10px] uppercase font-bold tracking-tight bg-secondary/10 text-secondary-foreground border-none">
                                  {tag.replace(/_/g, ' ')}
                                </Badge>
                              ))}
                              {(!customer.dietary_tags || customer.dietary_tags.length === 0) && !customer.dietary_notes_text && (
                                <span className="text-xs text-muted-foreground/50">—</span>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-primary text-primary-foreground border-none px-2 py-0.5 rounded-sm">
                            <Wallet className="w-3 h-3 mr-1" />
                            {customer.payment_preference ? (PAYMENT_METHOD_LABELS as any)[customer.payment_preference] : 'None'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center gap-2">
                              <History className="w-3.5 h-3.5 text-muted-foreground" />
                              <span className="font-bold">{customer.visit_count}</span>
                              <span className="text-muted-foreground">Visits</span>
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              Last: {customer.last_visit_at ? new Date(customer.last_visit_at).toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Never'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-foreground font-bold font-display">
                            <Star className="w-4 h-4 fill-primary text-primary" />
                            {customer.loyalty_points.toLocaleString()}
                          </div>
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => openEditModal(customer)} 
                              className="hover:bg-primary/20 hover:text-primary transition-all rounded-full h-8 w-8"
                            >
                              <Edit3 className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => openDeleteModal(customer)} 
                              className="hover:bg-destructive hover:text-destructive-foreground transition-all rounded-full h-8 w-8"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t flex items-center justify-between bg-muted/20">
              <div className="text-sm text-muted-foreground">
                Showing <span className="font-bold text-foreground">{data.length}</span> of <span className="font-bold text-foreground">{total}</span> customers
              </div>
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline"
                  size="sm"
                  disabled={pagination.page <= 1 || loading} 
                  onClick={() => setPage(pagination.page - 1)}
                  className="h-8 border-muted rounded-md px-3 font-header font-bold"
                >
                  Previous
                </Button>
                <div className="text-sm font-medium">
                  Page <span className="text-primary font-bold">{pagination.page}</span> / {totalPages}
                </div>
                <Button 
                  variant="outline"
                  size="sm"
                  disabled={pagination.page >= totalPages || loading} 
                  onClick={() => setPage(pagination.page + 1)}
                  className="h-8 border-muted rounded-md px-3 font-header font-bold"
                >
                  Next
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* --- Add/Edit Modal --- */}
      <Dialog 
        open={modalState.type === 'add' || modalState.type === 'edit'} 
        onOpenChange={(open) => { if (!open) closeModal() }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto p-0 border-none rounded-xl">
          <DialogHeader className="p-6 bg-primary/10 border-b">
            <DialogTitle className="text-2xl font-display font-bold flex items-center gap-2">
              {modalState.type === 'add' ? (
                <><Plus className="w-6 h-6 text-primary" /> New Customer Profile</>
              ) : (
                <><Edit3 className="w-6 h-6 text-primary" /> Edit Customer Profile</>
              )}
            </DialogTitle>
          </DialogHeader>
          
          <div className="p-6 space-y-8">
            {/* Section: Basic Info */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Basic Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-sm font-bold">Full Name *</Label>
                  <Input 
                    value={formData.customer_name} 
                    onChange={(e) => handleFormChange('customer_name', e.target.value)} 
                    placeholder="e.g. John Doe"
                    className="h-11 rounded-md border-muted focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-bold">Phone Number *</Label>
                  <Input 
                    value={formData.customer_phone} 
                    onChange={(e) => handleFormChange('customer_phone', e.target.value)} 
                    placeholder="e.g. +1 234 567 890"
                    className="h-11 rounded-md border-muted focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <Label className="text-sm font-bold">Email Address</Label>
                  <Input 
                    type="email"
                    value={formData.customer_email} 
                    onChange={(e) => handleFormChange('customer_email', e.target.value)} 
                    placeholder="john@example.com"
                    className="h-11 rounded-md border-muted focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-muted" />

            {/* Section: Dietary */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Dietary Requirements</h4>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-sm font-bold">Special Notes</Label>
                  <Textarea 
                    value={formData.dietary_notes_text} 
                    onChange={(e) => handleFormChange('dietary_notes_text', e.target.value)} 
                    placeholder="Allergies, specific preferences, or dietary restrictions..."
                    className="min-h-[100px] rounded-md border-muted focus:ring-primary resize-none p-3"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold">Dietary Tags</Label>
                  <div className="flex flex-wrap gap-x-6 gap-y-3 p-4 bg-muted/30 rounded-lg border border-muted">
                    {DIETARY_TAG_OPTIONS.map(tag => (
                      <div key={tag} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`tag-${tag}`}
                          checked={formData.dietary_tags.includes(tag)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              handleFormChange('dietary_tags', [...formData.dietary_tags, tag]);
                            } else {
                              handleFormChange('dietary_tags', formData.dietary_tags.filter(t => t !== tag));
                            }
                          }}
                          className="w-5 h-5 rounded border-muted text-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <Label htmlFor={`tag-${tag}`} className="text-sm font-medium cursor-pointer">
                          {tag.replace(/_/g, ' ')}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Separator className="bg-muted" />

            {/* Section: Preferences & Loyalty */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Preferences</h4>
                <div className="space-y-1.5">
                  <Label className="text-sm font-bold">Default Payment</Label>
                  <Select 
                    value={formData.payment_preference} 
                    onValueChange={(v) => handleFormChange('payment_preference', v as any)}
                  >
                    <SelectTrigger className="h-11 border-muted bg-white">
                      <SelectValue placeholder="No Preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">No Preference</SelectItem>
                      {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {modalState.type === 'edit' && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Loyalty Adjustment</h4>
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Current Balance:</span>
                      <span className="text-lg font-display font-bold text-primary flex items-center gap-1">
                        <Star className="w-4 h-4 fill-primary" />
                        {modalState.customer.loyalty_points}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold">Points Adjustment (+/-)</Label>
                      <Input 
                        type="number" 
                        value={formData.point_adjustment} 
                        onChange={(e) => handleFormChange('point_adjustment', e.target.value === '' ? '' : Number(e.target.value))} 
                        placeholder="e.g. 5 or -10"
                        className="h-10 bg-white"
                      />
                    </div>
                    {formData.point_adjustment !== '' && formData.point_adjustment !== 0 && (
                      <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                        <Label className="text-xs font-bold text-destructive">Adjustment Reason *</Label>
                        <Input 
                          value={formData.adjustment_reason} 
                          onChange={(e) => handleFormChange('adjustment_reason', e.target.value)} 
                          placeholder="Why are points changing?"
                          className="h-10 bg-white border-destructive/50"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <DialogFooter className="p-6 bg-muted/20 border-t sticky bottom-0 z-10">
            <Button 
              variant="outline" 
              onClick={closeModal} 
              disabled={submitting} 
              className="px-6 h-11 border-muted font-bold"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSaveCustomer} 
              disabled={submitting} 
              className="px-8 h-11 bg-primary text-primary-foreground font-bold rounded-md shadow-md active:scale-95 transition-transform"
            >
              {submitting ? 'Processing...' : (modalState.type === 'add' ? 'Create Customer' : 'Update Profile')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* --- Delete Confirmation Modal --- */}
      <Dialog 
        open={modalState.type === 'delete'} 
        onOpenChange={(open) => { if (!open) closeModal() }}
      >
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-xl border-none">
          <div className="p-6 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center text-destructive mb-2">
              <AlertTriangle className="w-10 h-10" />
            </div>
            <DialogHeader className="text-center p-0">
              <DialogTitle className="text-2xl font-bold font-display text-center w-full">Delete Record?</DialogTitle>
              <DialogDescription className="text-center pt-2">
                This will permanently remove the customer profile from your management system.
              </DialogDescription>
            </DialogHeader>
            
            <Alert variant="destructive" className="bg-destructive/5 border-destructive/20 text-left">
              <AlertCircleIcon className="w-4 h-4" />
              <AlertTitle className="text-sm font-bold">Important Constraint</AlertTitle>
              <AlertDescription className="text-xs leading-relaxed">
                Customers with existing order history <strong>cannot</strong> be deleted to preserve data integrity. The operation will fail if orders exist.
              </AlertDescription>
            </Alert>
          </div>

          <DialogFooter className="p-6 bg-muted/30 gap-3 sm:justify-center">
            <Button 
              variant="outline" 
              onClick={closeModal} 
              disabled={submitting} 
              className="flex-1 h-11 font-bold border-muted"
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteConfirm} 
              disabled={submitting} 
              className="flex-1 h-11 font-bold shadow-sm active:scale-95 transition-transform"
            >
              {submitting ? 'Deleting...' : 'Confirm Deletion'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Helper for the delete dialog alert
const AlertCircleIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);
