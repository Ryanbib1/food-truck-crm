'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MenuToppingsManagement } from '@/backend/route-params';
import type { MenuItem, MenuItemCategory, StockState, GetMenuItemsInput, CreateMenuItemInput, UpdateMenuItemInput, DeleteMenuItemInput } from '@/backend/actions/MenuToppingsManagement';
import { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem } from '@/backend/actions/MenuToppingsManagement';
import { toast } from 'sonner';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

// ===== 枚举映射 =====
const CATEGORY_LABELS: Record<MenuItemCategory, string> = {
  BASE: 'Base',
  TOPPING: 'Topping'
};
const STOCK_STATE_LABELS: Record<StockState, string> = {
  IN_STOCK: 'In Stock',
  OUT_OF_STOCK: 'Out of Stock'
};

// ===== 类型定义 =====
type FormFields = {
  name: string;
  category: MenuItemCategory;
  price: number;
  stockState: StockState;
  isPremiumReward: boolean;
};
const DEFAULT_FORM_FIELDS: FormFields = {
  name: '',
  category: 'BASE',
  price: 0,
  stockState: 'IN_STOCK',
  isPremiumReward: false
};
export default function MenuToppingsManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 解析页面入参
  const {
    category: urlCategoryParam
  } = MenuToppingsManagement.getParams(searchParams);

  // ===== 状态管理 =====
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // 搜索相关状态 (受控 + IME 处理)
  const [searchInput, setSearchInput] = useState<string>('');
  const [activeSearchQuery, setActiveSearchQuery] = useState<string>('');
  const isComposingRef = useRef<boolean>(false);

  // Modal 状态
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  // 选中的实体状态
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState<FormFields>(DEFAULT_FORM_FIELDS);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // ===== 衍生状态 =====
  const activeTabCategory = useMemo(() => {
    if (urlCategoryParam === 'BASE' || urlCategoryParam === 'TOPPING') {
      return urlCategoryParam as MenuItemCategory;
    }
    return 'ALL';
  }, [urlCategoryParam]);
  const pageSize = 20;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;

  // ===== 数据加载逻辑 =====
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const payload: GetMenuItemsInput = {
        page: currentPage,
        pageSize,
        category: activeTabCategory === 'ALL' ? undefined : activeTabCategory,
        searchQuery: activeSearchQuery
      };
      const data = await getMenuItems(payload);
      setMenuItems(data.items);
      setTotalCount(data.totalCount);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load menu items');
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, activeTabCategory, activeSearchQuery, pageSize]);
  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== 交互处理 =====

  // 搜索框输入处理 (场景 A: 有副作用，需处理 IME)
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchInput(value);
    if (!isComposingRef.current) {
      setActiveSearchQuery(value);
      setCurrentPage(1);
    }
  };
  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };
  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    const value = e.currentTarget.value;
    setActiveSearchQuery(value);
    setCurrentPage(1);
  };

  // 分类 Tab 切换处理
  const handleTabChange = (val: string) => {
    setCurrentPage(1);
    if (val === 'ALL') {
      MenuToppingsManagement.navigateToDefault(router);
    } else {
      MenuToppingsManagement.navigateToWithCategory(router, {
        category: val
      });
    }
  };

  // 表单字段更新 (场景 B: 纯状态更新，无额外副作用)
  const handleFormFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // 打开新建弹窗
  const openAddModal = () => {
    setFormData(DEFAULT_FORM_FIELDS);
    setIsAddModalOpen(true);
  };

  // 打开编辑弹窗
  const openEditModal = (item: MenuItem) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      stockState: item.stockState,
      isPremiumReward: item.isPremiumReward
    });
    setIsEditModalOpen(true);
  };

  // 打开删除确认弹窗
  const openDeleteModal = (item: MenuItem) => {
    setSelectedItem(item);
    setIsDeleteModalOpen(true);
  };

  // 提交新建
  const handleAddSubmit = async () => {
    if (!formData.name.trim()) {
      toast.error('Name is required');
      return;
    }
    setIsSubmitting(true);
    try {
      const payload: CreateMenuItemInput = {
        name: formData.name,
        category: formData.category,
        price: Number(formData.price) || 0,
        stockState: formData.stockState,
        isPremiumReward: formData.isPremiumReward
      };
      await createMenuItem(payload);
      toast.success('Item added successfully');
      setIsAddModalOpen(false);
      loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add item');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 提交编辑
  const handleEditSubmit = async () => {
    if (!selectedItem) return;
    if (!formData.name.trim()) {
      toast.error('Name is required');
      return;
    }
    setIsSubmitting(true);
    try {
      const payload: UpdateMenuItemInput = {
        id: selectedItem.id,
        name: formData.name,
        category: formData.category,
        price: Number(formData.price) || 0,
        stockState: formData.stockState,
        isPremiumReward: formData.isPremiumReward
      };
      await updateMenuItem(payload);
      toast.success('Item updated successfully');
      setIsEditModalOpen(false);
      loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update item');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 确认删除
  const handleDeleteConfirm = async () => {
    if (!selectedItem) return;
    setIsSubmitting(true);
    try {
      const payload: DeleteMenuItemInput = {
        id: selectedItem.id
      };
      await deleteMenuItem(payload);
      toast.success('Item deleted successfully');
      setIsDeleteModalOpen(false);
      loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete item');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== 渲染逻辑 =====
  return <main data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rc968e98a2106618f-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
      <header data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r62f5d3d59ec83645-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
        <h1 data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-raf0f4bcfc316e65b-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Menu & Toppings Management</h1>
        <Button onClick={openAddModal} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r0d343eeb44b39960-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Add New Item</Button>
      </header>

      <section data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rd949b11955cb27db-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
        <Tabs value={activeTabCategory} onValueChange={handleTabChange} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rcc348babcda84539-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
          <TabsList data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1d0119c89d924dae-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
            <TabsTrigger value="ALL" data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rb028e86ac98ce054-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>All Items</TabsTrigger>
            <TabsTrigger value="BASE" data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r23250a47457655a4-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Base</TabsTrigger>
            <TabsTrigger value="TOPPING" data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1eb7b7785f842a27-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Topping</TabsTrigger>
          </TabsList>
        </Tabs>

        <Input type="text" placeholder="Search items by name..." value={searchInput} onChange={handleSearchChange} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r05de913be938c7a1-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' />
      </section>

      <section data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-re8fe84837ed9344e-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
        {isLoading ? <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rd51da8e542f58f44-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Loading items...</div> : menuItems.length === 0 ? <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r227c1a0d13b98183-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>No items found.</div> : <>
            <Table data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rfd60aaba56f362be-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
              <TableHeader data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r16591b4167bdf21d-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                <TableRow data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r49c9b367b5212b39-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                  <TableHead data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rf3884e6478026fac-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Item Name</TableHead>
                  <TableHead data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-re602046deb3f67b3-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Category</TableHead>
                  <TableHead data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r185ab365d399b51f-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Price (£)</TableHead>
                  <TableHead data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r6d0c57d09630812e-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Stock State</TableHead>
                  <TableHead data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-ra2cc4042d94750c6-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Usage Count</TableHead>
                  <TableHead data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r9c0535486f33428a-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r331d1f0c78651961-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                {menuItems.map((item, index) => <TableRow key={item.id} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1d2da384e849f862-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-ra74157ea815f0c5d-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`menuItems-${index}-name`} data-api-map-var-name='item'>{item.name}</TableCell>
                    <TableCell data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-ra2309d411457a9f0-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1'>{CATEGORY_LABELS[item.category]}</TableCell>
                    <TableCell data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r65121af5f77d4272-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1'>£{item.price.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rc5e4402f48982c05-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1'>{STOCK_STATE_LABELS[item.stockState]}</TableCell>
                    <TableCell data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rd1c42c1d5788898d-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`menuItems-${index}-usageCount`} data-api-map-var-name='item'>{item.usageCount}</TableCell>
                    <TableCell data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1ea90707ffad5e39-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="ghost" size="icon" onClick={() => openEditModal(item)} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r83fa5fe41b522efc-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        Edit
                      </Button>
                      <Button variant="ghost" size="icon" disabled={item.usageCount > 0} onClick={() => openDeleteModal(item)} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rc4bc274da184528b-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>)}
              </TableBody>
            </Table>

            <nav data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r57c6972634463626-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
              <Button variant="outline" disabled={currentPage <= 1 || isLoading} onClick={() => setCurrentPage(p => Math.max(1, p - 1))} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r4b13cbc532fc9183-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                Previous
              </Button>
              <span data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r4fd6b093f8006675-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                Page {currentPage} of {totalPages}
              </span>
              <Button variant="outline" disabled={currentPage >= totalPages || isLoading} onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-re6e3ecaca2f12307-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                Next
              </Button>
            </nav>
          </>}
      </section>

      {/* 新建/编辑通用表单结构 */}
      <Dialog open={isAddModalOpen || isEditModalOpen} onOpenChange={open => {
      if (!open) {
        setIsAddModalOpen(false);
        setIsEditModalOpen(false);
      }
    }} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-re2957259eec1ac93-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-ra51d1cad3de98e07-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rc1bdc648f16e791a-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rb805642cbbca5646-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>{isAddModalOpen ? 'Add New Menu Item' : 'Edit Menu Item'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={e => e.preventDefault()} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1f8767d85eec1b6d-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
            <fieldset disabled={isSubmitting} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rcfd12a651c8db641-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
              <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-re821e182b490cb5f-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                <Label data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rc3f3064711679d02-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Name</Label>
                <Input type="text" value={formData.name} onChange={e => handleFormFieldChange('name', e.target.value)} placeholder="e.g. Jacket Potato" data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rb78b4023a17f3558-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-ra342e61a4f8a8cbc-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                <Label data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rebaa693bdb95f48a-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Category</Label>
                <RadioGroup value={formData.category} onValueChange={val => handleFormFieldChange('category', val as MenuItemCategory)} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rc40f67e8d595077b-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                  <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-re321f96d6f023cea-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                    <RadioGroupItem value="BASE" id="cat-base" data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rd2050eaf81d732b9-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' />
                    <Label htmlFor="cat-base" data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-ra99a5fe4b17b8c4d-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>{CATEGORY_LABELS['BASE']}</Label>
                  </div>
                  <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1152ec11a407cce9-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                    <RadioGroupItem value="TOPPING" id="cat-topping" data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r6518b327c61ec622-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' />
                    <Label htmlFor="cat-topping" data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r73fa50a155612d45-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>{CATEGORY_LABELS['TOPPING']}</Label>
                  </div>
                </RadioGroup>
              </div>

              <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-re4923671230332ba-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                <Label data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-re5c5a236a4b5a7c0-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Price (£)</Label>
                <Input type="number" step="0.01" min="0" value={formData.price} onChange={e => handleFormFieldChange('price', parseFloat(e.target.value) || 0)} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r93f90be6e112a8f7-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-ra6801e0d77f2a2cb-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                <Label data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r3e9327a29c507f7f-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Initial Stock State</Label>
                <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r81280aaadc740306-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                  <Switch checked={formData.stockState === 'IN_STOCK'} onCheckedChange={checked => handleFormFieldChange('stockState', checked ? 'IN_STOCK' : 'OUT_OF_STOCK')} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r74552193f25d96da-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' />
                  <span data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1ee6cdf7dfaa43a3-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>{STOCK_STATE_LABELS[formData.stockState]}</span>
                </div>
              </div>

              <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rbb44895f651428f7-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                <Label data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rc9bb74c28d434acd-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Premium Reward Item</Label>
                <div data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r0ed0fc4098945140-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
                  <Switch checked={formData.isPremiumReward} onCheckedChange={checked => handleFormFieldChange('isPremiumReward', checked)} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r0f6e952d7fb98482-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic' />
                  <span data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rf2cae28228cfc3c4-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>{formData.isPremiumReward ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </fieldset>
          </form>
          <DialogFooter data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rcf5d8f5125f1359d-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
            <Button variant="outline" disabled={isSubmitting} onClick={() => {
            setIsAddModalOpen(false);
            setIsEditModalOpen(false);
          }} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1ebbeef08124ebd8-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button disabled={isSubmitting} onClick={isAddModalOpen ? handleAddSubmit : handleEditSubmit} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r17d1cf5cb83ce7ee-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
              {isSubmitting ? 'Saving...' : 'Save Item'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 删除确认弹窗 */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r2e01df29cd64b753-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r23584a708f525df0-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r3f8f33ec179853f7-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rc1a3df07a70a9f83-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>Delete Item</DialogTitle>
            <DialogDescription data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r2e5fb41eba2f898c-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
              Are you sure you want to delete this item? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r1fc33fdba4403ff0-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
            <Button variant="outline" disabled={isSubmitting} onClick={() => setIsDeleteModalOpen(false)} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-r8eb95f90919c759a-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button variant="destructive" disabled={isSubmitting} onClick={handleDeleteConfirm} data-api-unique-id='menutoppingsmanagementview-skeleton-with-logic-rf6c4a8dd1aa08e62-s1728392167' data-api-unique-page-name='src/backend/components/MenuToppingsManagementView_skeleton_with_logic'>
              {isSubmitting ? 'Deleting...' : 'Confirm Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>;
}