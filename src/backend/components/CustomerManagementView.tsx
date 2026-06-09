'use client';

import React from 'react';
import { Users, Plus, ChevronLeft, Search, Filter, Trash2, Edit3, Phone, Mail, Wallet, History, Star, AlertTriangle, RefreshCcw, CheckCircle2 } from 'lucide-react';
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
const DIETARY_TAG_OPTIONS = ['DAIRY_FREE', 'CLEAN_INGREDIENTS_ONLY', 'EXTRA_BUTTER', 'VEGAN', 'GLUTEN_FREE', 'NUT_FREE'];
interface Props {
  state: CustomerManagementState;
  handlers: CustomerManagementHandlers;
}
export const CustomerManagementView = ({
  state,
  handlers
}: Props) => {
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
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id="customermanagementview-r0ba1a66015989a7e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
      {/* --- Header Section --- */}
      <section className="w-full bg-card border-b shadow-sm" data-controller-name="Header Section" data-api-unique-id="customermanagementview-rd0072f579b1d1e7e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="customermanagementview-r87ce8af3d0412768-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="customermanagementview-r12dd106a87339452-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <div className="space-y-1" data-api-unique-id="customermanagementview-rf40f1b020c7ce4b9-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer" onClick={navigateToDashboard} data-api-unique-id="customermanagementview-r60adc0706c6a6450-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <ChevronLeft className="w-4 h-4" data-api-unique-id="customermanagementview-r7b8395d581eb1a84-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                <span className="text-sm font-medium" data-api-unique-id="customermanagementview-rd98351275b0b137b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Back to Admin Dashboard</span>
              </div>
              <h1 className="text-3xl font-bold font-display tracking-tight flex items-center gap-3" data-api-unique-id="customermanagementview-r5b7d8b9c6009d1d7-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <Users className="w-8 h-8 text-primary" data-api-unique-id="customermanagementview-r833ab24f6698e84b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                Customer Management
              </h1>
            </div>
            <Button size="lg" onClick={openAddModal} className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 h-12 shadow-md transition-all active:scale-95 font-header font-bold" data-api-unique-id="customermanagementview-r545abeeaebf6936d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <Plus className="w-5 h-5 mr-2" data-api-unique-id="customermanagementview-r9bd6495e2e103005-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
              Add New Customer
            </Button>
          </div>
        </div>
      </section>

      {/* --- Filter & Search Toolbar --- */}
      <section className="w-full" data-controller-name="Filter Toolbar" data-api-unique-id="customermanagementview-r044789b6ca54b1a1-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="customermanagementview-r4dca66ee6f0a0e00-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <Card className="border-none shadow-sm bg-muted/40" data-api-unique-id="customermanagementview-re0fd140edfa5dc92-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <CardContent className="p-4" data-api-unique-id="customermanagementview-r4abc6d8dcc59878a-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <div className="flex flex-wrap gap-4 items-end" data-api-unique-id="customermanagementview-r049cb394555ca828-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                {/* Search */}
                <div className="flex-1 min-w-[280px] space-y-1.5" data-api-unique-id="customermanagementview-rd61d3502f8bba86f-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="customermanagementview-r25a17ea366f71118-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Search Records</Label>
                  <div className="relative" data-api-unique-id="customermanagementview-r995a36134c45435b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <Input placeholder="Search Name or Phone" value={filterState.search_keyword} onChange={e => handleFilterChange('search_keyword', e.target.value)} className="h-10 pl-4 bg-white border-muted focus:ring-primary rounded-md" data-api-unique-id="customermanagementview-rdac1105f72c21565-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                  </div>
                </div>

                {/* Payment Preference */}
                <div className="w-[180px] space-y-1.5 flex-shrink-0" data-api-unique-id="customermanagementview-rdf4f75077878cc69-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="customermanagementview-r1dae94437e6662a4-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Payment preference</Label>
                  <Select value={filterState.payment_preference} onValueChange={v => handleFilterChange('payment_preference', v as any)} data-api-unique-id="customermanagementview-r88f6c0b5d98cd98c-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <SelectTrigger className="h-10 bg-white border-muted" data-api-unique-id="customermanagementview-r1c129e008fc42eed-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <SelectValue placeholder="All Methods" data-api-unique-id="customermanagementview-r010c1115beebb538-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id="customermanagementview-raf7ee72db4b16caa-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <SelectItem value="ALL" data-api-unique-id="customermanagementview-r3b86b1c41816fbe3-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">All Methods</SelectItem>
                      {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id="customermanagementview-re1945219a500843e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Loyalty Range */}
                <div className="flex-shrink-0 space-y-1.5" data-api-unique-id="customermanagementview-rde2290f80542d427-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="customermanagementview-r5e177e94f6a8c377-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Loyalty points</Label>
                  <div className="flex items-center gap-2" data-api-unique-id="customermanagementview-rc314fb31251bb32a-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <Input type="number" placeholder="Min" className="w-20 h-10 bg-white border-muted" value={filterState.loyalty_points_min} onChange={e => handleFilterChange('loyalty_points_min', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id="customermanagementview-r5c9338532dffc84e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                    <span className="text-muted-foreground" data-api-unique-id="customermanagementview-r09fee2460f41887d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">-</span>
                    <Input type="number" placeholder="Max" className="w-20 h-10 bg-white border-muted" value={filterState.loyalty_points_max} onChange={e => handleFilterChange('loyalty_points_max', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id="customermanagementview-r63e6929c3b2d6340-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                  </div>
                </div>

                {/* Visit Range */}
                <div className="flex-shrink-0 space-y-1.5" data-api-unique-id="customermanagementview-r8a1505e1a0b8e6e8-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="customermanagementview-r94e986951d265e35-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Visits range</Label>
                  <div className="flex items-center gap-2" data-api-unique-id="customermanagementview-r70a422116c35d3a5-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <Input type="number" placeholder="Min" className="w-20 h-10 bg-white border-muted" value={filterState.visit_count_min} onChange={e => handleFilterChange('visit_count_min', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id="customermanagementview-r3c017694446c4c73-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                    <span className="text-muted-foreground" data-api-unique-id="customermanagementview-r5b0533611e96b3cd-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">-</span>
                    <Input type="number" placeholder="Max" className="w-20 h-10 bg-white border-muted" value={filterState.visit_count_max} onChange={e => handleFilterChange('visit_count_max', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id="customermanagementview-rfb483eb4ab728a64-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 ml-auto" data-api-unique-id="customermanagementview-ra8af433fcc92890b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Button variant="outline" onClick={clearFilters} className="h-10 border-muted text-muted-foreground hover:bg-muted/60 transition-colors" data-api-unique-id="customermanagementview-rcccf85d3d76ac97f-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <RefreshCcw className="w-4 h-4 mr-2" data-api-unique-id="customermanagementview-r67df5489b220c8de-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                    Reset
                  </Button>
                  <Button onClick={applyFilters} className="h-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm transition-all" data-api-unique-id="customermanagementview-rc0072a381dd3967e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <Filter className="w-4 h-4 mr-2" data-api-unique-id="customermanagementview-r2f88a4b8a26615d3-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                    Apply
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* --- Customer Data Grid --- */}
      <section className="w-full flex-grow pb-12" data-controller-name="Customer Data Grid" data-api-unique-id="customermanagementview-ra237ab4f1b892882-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <div className="container mx-auto px-8" data-api-unique-id="customermanagementview-re4ca1eefcc343011-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <Card className="border shadow-md overflow-hidden bg-white" data-api-unique-id="customermanagementview-re0673012098694f5-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <div className="relative overflow-x-auto" data-api-unique-id="customermanagementview-r125f60ac7c090bf3-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <Table data-api-unique-id="customermanagementview-r70fb20b047003822-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <TableHeader className="bg-muted/50" data-api-unique-id="customermanagementview-r84cc02d1c976293d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <TableRow className="hover:bg-transparent" data-api-unique-id="customermanagementview-rdaca4b7d9d13a628-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <TableHead className="w-[200px] py-4 font-bold text-foreground" data-api-unique-id="customermanagementview-r9ef014fe7ece5548-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Customer</TableHead>
                    <TableHead className="w-[240px] font-bold text-foreground" data-api-unique-id="customermanagementview-ra972852b7d409783-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Contact</TableHead>
                    <TableHead className="min-w-[200px] font-bold text-foreground" data-api-unique-id="customermanagementview-r48b7b73be9d06d07-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Dietary Profile</TableHead>
                    <TableHead className="w-[160px] font-bold text-foreground" data-api-unique-id="customermanagementview-r0175b8d0cd8717e1-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Payment preference</TableHead>
                    <TableHead className="w-[180px] font-bold text-foreground" data-api-unique-id="customermanagementview-re56ecc53fbf797ad-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Engagement</TableHead>
                    <TableHead className="w-[140px] font-bold text-foreground" data-api-unique-id="customermanagementview-r9c9eae8d3505fd35-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Loyalty points</TableHead>
                    <TableHead className="w-[140px] text-right pr-6 font-bold text-foreground" data-api-unique-id="customermanagementview-r66594611d771ca28-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id="customermanagementview-rfe35d9b2c4bbbd1a-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  {loading ? Array.from({
                  length: 5
                }).map((_, index) => <TableRow key={index} className="animate-pulse" data-api-unique-id="customermanagementview-r149f26a105a0a7ef-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                        <TableCell colSpan={7} className="h-16 bg-muted/20 border-b" data-api-unique-id="customermanagementview-rfa8b550148456a65-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                      </TableRow>) : data.length === 0 ? <TableRow data-api-unique-id="customermanagementview-rd12a49e9e1452b0e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <TableCell colSpan={7} className="h-[400px] text-center" data-api-unique-id="customermanagementview-r2589e73bbf65a57f-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                        <div className="flex flex-col items-center justify-center text-muted-foreground gap-3" data-api-unique-id="customermanagementview-r7726b4a66e6023c3-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                          <Users className="w-12 h-12 opacity-20" data-api-unique-id="customermanagementview-r974c5e0621e8437f-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                          <p className="text-lg" data-api-unique-id="customermanagementview-rcb327a5e51133a1c-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">No customers match your criteria.</p>
                          <Button variant="link" onClick={clearFilters} className="text-primary font-bold" data-api-unique-id="customermanagementview-rc82ec2192a54025e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Clear all filters</Button>
                        </div>
                      </TableCell>
                    </TableRow> : data.map((customer, index) => <TableRow key={customer.customer_id} className="group transition-colors hover:bg-muted/10" data-api-unique-id="customermanagementview-r016734a1097aa934-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                        <TableCell className="py-4 font-medium font-header" data-api-unique-id="customermanagementview-r988133eef89696cf-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-3" data-api-unique-id="customermanagementview-re4b23b74decad3d5-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold" data-api-unique-id="customermanagementview-raf59bc369f466b08-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              {customer.customer_name.charAt(0)}
                            </div>
                            <span className="text-base text-foreground font-bold" data-api-unique-id="customermanagementview-rf74b72d7a3fb4c01-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" data-api-bind-info={`data-${index}-customer_name`} data-api-map-var-name='customer'>{customer.customer_name}</span>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="customermanagementview-r32d17ab75c519438-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="space-y-1" data-api-unique-id="customermanagementview-r4afea7a7631b8fca-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <div className="flex items-center gap-2 text-sm text-foreground" data-api-unique-id="customermanagementview-rff8fef9f18307f1c-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" data-api-bind-info={`data-${index}-customer_phone`} data-api-map-var-name='customer'>
                              <Phone className="w-3.5 h-3.5 text-muted-foreground" data-api-unique-id="customermanagementview-r0eb49b9878b3a03a-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                              {customer.customer_phone}
                            </div>
                            {customer.customer_email && <div className="flex items-center gap-2 text-sm text-muted-foreground truncate max-w-[200px]" data-api-unique-id="customermanagementview-rc56d363ca1e5f9f3-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" data-api-bind-info={`data-${index}-customer_email`} data-api-map-var-name='customer'>
                                <Mail className="w-3.5 h-3.5" data-api-unique-id="customermanagementview-ra138c925db0338a5-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                                {customer.customer_email}
                              </div>}
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="customermanagementview-r01e15f889a063fca-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="space-y-2" data-api-unique-id="customermanagementview-r304fc585abf7b0c5-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            {customer.dietary_notes_text && <p className="text-xs text-muted-foreground line-clamp-1 italic" data-api-unique-id="customermanagementview-r7dc060fa3329e44b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" data-api-bind-info={`data-${index}-dietary_notes_text`} data-api-map-var-name='customer'>"{customer.dietary_notes_text}"</p>}
                            <div className="flex flex-wrap gap-1" data-api-unique-id="customermanagementview-r7c44e6fc86c4bbb2-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              {customer.dietary_tags?.map(tag => <Badge key={tag} variant="secondary" className="text-[10px] uppercase font-bold tracking-tight bg-secondary/10 text-secondary-foreground border-none" data-api-unique-id="customermanagementview-r473cf4ea9c23f6f0-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                                  {tag.replace(/_/g, ' ')}
                                </Badge>)}
                              {(!customer.dietary_tags || customer.dietary_tags.length === 0) && !customer.dietary_notes_text && <span className="text-xs text-muted-foreground/50" data-api-unique-id="customermanagementview-re11eac552c4a1bd9-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">—</span>}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="customermanagementview-r8b8eabe921c69e71-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <Badge className="bg-primary text-primary-foreground border-none px-2 py-0.5 rounded-sm" data-api-unique-id="customermanagementview-rfc59f59f85fc3508-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <Wallet className="w-3 h-3 mr-1" data-api-unique-id="customermanagementview-r16a6369c97ad229d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                            {customer.payment_preference ? (PAYMENT_METHOD_LABELS as any)[customer.payment_preference] : 'None'}
                          </Badge>
                        </TableCell>
                        <TableCell data-api-unique-id="customermanagementview-r2107b43e727a239c-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="space-y-1 text-sm" data-api-unique-id="customermanagementview-rf4976dcf76de43e8-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <div className="flex items-center gap-2" data-api-unique-id="customermanagementview-rbdb437bc81d88305-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <History className="w-3.5 h-3.5 text-muted-foreground" data-api-unique-id="customermanagementview-r37c2ffc10ddf83f1-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                              <span className="font-bold" data-api-unique-id="customermanagementview-r6d1d52fe41db233b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" data-api-bind-info={`data-${index}-visit_count`} data-api-map-var-name='customer'>{customer.visit_count}</span>
                              <span className="text-muted-foreground" data-api-unique-id="customermanagementview-r0c69b9684fd37496-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">Visits</span>
                            </div>
                            <div className="text-[11px] text-muted-foreground" data-api-unique-id="customermanagementview-r58f7e78a650a3d1a-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              Last: {customer.last_visit_at ? new Date(customer.last_visit_at).toLocaleDateString('en-GB', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        }) : 'Never'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="customermanagementview-r0dc7f391e693a32e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-1.5 text-foreground font-bold font-display" data-api-unique-id="customermanagementview-r89e39cc0f5dcd555-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <Star className="w-4 h-4 fill-primary text-primary" data-api-unique-id="customermanagementview-rb6484d009c1afe50-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                            {customer.loyalty_points.toLocaleString()}
                          </div>
                        </TableCell>
                        <TableCell className="text-right pr-6" data-api-unique-id="customermanagementview-r101b11a23947cc9a-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id="customermanagementview-r6fa7c77d8d5a040d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <Button variant="ghost" size="icon" onClick={() => openEditModal(customer)} className="hover:bg-primary/20 hover:text-primary transition-all rounded-full h-8 w-8" data-api-unique-id="customermanagementview-r57b7b873f69283bf-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <Edit3 className="w-4 h-4" data-api-unique-id="customermanagementview-rea5ab093409147af-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => openDeleteModal(customer)} className="hover:bg-destructive hover:text-destructive-foreground transition-all rounded-full h-8 w-8" data-api-unique-id="customermanagementview-r576a84e07c9ac49e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <Trash2 className="w-4 h-4" data-api-unique-id="customermanagementview-reb6e036751feba36-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t flex items-center justify-between bg-muted/20" data-api-unique-id="customermanagementview-r916bff83cde13bb9-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <div className="text-sm text-muted-foreground" data-api-unique-id="customermanagementview-r9a0c77ca6bbffe15-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                Showing <span className="font-bold text-foreground" data-api-unique-id="customermanagementview-r982d179aeb6d4598-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">{data.length}</span> of <span className="font-bold text-foreground" data-api-unique-id="customermanagementview-rf1e29bcd0ea0c55b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">{total}</span> customers
              </div>
              <div className="flex items-center gap-4" data-api-unique-id="customermanagementview-r1ad1c8649c26fb7c-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <Button variant="outline" size="sm" disabled={pagination.page <= 1 || loading} onClick={() => setPage(pagination.page - 1)} className="h-8 border-muted rounded-md px-3 font-header font-bold" data-api-unique-id="customermanagementview-r012336c1c7e77f47-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  Previous
                </Button>
                <div className="text-sm font-medium" data-api-unique-id="customermanagementview-re6ff1d9b7cf9b95e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  Page <span className="text-primary font-bold" data-api-unique-id="customermanagementview-rf3ac2cdfd3320028-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">{pagination.page}</span> / {totalPages}
                </div>
                <Button variant="outline" size="sm" disabled={pagination.page >= totalPages || loading} onClick={() => setPage(pagination.page + 1)} className="h-8 border-muted rounded-md px-3 font-header font-bold" data-api-unique-id="customermanagementview-rea3c1fd5ccbd64e6-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  Next
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* --- Add/Edit Modal --- */}
      <Dialog open={modalState.type === 'add' || modalState.type === 'edit'} onOpenChange={open => {
      if (!open) closeModal();
    }} data-api-unique-id="customermanagementview-r699f4595d77a7b48-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto p-0 border-none rounded-xl" data-api-unique-id="customermanagementview-recefb730096e09a5-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <DialogHeader className="p-6 bg-primary/10 border-b" data-api-unique-id="customermanagementview-r9c57121c915bac8a-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <DialogTitle className="text-2xl font-display font-bold flex items-center gap-2" data-api-unique-id="customermanagementview-rdf275f9fe85549b9-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              {modalState.type === 'add' ? <><Plus className="w-6 h-6 text-primary" data-api-unique-id="customermanagementview-r249fbb39316a52f2-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" /> New Customer Profile</> : <><Edit3 className="w-6 h-6 text-primary" data-api-unique-id="customermanagementview-r29fca041633da146-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" /> Edit Customer Profile</>}
            </DialogTitle>
          </DialogHeader>
          
          <div className="p-6 space-y-8" data-api-unique-id="customermanagementview-rf912f4d794a2b783-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            {/* Section: Basic Info */}
            <div className="space-y-4" data-api-unique-id="customermanagementview-ra796fd16e5dd93d7-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="customermanagementview-r3f153e85a9094184-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Basic Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-api-unique-id="customermanagementview-r587029579f79faa7-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <div className="space-y-1.5" data-api-unique-id="customermanagementview-rfc8d6c86bc77a3d6-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-sm font-bold" data-api-unique-id="customermanagementview-r7f7a0b388927c81d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Full Name *</Label>
                  <Input value={formData.customer_name} onChange={e => handleFormChange('customer_name', e.target.value)} placeholder="e.g. John Doe" className="h-11 rounded-md border-muted focus:ring-primary" data-api-unique-id="customermanagementview-rd4a4b2c9ef365697-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                </div>
                <div className="space-y-1.5" data-api-unique-id="customermanagementview-r26898e08ca18bf1f-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-sm font-bold" data-api-unique-id="customermanagementview-rabbf7ef96a1a20d9-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Phone Number *</Label>
                  <Input value={formData.customer_phone} onChange={e => handleFormChange('customer_phone', e.target.value)} placeholder="e.g. +1 234 567 890" className="h-11 rounded-md border-muted focus:ring-primary" data-api-unique-id="customermanagementview-r7dedcf55eaac18e0-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                </div>
                <div className="space-y-1.5 md:col-span-2" data-api-unique-id="customermanagementview-re8f126dac4b6b452-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-sm font-bold" data-api-unique-id="customermanagementview-r0ec960206923eaaf-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Email Address</Label>
                  <Input type="email" value={formData.customer_email} onChange={e => handleFormChange('customer_email', e.target.value)} placeholder="john@example.com" className="h-11 rounded-md border-muted focus:ring-primary" data-api-unique-id="customermanagementview-r49e97f994e0fe1c7-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                </div>
              </div>
            </div>

            <Separator className="bg-muted" data-api-unique-id="customermanagementview-r5fda1913697cae8d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />

            {/* Section: Dietary */}
            <div className="space-y-4" data-api-unique-id="customermanagementview-r13ed8bab34fb5825-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="customermanagementview-rd91a0bf75ae50593-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Dietary Requirements</h4>
              <div className="space-y-4" data-api-unique-id="customermanagementview-r74ab7c5639796e2d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <div className="space-y-1.5" data-api-unique-id="customermanagementview-r8ab875f6b632a23d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-sm font-bold" data-api-unique-id="customermanagementview-r2e38072ccc27b10f-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Special Notes</Label>
                  <Textarea value={formData.dietary_notes_text} onChange={e => handleFormChange('dietary_notes_text', e.target.value)} placeholder="Allergies, specific preferences, or dietary restrictions..." className="min-h-[100px] rounded-md border-muted focus:ring-primary resize-none p-3" data-api-unique-id="customermanagementview-ra4754b3a662205d9-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                </div>
                <div className="space-y-2" data-api-unique-id="customermanagementview-rafc533b5291a5620-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-sm font-bold" data-api-unique-id="customermanagementview-rb5ea24085142b76b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Dietary Tags</Label>
                  <div className="flex flex-wrap gap-x-6 gap-y-3 p-4 bg-muted/30 rounded-lg border border-muted" data-api-unique-id="customermanagementview-r00abe874cb445cf1-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    {DIETARY_TAG_OPTIONS.map((tag, index) => <div key={tag} className="flex items-center space-x-2" data-api-unique-id="customermanagementview-ra58de96b3e9fa446-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                        <Checkbox id={`tag-${tag}`} checked={formData.dietary_tags.includes(tag)} onCheckedChange={checked => {
                      if (checked) {
                        handleFormChange('dietary_tags', [...formData.dietary_tags, tag]);
                      } else {
                        handleFormChange('dietary_tags', formData.dietary_tags.filter(t => t !== tag));
                      }
                    }} className="w-5 h-5 rounded border-muted text-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary" data-api-unique-id="customermanagementview-r7db3054722eb778c-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                        <Label htmlFor={`tag-${tag}`} className="text-sm font-medium cursor-pointer" data-api-unique-id="customermanagementview-r6cf5f03a6b451feb-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          {tag.replace(/_/g, ' ')}
                        </Label>
                      </div>)}
                  </div>
                </div>
              </div>
            </div>

            <Separator className="bg-muted" data-api-unique-id="customermanagementview-r706c8272fd7584bd-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />

            {/* Section: Preferences & Loyalty */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id="customermanagementview-r10ed6c3b1cb0e7c1-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <div className="space-y-4" data-api-unique-id="customermanagementview-r3b2735a012357106-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="customermanagementview-r85cdc08e75702b43-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Preferences</h4>
                <div className="space-y-1.5" data-api-unique-id="customermanagementview-rafbf5180c85e7675-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <Label className="text-sm font-bold" data-api-unique-id="customermanagementview-rb245ed204f586557-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Default Payment</Label>
                  <Select value={formData.payment_preference} onValueChange={v => handleFormChange('payment_preference', v as any)} data-api-unique-id="customermanagementview-r8d6a0a4804aa679b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <SelectTrigger className="h-11 border-muted bg-white" data-api-unique-id="customermanagementview-r751c0d38fe99ef4a-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <SelectValue placeholder="No Preference" data-api-unique-id="customermanagementview-reda7ce4dfb797559-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id="customermanagementview-r104077a788e87520-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <SelectItem value="ALL" data-api-unique-id="customermanagementview-rf373a71de7bdd8a2-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">No Preference</SelectItem>
                      {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id="customermanagementview-r09c54774cf3fce33-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {modalState.type === 'edit' && <div className="space-y-4" data-api-unique-id="customermanagementview-rf17826476f5177d4-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="customermanagementview-r3e0f30375dfd47ab-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Loyalty Adjustment</h4>
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/10 space-y-4" data-api-unique-id="customermanagementview-ra144657851327244-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <div className="flex items-center justify-between" data-api-unique-id="customermanagementview-r5909e0546f32cd75-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <span className="text-sm font-medium" data-api-unique-id="customermanagementview-rcb6fe6843f24b97d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Current Balance:</span>
                      <span className="text-lg font-display font-bold text-primary flex items-center gap-1" data-api-unique-id="customermanagementview-rd96a098db7406c98-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                        <Star className="w-4 h-4 fill-primary" data-api-unique-id="customermanagementview-rd999fa5a56df68e2-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                        {modalState.customer.loyalty_points}
                      </span>
                    </div>
                    <div className="space-y-1.5" data-api-unique-id="customermanagementview-rb4c7307aa0f2ee32-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <Label className="text-xs font-bold" data-api-unique-id="customermanagementview-rc4aa72b87afaf2dd-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Points Adjustment (+/-)</Label>
                      <Input type="number" value={formData.point_adjustment} onChange={e => handleFormChange('point_adjustment', e.target.value === '' ? '' : Number(e.target.value))} placeholder="e.g. 5 or -10" className="h-10 bg-white" data-api-unique-id="customermanagementview-rcf73aa83c708752e-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                    </div>
                    {formData.point_adjustment !== '' && formData.point_adjustment !== 0 && <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300" data-api-unique-id="customermanagementview-raa463b88eca8af4b-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                        <Label className="text-xs font-bold text-destructive" data-api-unique-id="customermanagementview-re019a415c2d20219-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Adjustment Reason *</Label>
                        <Input value={formData.adjustment_reason} onChange={e => handleFormChange('adjustment_reason', e.target.value)} placeholder="Why are points changing?" className="h-10 bg-white border-destructive/50" data-api-unique-id="customermanagementview-reb5fa1756c924ad4-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                      </div>}
                  </div>
                </div>}
            </div>
          </div>

          <DialogFooter className="p-6 bg-muted/20 border-t sticky bottom-0 z-10" data-api-unique-id="customermanagementview-r0c7e8b92c20f76e7-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <Button variant="outline" onClick={closeModal} disabled={submitting} className="px-6 h-11 border-muted font-bold" data-api-unique-id="customermanagementview-rca690200a89e21be-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              Cancel
            </Button>
            <Button onClick={handleSaveCustomer} disabled={submitting} className="px-8 h-11 bg-primary text-primary-foreground font-bold rounded-md shadow-md active:scale-95 transition-transform" data-api-unique-id="customermanagementview-r394e89b77d2d9e88-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              {submitting ? 'Processing...' : modalState.type === 'add' ? 'Create Customer' : 'Update Profile'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* --- Delete Confirmation Modal --- */}
      <Dialog open={modalState.type === 'delete'} onOpenChange={open => {
      if (!open) closeModal();
    }} data-api-unique-id="customermanagementview-r954fec257b107b7c-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-xl border-none" data-api-unique-id="customermanagementview-r5a1f197d51c9ad97-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <div className="p-6 text-center space-y-4" data-api-unique-id="customermanagementview-r8c2af92336199b3f-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <div className="mx-auto w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center text-destructive mb-2" data-api-unique-id="customermanagementview-re861ad5a70db288d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <AlertTriangle className="w-10 h-10" data-api-unique-id="customermanagementview-r6fe9163d95458489-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
            </div>
            <DialogHeader className="text-center p-0" data-api-unique-id="customermanagementview-rd46e849f110c63d7-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <DialogTitle className="text-2xl font-bold font-display text-center w-full" data-api-unique-id="customermanagementview-r95c474a7e4fb5bab-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Delete Record?</DialogTitle>
              <DialogDescription className="text-center pt-2" data-api-unique-id="customermanagementview-rc9dd9a5c74ab8851-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                This will permanently remove the customer profile from your management system.
              </DialogDescription>
            </DialogHeader>
            
            <Alert variant="destructive" className="bg-destructive/5 border-destructive/20 text-left" data-api-unique-id="customermanagementview-r73766ceb7f4d3061-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <AlertCircleIcon className="w-4 h-4" data-api-unique-id="customermanagementview-rd5336a113f8db522-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
              <AlertTitle className="text-sm font-bold" data-api-unique-id="customermanagementview-ref3190a53286cd3f-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">Important Constraint</AlertTitle>
              <AlertDescription className="text-xs leading-relaxed" data-api-unique-id="customermanagementview-r5015ee30b501e422-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                Customers with existing order history <strong data-api-unique-id="customermanagementview-rce5608eed5266b72-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">cannot</strong> be deleted to preserve data integrity. The operation will fail if orders exist.
              </AlertDescription>
            </Alert>
          </div>

          <DialogFooter className="p-6 bg-muted/30 gap-3 sm:justify-center" data-api-unique-id="customermanagementview-re83dd784e7a3b572-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <Button variant="outline" onClick={closeModal} disabled={submitting} className="flex-1 h-11 font-bold border-muted" data-api-unique-id="customermanagementview-rad9846c53fb0ca1d-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteConfirm} disabled={submitting} className="flex-1 h-11 font-bold shadow-sm active:scale-95 transition-transform" data-api-unique-id="customermanagementview-rd7caff4e972638ea-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              {submitting ? 'Deleting...' : 'Confirm Deletion'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};

// Helper for the delete dialog alert
const AlertCircleIcon = ({
  className
}: {
  className?: string;
}) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} data-api-unique-id="customermanagementview-ra664c880b6fbb6a7-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView">
    <circle cx="12" cy="12" r="10" data-api-unique-id="customermanagementview-r61d6955d5ae7c3b6-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
    <line x1="12" y1="8" x2="12" y2="12" data-api-unique-id="customermanagementview-r150cd0c8aacfe1e1-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
    <line x1="12" y1="16" x2="12.01" y2="16" data-api-unique-id="customermanagementview-raac8d32868d4c492-s475487074" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
  </svg>;