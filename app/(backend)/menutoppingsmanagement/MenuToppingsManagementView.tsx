'use client'

import React from 'react'
import { Plus, Search, Edit2, Trash2, AlertTriangle, ChevronLeft, ChevronRight, Package, Layers, Utensils } from 'lucide-react'
import type { MenuToppingsManagementState, MenuToppingsManagementHandlers } from '@/backend/hooks/useMenuToppingsManagement'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { cn } from '@/lib/utils'

interface Props {
  state: MenuToppingsManagementState
  handlers: MenuToppingsManagementHandlers
}

export const MenuToppingsManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Page Header Section */}
      <section className="w-full bg-card border-b border-border shadow-sm" data-controller-name="Page Header Section">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold font-display tracking-tight text-foreground">
                Menu & Toppings Management
              </h1>
              <p className="text-muted-foreground text-sm">
                Organise your food truck inventory, prices, and stock levels.
              </p>
            </div>
            <Button 
              onClick={handlers.openAddModal} 
              className="h-12 px-6 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all active:scale-95"
            >
              <Plus className="mr-2 h-5 w-5" />
              Add New Item
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Controls & Filters Bar */}
      <section className="w-full bg-muted/30" data-controller-name="Filter & Search Controls">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Tabs 
              value={state.activeTabCategory} 
              onValueChange={handlers.handleTabChange}
              className="w-full lg:w-auto"
            >
              <TabsList className="h-11 bg-muted p-1 rounded-md border border-border">
                <TabsTrigger value="ALL" className="px-6 rounded-sm font-medium">All Items</TabsTrigger>
                <TabsTrigger value="BASE" className="px-6 rounded-sm font-medium">Base</TabsTrigger>
                <TabsTrigger value="TOPPING" className="px-6 rounded-sm font-medium">Topping</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="relative w-full md:w-80 lg:w-96">
              <Input
                type="text"
                placeholder="Search items by name..."
                className="h-11 pl-4 pr-10 bg-card border-border rounded-md shadow-xs focus-visible:ring-primary"
                value={state.searchInput}
                onChange={handlers.handleSearchChange}
                onCompositionStart={handlers.handleCompositionStart}
                onCompositionEnd={handlers.handleCompositionEnd}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Search className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content: Data Grid */}
      <section className="w-full" data-controller-name="Inventory Data Grid">
        <div className="container mx-auto px-8 py-8">
          <Card className="overflow-hidden border-border shadow-md rounded-lg">
            {state.isLoading ? (
              <div className="p-20 flex flex-col items-center justify-center space-y-4">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-muted-foreground font-medium">Loading inventory items...</p>
              </div>
            ) : state.menuItems.length === 0 ? (
              <div className="p-20 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                  <Package className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold">No items found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
                </div>
              </div>
            ) : (
              <div className="relative overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/50 border-b border-border">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="font-bold text-foreground py-4">Item Name</TableHead>
                      <TableHead className="font-bold text-foreground">Category</TableHead>
                      <TableHead className="font-bold text-foreground text-right">Price (£)</TableHead>
                      <TableHead className="font-bold text-foreground">Stock State</TableHead>
                      <TableHead className="font-bold text-foreground text-center">Usage Count</TableHead>
                      <TableHead className="font-bold text-foreground text-right pr-6">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.menuItems.map((item) => (
                      <TableRow key={item.id} className="group transition-colors hover:bg-muted/20">
                        <TableCell className="font-semibold py-4">{item.name}</TableCell>
                        <TableCell>
                          <Badge 
                            variant="secondary" 
                            className={cn(
                              "rounded-full px-3 py-0.5 font-medium border-0",
                              item.category === 'BASE' ? "bg-secondary text-secondary-foreground" : "bg-accent text-accent-foreground"
                            )}
                          >
                            {state.categoryLabels[item.category]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono font-medium text-foreground/80">
                          £{item.price.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              "w-2 h-2 rounded-full",
                              item.stockState === 'IN_STOCK' ? "bg-accent shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                            )} />
                            <span className="text-sm font-medium">
                              {state.stockStateLabels[item.stockState]}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center text-muted-foreground font-medium">
                          {item.usageCount}
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <div className="flex justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-9 w-9 text-secondary-foreground bg-secondary hover:bg-secondary/80 rounded-md transition-all active:scale-90"
                              onClick={() => handlers.openEditModal(item)}
                              title="Edit Item"
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              disabled={item.usageCount > 0}
                              className="h-9 w-9 text-destructive-foreground bg-destructive hover:bg-destructive/80 rounded-md transition-all active:scale-90 disabled:opacity-30 disabled:bg-muted disabled:text-muted-foreground"
                              onClick={() => handlers.openDeleteModal(item)}
                              title="Delete Item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/10">
                  <p className="text-sm text-muted-foreground">
                    Page <span className="font-bold text-foreground">{state.currentPage}</span> of <span className="font-bold text-foreground">{state.totalPages}</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 px-4 rounded-md border-border bg-card hover:bg-muted transition-colors"
                      disabled={state.currentPage <= 1 || state.isLoading}
                      onClick={() => handlers.setCurrentPage((p) => Math.max(1, p - 1))}
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 px-4 rounded-md border-border bg-card hover:bg-muted transition-colors"
                      disabled={state.currentPage >= state.totalPages || state.isLoading}
                      onClick={() => handlers.setCurrentPage((p) => Math.min(state.totalPages, p + 1))}
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>

      {/* 4. Overlays: Add/Edit Modal */}
      <Dialog 
        open={state.isAddModalOpen || state.isEditModalOpen} 
        onOpenChange={(open) => {
          if (!open) {
            handlers.setIsAddModalOpen(false)
            handlers.setIsEditModalOpen(false)
          }
        }}
      >
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-xl border-border bg-card shadow-lg">
          <DialogHeader className="px-6 pt-6 pb-4 bg-muted/30 border-b border-border">
            <DialogTitle className="text-2xl font-bold font-display">
              {state.isAddModalOpen ? 'Add New Menu Item' : 'Edit Menu Item'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={(e) => e.preventDefault()} className="px-6 py-6 space-y-6">
            <fieldset disabled={state.isSubmitting} className="space-y-6 group">
              {/* Item Name */}
              <div className="space-y-2">
                <Label htmlFor="item-name" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Item Name</Label>
                <Input
                  id="item-name"
                  type="text"
                  className="h-11 border-border focus:ring-primary focus:border-primary px-3"
                  value={state.formData.name}
                  onChange={(e) => handlers.handleFormFieldChange('name', e.target.value)}
                  placeholder="e.g. Jacket Potato"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Category</Label>
                <RadioGroup
                  value={state.formData.category}
                  onValueChange={(val) => handlers.handleFormFieldChange('category', val as any)}
                  className="flex flex-col space-y-2"
                >
                  <div className={cn(
                    "flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer",
                    state.formData.category === 'BASE' ? "bg-secondary/10 border-secondary" : "border-border hover:bg-muted"
                  )}>
                    <RadioGroupItem value="BASE" id="cat-base" className="border-secondary text-secondary" />
                    <Label htmlFor="cat-base" className="flex items-center gap-2 cursor-pointer font-semibold">
                      <Layers className="h-4 w-4" />
                      {state.categoryLabels['BASE']}
                    </Label>
                  </div>
                  <div className={cn(
                    "flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer",
                    state.formData.category === 'TOPPING' ? "bg-accent/10 border-accent" : "border-border hover:bg-muted"
                  )}>
                    <RadioGroupItem value="TOPPING" id="cat-topping" className="border-accent text-accent" />
                    <Label htmlFor="cat-topping" className="flex items-center gap-2 cursor-pointer font-semibold">
                      <Utensils className="h-4 w-4" />
                      {state.categoryLabels['TOPPING']}
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Price */}
                <div className="space-y-2">
                  <Label htmlFor="item-price" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Price (£)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">£</span>
                    <Input
                      id="item-price"
                      type="number"
                      step="0.01"
                      min="0"
                      className="h-11 pl-7 border-border"
                      value={state.formData.price}
                      onChange={(e) => handlers.handleFormFieldChange('price', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>

                {/* Stock State */}
                <div className="space-y-2">
                  <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Stock State</Label>
                  <div className="flex items-center h-11 px-3 border border-border rounded-md bg-muted/20">
                    <Switch
                      id="stock-switch"
                      checked={state.formData.stockState === 'IN_STOCK'}
                      onCheckedChange={(checked) => handlers.handleFormFieldChange('stockState', checked ? 'IN_STOCK' : 'OUT_OF_STOCK')}
                      className="data-[state=checked]:bg-accent"
                    />
                    <Label htmlFor="stock-switch" className="ml-3 font-medium cursor-pointer truncate">
                      {state.stockStateLabels[state.formData.stockState]}
                    </Label>
                  </div>
                </div>
              </div>

              {/* Premium Reward Item */}
              <div className="flex items-center justify-between p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="space-y-0.5">
                  <Label className="text-sm font-bold text-foreground">Premium Reward Item</Label>
                  <p className="text-xs text-muted-foreground">Can be redeemed with loyalty points</p>
                </div>
                <Switch
                  checked={state.formData.isPremiumReward}
                  onCheckedChange={(checked) => handlers.handleFormFieldChange('isPremiumReward', checked)}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            </fieldset>
          </form>

          <DialogFooter className="px-6 py-4 bg-muted/30 border-t border-border gap-2">
            <Button
              variant="ghost"
              disabled={state.isSubmitting}
              className="px-6 font-semibold rounded-md border border-border"
              onClick={() => {
                handlers.setIsAddModalOpen(false)
                handlers.setIsEditModalOpen(false)
              }}
            >
              Cancel
            </Button>
            <Button
              disabled={state.isSubmitting}
              className="px-8 font-bold rounded-md bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
              onClick={state.isAddModalOpen ? handlers.handleAddSubmit : handlers.handleEditSubmit}
            >
              {state.isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  Saving...
                </div>
              ) : 'Save Item'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 5. Overlays: Delete Confirmation Dialog */}
      <Dialog open={state.isDeleteModalOpen} onOpenChange={handlers.setIsDeleteModalOpen}>
        <DialogContent className="max-w-md p-6 rounded-xl border-border bg-card shadow-2xl">
          <DialogHeader className="space-y-4">
            <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center text-destructive mb-2">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <DialogTitle className="text-xl font-bold font-display">Delete Item</DialogTitle>
            <Alert variant="destructive" className="bg-destructive/5 border-destructive/20 mt-2">
              <AlertDescription className="text-destructive font-medium leading-relaxed">
                Are you sure you want to delete this item? This action cannot be undone and will permanently remove the item from your inventory.
              </AlertDescription>
            </Alert>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2 mt-6">
            <Button
              variant="outline"
              disabled={state.isSubmitting}
              className="flex-1 border-border font-semibold h-11 rounded-lg"
              onClick={() => handlers.setIsDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={state.isSubmitting}
              className="flex-1 font-bold h-11 rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg"
              onClick={handlers.handleDeleteConfirm}
            >
              {state.isSubmitting ? 'Deleting...' : 'Confirm Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
