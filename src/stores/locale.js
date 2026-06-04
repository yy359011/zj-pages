import { defineStore } from 'pinia'
import { ref } from 'vue'

const messages = {
  'zh-CN': {
    nav: {
      home: '首页',
      personal: '个人数据',
      shared: '共享数据',
      public: '对外公开',
      login: '登录',
      register: '注册',
      logout: '退出'
    },
    home: {
      title: '真菌和地衣标本管理数据库',
      subtitle: '专业的学术研究数据管理平台',
      quickEntry: '快捷功能入口',
      statistics: '数据统计概览',
      publicData: '公开数据列表',
      fungiEntry: '真菌标本录入',
      lichenEntry: '地衣标本录入',
      strainEntry: '菌种数据录入',
      ampliconEntry: '扩增子数据录入'
    },
    common: {
      search: '搜索',
      advancedSearch: '高级搜索',
      view: '查看',
      edit: '编辑',
      delete: '删除'
    }
  },
  'en-US': {
    nav: {
      home: 'Home',
      personal: 'Personal Data',
      shared: 'Shared Data',
      public: 'Public Data',
      login: 'Login',
      register: 'Register',
      logout: 'Logout'
    },
    home: {
      title: 'Fungi and Lichen Specimen Database',
      subtitle: 'Professional Academic Research Data Management Platform',
      quickEntry: 'Quick Entry',
      statistics: 'Data Statistics',
      publicData: 'Public Data List',
      fungiEntry: 'Fungi Specimen Entry',
      lichenEntry: 'Lichen Specimen Entry',
      strainEntry: 'Strain Data Entry',
      ampliconEntry: 'Amplicon Data Entry'
    },
    common: {
      search: 'Search',
      advancedSearch: 'Advanced Search',
      view: 'View',
      edit: 'Edit',
      delete: 'Delete'
    }
  }
}

export const useLocaleStore = defineStore('locale', () => {
  const locale = ref('zh-CN')

  const t = (key) => {
    const keys = key.split('.')
    let result = messages[locale.value]
    for (const k of keys) {
      result = result?.[k]
    }
    return result || key
  }

  const changeLocale = (lang) => {
    locale.value = lang
  }

  return {
    locale,
    t,
    changeLocale
  }
})
