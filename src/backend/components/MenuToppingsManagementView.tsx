'use client';

import React from 'react';
import { Plus, Search, Edit2, Trash2, AlertTriangle, ChevronLeft, ChevronRight, Package, Layers, Utensils } from 'lucide-react';
import type { MenuToppingsManagementState, MenuToppingsManagementHandlers } from '@/backend/hooks/useMenuToppingsManagement';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
interface Props {
  state: MenuToppingsManagementState;
  handlers: MenuToppingsManagementHandlers;
}
export const MenuToppingsManagementView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id="menutoppingsmanagementview-r87667bbf8667886d-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
      {/* 1. Page Header Section */}
      <section className="w-full bg-card border-b border-border shadow-sm" data-controller-name="Page Header Section" data-api-unique-id="menutoppingsmanagementview-r91ec65519dc00f04-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="menutoppingsmanagementview-r048d390970dff9d7-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="menutoppingsmanagementview-rfbe400043ddaa431-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
            <div className="space-y-1" data-api-unique-id="menutoppingsmanagementview-r5b5923690434305e-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              <h1 className="text-3xl font-bold font-display tracking-tight text-foreground" data-api-unique-id="menutoppingsmanagementview-r7f1ef2c6db9aba6f-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                Menu & Toppings Management
              </h1>
              <p className="text-muted-foreground text-sm" data-api-unique-id="menutoppingsmanagementview-rdc5c33a8f5ef82f1-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                Organise your food truck inventory, prices, and stock levels.
              </p>
            </div>
            <Button onClick={handlers.openAddModal} className="h-12 px-6 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all active:scale-95" data-api-unique-id="menutoppingsmanagementview-r68e668f4dbaaf2d8-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              <Plus className="mr-2 h-5 w-5" data-api-unique-id="menutoppingsmanagementview-r110fd31de928deb6-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
              Add New Item
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Controls & Filters Bar */}
      <section className="w-full bg-muted/30" data-controller-name="Filter & Search Controls" data-api-unique-id="menutoppingsmanagementview-r4e56a79ce9bd6579-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="menutoppingsmanagementview-r168195af5209ed5a-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
          <div className="flex flex-wrap items-center justify-between gap-4" data-api-unique-id="menutoppingsmanagementview-rc78152d29bcc7396-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
            <Tabs value={state.activeTabCategory} onValueChange={handlers.handleTabChange} className="w-full lg:w-auto" data-api-unique-id="menutoppingsmanagementview-r63faa6f9bd792d36-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              <TabsList className="h-11 bg-muted p-1 rounded-md border border-border" data-api-unique-id="menutoppingsmanagementview-rc6c401409e13e1df-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                <TabsTrigger value="ALL" className="px-6 rounded-sm font-medium" data-api-unique-id="menutoppingsmanagementview-rbc14a9027151e384-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">All Items</TabsTrigger>
                <TabsTrigger value="BASE" className="px-6 rounded-sm font-medium" data-api-unique-id="menutoppingsmanagementview-r4c81b584afa6cf72-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Base</TabsTrigger>
                <TabsTrigger value="TOPPING" className="px-6 rounded-sm font-medium" data-api-unique-id="menutoppingsmanagementview-r1f6402dfe6b763a4-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Topping</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="relative w-full md:w-80 lg:w-96" data-api-unique-id="menutoppingsmanagementview-r3773866fcde6717c-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              <Input type="text" placeholder="Search items by name..." className="h-11 pl-4 pr-10 bg-card border-border rounded-md shadow-xs focus-visible:ring-primary" value={state.searchInput} onChange={handlers.handleSearchChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} data-api-unique-id="menutoppingsmanagementview-r50f2690dacc474ad-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-rdefe61fb4a4062df-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                <Search className="h-4 w-4" data-api-unique-id="menutoppingsmanagementview-rf9e6d7d3265ddbee-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content: Data Grid */}
      <section className="w-full" data-controller-name="Inventory Data Grid" data-api-unique-id="menutoppingsmanagementview-rc8061a207440001e-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="menutoppingsmanagementview-r827cad019c9bc06c-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
          <Card className="overflow-hidden border-border shadow-md rounded-lg" data-api-unique-id="menutoppingsmanagementview-r6f9703fbf5d44116-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
            {state.isLoading ? <div className="p-20 flex flex-col items-center justify-center space-y-4" data-api-unique-id="menutoppingsmanagementview-reda7c3af51cb1a61-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id="menutoppingsmanagementview-reecf683643c708f5-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                <p className="text-muted-foreground font-medium" data-api-unique-id="menutoppingsmanagementview-rd2ccda7622a29c23-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Loading inventory items...</p>
              </div> : state.menuItems.length === 0 ? <div className="p-20 flex flex-col items-center justify-center text-center space-y-4" data-api-unique-id="menutoppingsmanagementview-rd187c1aeffd7cf24-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center" data-api-unique-id="menutoppingsmanagementview-r77dfa0f29fabd30d-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <Package className="w-8 h-8 text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-r1a177c7f01b232a3-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                </div>
                <div className="space-y-1" data-api-unique-id="menutoppingsmanagementview-rabadda2d636d5c66-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <h3 className="text-lg font-bold" data-api-unique-id="menutoppingsmanagementview-r3b9a206ff0c793a1-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">No items found</h3>
                  <p className="text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-r0c9bed597e33d1cc-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Try adjusting your filters or search terms.</p>
                </div>
              </div> : <div className="relative overflow-x-auto" data-api-unique-id="menutoppingsmanagementview-r59e1575b4cce2361-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                <Table data-api-unique-id="menutoppingsmanagementview-r69ec85bd9feca8ad-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <TableHeader className="bg-muted/50 border-b border-border" data-api-unique-id="menutoppingsmanagementview-r9259cd03be6af496-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                    <TableRow className="hover:bg-transparent" data-api-unique-id="menutoppingsmanagementview-rf38db05b4f44fb1d-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                      <TableHead className="font-bold text-foreground py-4" data-api-unique-id="menutoppingsmanagementview-rbdcd368ef0f89cc0-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Item Name</TableHead>
                      <TableHead className="font-bold text-foreground" data-api-unique-id="menutoppingsmanagementview-rb5a2b19f01fb1282-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Category</TableHead>
                      <TableHead className="font-bold text-foreground text-right" data-api-unique-id="menutoppingsmanagementview-rbbea46a86045392f-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Price (£)</TableHead>
                      <TableHead className="font-bold text-foreground" data-api-unique-id="menutoppingsmanagementview-r805ef4bdc1cb2f0f-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Stock State</TableHead>
                      <TableHead className="font-bold text-foreground text-center" data-api-unique-id="menutoppingsmanagementview-r404cf6ac7da15695-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Usage Count</TableHead>
                      <TableHead className="font-bold text-foreground text-right pr-6" data-api-unique-id="menutoppingsmanagementview-re8cd52a49a0cc8f4-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id="menutoppingsmanagementview-r742df87f974b5cee-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                    {state.menuItems.map((item, index) => <TableRow key={item.id} className="group transition-colors hover:bg-muted/20" data-api-unique-id="menutoppingsmanagementview-r836704d3b0711c81-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                        <TableCell className="font-semibold py-4" data-api-unique-id="menutoppingsmanagementview-r72db7ac041b084ff-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">{item.name}</TableCell>
                        <TableCell data-api-unique-id="menutoppingsmanagementview-r0285adf6b41246cb-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                          <Badge variant="secondary" className={cn("rounded-full px-3 py-0.5 font-medium border-0", item.category === 'BASE' ? "bg-secondary text-secondary-foreground" : "bg-accent text-accent-foreground")} data-api-unique-id="menutoppingsmanagementview-r358cce26300bdd62-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                            {state.categoryLabels[item.category]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono font-medium text-foreground/80" data-api-unique-id="menutoppingsmanagementview-r8437cc73ed5207e3-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                          £{item.price.toFixed(2)}
                        </TableCell>
                        <TableCell data-api-unique-id="menutoppingsmanagementview-r074bdccd64f46512-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-2" data-api-unique-id="menutoppingsmanagementview-rc53ac1bae25c78dd-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                            <div className={cn("w-2 h-2 rounded-full", item.stockState === 'IN_STOCK' ? "bg-accent shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.5)]")} data-api-unique-id="menutoppingsmanagementview-rcdf415d858a0aa53-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1" />
                            <span className="text-sm font-medium" data-api-unique-id="menutoppingsmanagementview-r7ca744642ed16090-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                              {state.stockStateLabels[item.stockState]}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center text-muted-foreground font-medium" data-api-unique-id="menutoppingsmanagementview-rfd8c7effe62ea2fd-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                          {item.usageCount}
                        </TableCell>
                        <TableCell className="text-right pr-6" data-api-unique-id="menutoppingsmanagementview-rba83bf12b22ab334-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                          <div className="flex justify-end gap-2" data-api-unique-id="menutoppingsmanagementview-r27f7fbe5cf9694ad-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                            <Button variant="ghost" size="icon" className="h-9 w-9 text-secondary-foreground bg-secondary hover:bg-secondary/80 rounded-md transition-all active:scale-90" onClick={() => handlers.openEditModal(item)} title="Edit Item" data-api-unique-id="menutoppingsmanagementview-r03fb9cfd6930d3ab-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                              <Edit2 className="h-4 w-4" data-api-unique-id="menutoppingsmanagementview-r3e2bfe99f88536c2-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1" />
                            </Button>
                            <Button variant="ghost" size="icon" disabled={item.usageCount > 0} className="h-9 w-9 text-destructive-foreground bg-destructive hover:bg-destructive/80 rounded-md transition-all active:scale-90 disabled:opacity-30 disabled:bg-muted disabled:text-muted-foreground" onClick={() => handlers.openDeleteModal(item)} title="Delete Item" data-api-unique-id="menutoppingsmanagementview-rf73ff5225104353f-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1">
                              <Trash2 className="h-4 w-4" data-api-unique-id="menutoppingsmanagementview-r7fdd5138be8f6aed-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" data-api-in-loop="1" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>

                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/10" data-api-unique-id="menutoppingsmanagementview-r878dfbe0b304e529-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <p className="text-sm text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-r3df83e1b5d05ac70-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                    Page <span className="font-bold text-foreground" data-api-unique-id="menutoppingsmanagementview-r11ef59079c857eda-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">{state.currentPage}</span> of <span className="font-bold text-foreground" data-api-unique-id="menutoppingsmanagementview-rf0581e6c263ae92a-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">{state.totalPages}</span>
                  </p>
                  <div className="flex items-center gap-2" data-api-unique-id="menutoppingsmanagementview-r989a29cdea0c42a0-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                    <Button variant="outline" size="sm" className="h-9 px-4 rounded-md border-border bg-card hover:bg-muted transition-colors" disabled={state.currentPage <= 1 || state.isLoading} onClick={() => handlers.setCurrentPage(p => Math.max(1, p - 1))} data-api-unique-id="menutoppingsmanagementview-r399444bc62aed096-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                      <ChevronLeft className="h-4 w-4 mr-1" data-api-unique-id="menutoppingsmanagementview-r058faac0bfe8ec76-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                      Previous
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 px-4 rounded-md border-border bg-card hover:bg-muted transition-colors" disabled={state.currentPage >= state.totalPages || state.isLoading} onClick={() => handlers.setCurrentPage(p => Math.min(state.totalPages, p + 1))} data-api-unique-id="menutoppingsmanagementview-rca74c0d40c5cd73b-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" data-api-unique-id="menutoppingsmanagementview-ra0f4c9406b36ef7a-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                    </Button>
                  </div>
                </div>
              </div>}
          </Card>
        </div>
      </section>

      {/* 4. Overlays: Add/Edit Modal */}
      <Dialog open={state.isAddModalOpen || state.isEditModalOpen} onOpenChange={open => {
      if (!open) {
        handlers.setIsAddModalOpen(false);
        handlers.setIsEditModalOpen(false);
      }
    }} data-api-unique-id="menutoppingsmanagementview-r1cfcfc89420479dc-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-xl border-border bg-card shadow-lg" data-api-unique-id="menutoppingsmanagementview-r4ac9359097af4a19-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
          <DialogHeader className="px-6 pt-6 pb-4 bg-muted/30 border-b border-border" data-api-unique-id="menutoppingsmanagementview-rccd07f2e4a088487-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
            <DialogTitle className="text-2xl font-bold font-display" data-api-unique-id="menutoppingsmanagementview-rd943d896bca791e0-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              {state.isAddModalOpen ? 'Add New Menu Item' : 'Edit Menu Item'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={e => e.preventDefault()} className="px-6 py-6 space-y-6" data-api-unique-id="menutoppingsmanagementview-re91f5f44cc3593b0-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
            <fieldset disabled={state.isSubmitting} className="space-y-6 group" data-api-unique-id="menutoppingsmanagementview-r2574b38cb62176ce-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              {/* Item Name */}
              <div className="space-y-2" data-api-unique-id="menutoppingsmanagementview-r4d874abc1c4b4902-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                <Label htmlFor="item-name" className="text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-rb9da2ec15e35f041-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Item Name</Label>
                <Input id="item-name" type="text" className="h-11 border-border focus:ring-primary focus:border-primary px-3" value={state.formData.name} onChange={e => handlers.handleFormFieldChange('name', e.target.value)} placeholder="e.g. Jacket Potato" data-api-unique-id="menutoppingsmanagementview-r7e069e22353e4307-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
              </div>

              {/* Category */}
              <div className="space-y-2" data-api-unique-id="menutoppingsmanagementview-r92853bf871f43628-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-r49354dd7154fa132-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Category</Label>
                <RadioGroup value={state.formData.category} onValueChange={val => handlers.handleFormFieldChange('category', val as any)} className="flex flex-col space-y-2" data-api-unique-id="menutoppingsmanagementview-r3126c0cb315f7efd-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <div className={cn("flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer", state.formData.category === 'BASE' ? "bg-secondary/10 border-secondary" : "border-border hover:bg-muted")} data-api-unique-id="menutoppingsmanagementview-raa1c4c1d142de2cb-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                    <RadioGroupItem value="BASE" id="cat-base" className="border-secondary text-secondary" data-api-unique-id="menutoppingsmanagementview-rba3efb7d5a1afb8c-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                    <Label htmlFor="cat-base" className="flex items-center gap-2 cursor-pointer font-semibold" data-api-unique-id="menutoppingsmanagementview-r469a4752bd2b1278-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                      <Layers className="h-4 w-4" data-api-unique-id="menutoppingsmanagementview-rb9cf9b020e6aff31-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                      {state.categoryLabels['BASE']}
                    </Label>
                  </div>
                  <div className={cn("flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer", state.formData.category === 'TOPPING' ? "bg-accent/10 border-accent" : "border-border hover:bg-muted")} data-api-unique-id="menutoppingsmanagementview-r0ee1d6457df131cb-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                    <RadioGroupItem value="TOPPING" id="cat-topping" className="border-accent text-accent" data-api-unique-id="menutoppingsmanagementview-r11e3edd26839e766-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                    <Label htmlFor="cat-topping" className="flex items-center gap-2 cursor-pointer font-semibold" data-api-unique-id="menutoppingsmanagementview-r75eac6e9dc681d4e-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                      <Utensils className="h-4 w-4" data-api-unique-id="menutoppingsmanagementview-rfe1ff4011b7ae1c1-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                      {state.categoryLabels['TOPPING']}
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-2 gap-4" data-api-unique-id="menutoppingsmanagementview-rdd0ee373a8ec077c-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                {/* Price */}
                <div className="space-y-2" data-api-unique-id="menutoppingsmanagementview-r940bec32efc7101a-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <Label htmlFor="item-price" className="text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-r764df11d55cf07bf-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Price (£)</Label>
                  <div className="relative" data-api-unique-id="menutoppingsmanagementview-rba45f486a84b2df9-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-r6d9ae7afa6157bbe-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">£</span>
                    <Input id="item-price" type="number" step="0.01" min="0" className="h-11 pl-7 border-border" value={state.formData.price} onChange={e => handlers.handleFormFieldChange('price', parseFloat(e.target.value) || 0)} data-api-unique-id="menutoppingsmanagementview-rcaa9a0170681e187-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                  </div>
                </div>

                {/* Stock State */}
                <div className="space-y-2" data-api-unique-id="menutoppingsmanagementview-rb164d8fd2fef68ad-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-r9b5a81c888e6d91f-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Stock State</Label>
                  <div className="flex items-center h-11 px-3 border border-border rounded-md bg-muted/20" data-api-unique-id="menutoppingsmanagementview-rf62835d61e1a64e8-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                    <Switch id="stock-switch" checked={state.formData.stockState === 'IN_STOCK'} onCheckedChange={checked => handlers.handleFormFieldChange('stockState', checked ? 'IN_STOCK' : 'OUT_OF_STOCK')} className="data-[state=checked]:bg-accent" data-api-unique-id="menutoppingsmanagementview-r3c145463a3143e01-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                    <Label htmlFor="stock-switch" className="ml-3 font-medium cursor-pointer truncate" data-api-unique-id="menutoppingsmanagementview-r0e6c9b4899364a6e-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                      {state.stockStateLabels[state.formData.stockState]}
                    </Label>
                  </div>
                </div>
              </div>

              {/* Premium Reward Item */}
              <div className="flex items-center justify-between p-4 rounded-lg bg-primary/5 border border-primary/20" data-api-unique-id="menutoppingsmanagementview-rf70455a1c7d39fce-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                <div className="space-y-0.5" data-api-unique-id="menutoppingsmanagementview-ra147bf4654de518c-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <Label className="text-sm font-bold text-foreground" data-api-unique-id="menutoppingsmanagementview-re5831a2a2551ff02-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Premium Reward Item</Label>
                  <p className="text-xs text-muted-foreground" data-api-unique-id="menutoppingsmanagementview-r14c373db5585a80d-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Can be redeemed with loyalty points</p>
                </div>
                <Switch checked={state.formData.isPremiumReward} onCheckedChange={checked => handlers.handleFormFieldChange('isPremiumReward', checked)} className="data-[state=checked]:bg-primary" data-api-unique-id="menutoppingsmanagementview-r8d7f63babbf7c8f7-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
              </div>
            </fieldset>
          </form>

          <DialogFooter className="px-6 py-4 bg-muted/30 border-t border-border gap-2" data-api-unique-id="menutoppingsmanagementview-r601c5d483e6ad66c-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
            <Button variant="ghost" disabled={state.isSubmitting} className="px-6 font-semibold rounded-md border border-border" onClick={() => {
            handlers.setIsAddModalOpen(false);
            handlers.setIsEditModalOpen(false);
          }} data-api-unique-id="menutoppingsmanagementview-rfa275bb9928d43e6-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              Cancel
            </Button>
            <Button disabled={state.isSubmitting} className="px-8 font-bold rounded-md bg-primary text-primary-foreground hover:bg-primary/90 shadow-md" onClick={state.isAddModalOpen ? handlers.handleAddSubmit : handlers.handleEditSubmit} data-api-unique-id="menutoppingsmanagementview-r8425fdc4c93162cb-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              {state.isSubmitting ? <div className="flex items-center gap-2" data-api-unique-id="menutoppingsmanagementview-r9dc206a712a2121f-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" data-api-unique-id="menutoppingsmanagementview-r51a42b81dd37afb6-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
                  Saving...
                </div> : 'Save Item'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 5. Overlays: Delete Confirmation Dialog */}
      <Dialog open={state.isDeleteModalOpen} onOpenChange={handlers.setIsDeleteModalOpen} data-api-unique-id="menutoppingsmanagementview-rf114e42cf3ea20d8-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
        <DialogContent className="max-w-md p-6 rounded-xl border-border bg-card shadow-2xl" data-api-unique-id="menutoppingsmanagementview-r9f3f08e4614387b5-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
          <DialogHeader className="space-y-4" data-api-unique-id="menutoppingsmanagementview-r9cd6403df359e5d8-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
            <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center text-destructive mb-2" data-api-unique-id="menutoppingsmanagementview-r1f3e6d62f9f7c2a9-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              <AlertTriangle className="h-6 w-6" data-api-unique-id="menutoppingsmanagementview-r18fe278596b22f7e-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView" />
            </div>
            <DialogTitle className="text-xl font-bold font-display" data-api-unique-id="menutoppingsmanagementview-r3a8a2cf3e022ad12-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">Delete Item</DialogTitle>
            <Alert variant="destructive" className="bg-destructive/5 border-destructive/20 mt-2" data-api-unique-id="menutoppingsmanagementview-rd56ff86d63840a29-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              <AlertDescription className="text-destructive font-medium leading-relaxed" data-api-unique-id="menutoppingsmanagementview-ra860ec607d61814d-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
                Are you sure you want to delete this item? This action cannot be undone and will permanently remove the item from your inventory.
              </AlertDescription>
            </Alert>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2 mt-6" data-api-unique-id="menutoppingsmanagementview-r0ed12aa4b8f1c4a0-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
            <Button variant="outline" disabled={state.isSubmitting} className="flex-1 border-border font-semibold h-11 rounded-lg" onClick={() => handlers.setIsDeleteModalOpen(false)} data-api-unique-id="menutoppingsmanagementview-rd464e4fb4550a21f-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              Cancel
            </Button>
            <Button variant="destructive" disabled={state.isSubmitting} className="flex-1 font-bold h-11 rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg" onClick={handlers.handleDeleteConfirm} data-api-unique-id="menutoppingsmanagementview-ra1872c20d2cdbf42-s1330714164" data-api-unique-page-name="src/backend/components/MenuToppingsManagementView">
              {state.isSubmitting ? 'Deleting...' : 'Confirm Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};