'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AdminDashboard, ProjectInitialization } from '@/backend/route-params'
import type { 
  ProjectInitializationData, 
  FileNodeType, 
  FileTreeNode 
} from '@/backend/actions/ProjectInitialization'
import { getProjectInitializationData } from '@/backend/actions/ProjectInitialization'
import { toast } from 'sonner'

export interface ProjectInitializationState {
  /** 初始化数据 */
  data: ProjectInitializationData | null
  /** 是否正在加载 */
  isLoading: boolean
  /** 当前选中的标签页 */
  activeTab: string
}

export interface ProjectInitializationHandlers {
  /** 返回仪表盘 */
  handleReturnToDashboard: () => void
  /** 切换标签页 */
  setActiveTab: (value: string) => void
}

export function useProjectInitialization(): {
  state: ProjectInitializationState
  handlers: ProjectInitializationHandlers
} {
  const router = useRouter()
  const searchParams = useSearchParams()
  // 获取路由参数逻辑
  const params = ProjectInitialization.getParams(searchParams)

  const [data, setData] = useState<ProjectInitializationData | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [activeTab, setActiveTab] = useState<string>('frontend')

  useEffect(() => {
    let isMounted = true

    const loadData = async () => {
      try {
        setIsLoading(true)
        const result = await getProjectInitializationData({})
        if (isMounted) {
          setData(result.initialization_data)
        }
      } catch (error: any) {
        if (isMounted) {
          toast.error(error.message || 'Failed to load initialization data')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [])

  const handleReturnToDashboard = () => {
    AdminDashboard.navigateToDefault(router)
  }

  return {
    state: {
      data,
      isLoading,
      activeTab
    },
    handlers: {
      handleReturnToDashboard,
      setActiveTab
    }
  }
}
