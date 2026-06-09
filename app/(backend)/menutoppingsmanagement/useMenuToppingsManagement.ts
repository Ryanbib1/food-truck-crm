'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { MenuToppingsManagement } from '@/backend/route-params'
import type {
  MenuItem,
  MenuItemCategory,
  StockState,
  GetMenuItemsInput,
  CreateMenuItemInput,
  UpdateMenuItemInput,
  DeleteMenuItemInput
} from '@/backend/actions/MenuToppingsManagement'
import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
} from '@/backend/actions/MenuToppingsManagement'
import { toast } from 'sonner'

// Inner Types
type FormFields = {
  name: string
  category: MenuItemCategory
  price: number
  stockState: StockState
  isPremiumReward: boolean
}

// Inner Constants
const DEFAULT_FORM_FIELDS: FormFields = {
  name: '',
  category: 'BASE',
  price: 0,
  stockState: 'IN_STOCK',
  isPremiumReward: false
}

const CATEGORY_LABELS: Record<MenuItemCategory, string> = {
  BASE: 'Base',
  TOPPING: 'Topping'
}

const STOCK_STATE_LABELS: Record<StockState, string> = {
  IN_STOCK: 'In Stock',
  OUT_OF_STOCK: 'Out of Stock'
}

export interface MenuToppingsManagementState {
  /** 是否正在加载列表数据 */
  isLoading: boolean
  /** 菜单项列表 */
  menuItems: MenuItem[]
  /** 总数据条数 */
  totalCount: number
  /** 当前页码 */
  currentPage: number
  /** 搜索框输入受控内容 */
  searchInput: string
  /** 新建弹窗是否开启 */
  isAddModalOpen: boolean
  /** 编辑弹窗是否开启 */
  isEditModalOpen: boolean
  /** 删除确认弹窗是否开启 */
  isDeleteModalOpen: boolean
  /** 当前选中的操作对象 */
  selectedItem: MenuItem | null
  /** 表单数据对象 */
  formData: FormFields
  /** 是否正在提交请求 */
  isSubmitting: boolean
  /** 当前激活的分类标签 */
  activeTabCategory: MenuItemCategory | 'ALL'
  /** 总页数 */
  totalPages: number
  /** 分类显示名称映射 */
  categoryLabels: Record<MenuItemCategory, string>
  /** 库存状态显示名称映射 */
  stockStateLabels: Record<StockState, string>
}

export interface MenuToppingsManagementHandlers {
  /** 搜索内容改变回调 */
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  /** 搜索输入法开始回调 */
  handleCompositionStart: () => void
  /** 搜索输入法结束回调 */
  handleCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void
  /** 切换分类标签 */
  handleTabChange: (val: string) => void
  /** 表单字段更新 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void
  /** 打开新建弹窗 */
  openAddModal: () => void
  /** 打开编辑弹窗 */
  openEditModal: (item: MenuItem) => void
  /** 打开删除弹窗 */
  openDeleteModal: (item: MenuItem) => void
  /** 提交新建请求 */
  handleAddSubmit: () => Promise<void>
  /** 提交编辑请求 */
  handleEditSubmit: () => Promise<void>
  /** 确认删除请求 */
  handleDeleteConfirm: () => Promise<void>
  /** 修改当前页码 */
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
  /** 设置新建弹窗状态 */
  setIsAddModalOpen: (open: boolean) => void
  /** 设置编辑弹窗状态 */
  setIsEditModalOpen: (open: boolean) => void
  /** 设置删除弹窗状态 */
  setIsDeleteModalOpen: (open: boolean) => void
}

export const useMenuToppingsManagement = (): {
  state: MenuToppingsManagementState
  handlers: MenuToppingsManagementHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { category: urlCategoryParam } = MenuToppingsManagement.getParams(searchParams)

  // ===== 状态管理 =====
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [totalCount, setTotalCount] = useState<number>(0)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [searchInput, setSearchInput] = useState<string>('')
  const [activeSearchQuery, setActiveSearchQuery] = useState<string>('')
  const isComposingRef = useRef<boolean>(false)
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false)
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [formData, setFormData] = useState<FormFields>(DEFAULT_FORM_FIELDS)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  // ===== 衍生状态 =====
  const activeTabCategory = useMemo(() => {
    if (urlCategoryParam === 'BASE' || urlCategoryParam === 'TOPPING') {
      return urlCategoryParam as MenuItemCategory
    }
    return 'ALL'
  }, [urlCategoryParam])

  const pageSize = 20
  const totalPages = Math.ceil(totalCount / pageSize) || 1

  // ===== 数据加载逻辑 =====
  const loadData = useCallback(async () => {
    setIsLoading(true)
    try {
      const payload: GetMenuItemsInput = {
        page: currentPage,
        pageSize,
        category: activeTabCategory === 'ALL' ? undefined : activeTabCategory,
        searchQuery: activeSearchQuery
      }
      const data = await getMenuItems(payload)
      setMenuItems(data.items)
      setTotalCount(data.totalCount)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load menu items')
    } finally {
      setIsLoading(false)
    }
  }, [currentPage, activeTabCategory, activeSearchQuery, pageSize])

  useEffect(() => {
    loadData()
  }, [loadData])

  // ===== 交互处理 =====
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchInput(value)
    if (!isComposingRef.current) {
      setActiveSearchQuery(value)
      setCurrentPage(1)
    }
  }

  const handleCompositionStart = () => {
    isComposingRef.current = true
  }

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false
    const value = e.currentTarget.value
    setActiveSearchQuery(value)
    setCurrentPage(1)
  }

  const handleTabChange = (val: string) => {
    setCurrentPage(1)
    if (val === 'ALL') {
      MenuToppingsManagement.navigateToDefault(router)
    } else {
      MenuToppingsManagement.navigateToWithCategory(router, { category: val })
    }
  }

  const handleFormFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const openAddModal = () => {
    setFormData(DEFAULT_FORM_FIELDS)
    setIsAddModalOpen(true)
  }

  const openEditModal = (item: MenuItem) => {
    setSelectedItem(item)
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      stockState: item.stockState,
      isPremiumReward: item.isPremiumReward
    })
    setIsEditModalOpen(true)
  }

  const openDeleteModal = (item: MenuItem) => {
    setSelectedItem(item)
    setIsDeleteModalOpen(true)
  }

  const handleAddSubmit = async () => {
    if (!formData.name.trim()) {
      toast.error('Name is required')
      return
    }
    setIsSubmitting(true)
    try {
      const payload: CreateMenuItemInput = {
        name: formData.name,
        category: formData.category,
        price: Number(formData.price) || 0,
        stockState: formData.stockState,
        isPremiumReward: formData.isPremiumReward
      }
      await createMenuItem(payload)
      toast.success('Item added successfully')
      setIsAddModalOpen(false)
      loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add item')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditSubmit = async () => {
    if (!selectedItem) return
    if (!formData.name.trim()) {
      toast.error('Name is required')
      return
    }
    setIsSubmitting(true)
    try {
      const payload: UpdateMenuItemInput = {
        id: selectedItem.id,
        name: formData.name,
        category: formData.category,
        price: Number(formData.price) || 0,
        stockState: formData.stockState,
        isPremiumReward: formData.isPremiumReward
      }
      await updateMenuItem(payload)
      toast.success('Item updated successfully')
      setIsEditModalOpen(false)
      loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update item')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!selectedItem) return
    setIsSubmitting(true)
    try {
      const payload: DeleteMenuItemInput = { id: selectedItem.id }
      await deleteMenuItem(payload)
      toast.success('Item deleted successfully')
      setIsDeleteModalOpen(false)
      loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete item')
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    state: {
      isLoading,
      menuItems,
      totalCount,
      currentPage,
      searchInput,
      isAddModalOpen,
      isEditModalOpen,
      isDeleteModalOpen,
      selectedItem,
      formData,
      isSubmitting,
      activeTabCategory,
      totalPages,
      categoryLabels: CATEGORY_LABELS,
      stockStateLabels: STOCK_STATE_LABELS
    },
    handlers: {
      handleSearchChange,
      handleCompositionStart,
      handleCompositionEnd,
      handleTabChange,
      handleFormFieldChange,
      openAddModal,
      openEditModal,
      openDeleteModal,
      handleAddSubmit,
      handleEditSubmit,
      handleDeleteConfirm,
      setCurrentPage,
      setIsAddModalOpen,
      setIsEditModalOpen,
      setIsDeleteModalOpen
    }
  }
}
