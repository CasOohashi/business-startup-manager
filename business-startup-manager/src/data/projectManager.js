// プロジェクト管理システム
import { businessTasks } from './businessTasks.js';

// プロジェクト作成時のテンプレートタスク
export const createDefaultTasks = () => {
  return businessTasks.map(task => ({
    ...task,
    id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    completed: false
  }));
};

// プロジェクト管理クラス
export class ProjectManager {
  constructor() {
    this.projects = this.loadProjects();
    this.currentProjectId = this.loadCurrentProjectId();
  }

  // プロジェクト一覧を取得
  getProjects() {
    return this.projects;
  }

  // 現在のプロジェクトを取得
  getCurrentProject() {
    if (!this.currentProjectId || !this.projects[this.currentProjectId]) {
      // デフォルトプロジェクトがない場合は作成
      const defaultProject = this.createProject('メインプロジェクト', '新規事業');
      this.setCurrentProject(defaultProject.id);
      return defaultProject;
    }
    return this.projects[this.currentProjectId];
  }

  // プロジェクトを作成
  createProject(name, businessType = '', description = '') {
    const projectId = `project-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newProject = {
      id: projectId,
      name: name,
      businessType: businessType,
      description: description,
      openingDate: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tasks: createDefaultTasks(),
      settings: {
        notifications: true,
        theme: 'default'
      }
    };

    this.projects[projectId] = newProject;
    this.saveProjects();
    return newProject;
  }

  // プロジェクトを更新
  updateProject(projectId, updates) {
    if (this.projects[projectId]) {
      this.projects[projectId] = {
        ...this.projects[projectId],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      this.saveProjects();
      return this.projects[projectId];
    }
    return null;
  }

  // プロジェクトを削除
  deleteProject(projectId) {
    if (this.projects[projectId]) {
      delete this.projects[projectId];
      
      // 削除したプロジェクトが現在選択中の場合、別のプロジェクトを選択
      if (this.currentProjectId === projectId) {
        const remainingProjects = Object.keys(this.projects);
        if (remainingProjects.length > 0) {
          this.setCurrentProject(remainingProjects[0]);
        } else {
          this.currentProjectId = null;
        }
      }
      
      this.saveProjects();
      return true;
    }
    return false;
  }

  // 現在のプロジェクトを設定
  setCurrentProject(projectId) {
    if (this.projects[projectId]) {
      this.currentProjectId = projectId;
      this.saveCurrentProjectId();
      return true;
    }
    return false;
  }

  // プロジェクトのタスクを更新
  updateProjectTasks(projectId, tasks) {
    if (this.projects[projectId]) {
      this.projects[projectId].tasks = tasks;
      this.projects[projectId].updatedAt = new Date().toISOString();
      this.saveProjects();
      return true;
    }
    return false;
  }

  // タスクの完了状態を切り替え
  toggleTaskComplete(projectId, taskId) {
    const project = this.projects[projectId];
    if (project) {
      const taskIndex = project.tasks.findIndex(task => task.id === taskId);
      if (taskIndex !== -1) {
        project.tasks[taskIndex].completed = !project.tasks[taskIndex].completed;
        project.updatedAt = new Date().toISOString();
        this.saveProjects();
        return project.tasks[taskIndex];
      }
    }
    return null;
  }

  // プロジェクトの進捗を計算
  getProjectProgress(projectId) {
    const project = this.projects[projectId];
    if (project && project.tasks.length > 0) {
      const completedTasks = project.tasks.filter(task => task.completed).length;
      return Math.round((completedTasks / project.tasks.length) * 100);
    }
    return 0;
  }

  // プロジェクト統計を取得
  getProjectStats(projectId) {
    const project = this.projects[projectId];
    if (!project) return null;

    const totalTasks = project.tasks.length;
    const completedTasks = project.tasks.filter(task => task.completed).length;
    const remainingTasks = totalTasks - completedTasks;
    
    // 優先度別の統計
    const highPriorityTasks = project.tasks.filter(task => task.priority === 'high').length;
    const completedHighPriority = project.tasks.filter(task => task.priority === 'high' && task.completed).length;
    
    // カテゴリー別の進捗
    const categoryProgress = {};
    const categories = [...new Set(project.tasks.map(task => task.category))];
    
    categories.forEach(category => {
      const categoryTasks = project.tasks.filter(task => task.category === category);
      const categoryCompleted = categoryTasks.filter(task => task.completed).length;
      categoryProgress[category] = {
        total: categoryTasks.length,
        completed: categoryCompleted,
        progress: categoryTasks.length > 0 ? Math.round((categoryCompleted / categoryTasks.length) * 100) : 0
      };
    });

    return {
      totalTasks,
      completedTasks,
      remainingTasks,
      progress: this.getProjectProgress(projectId),
      highPriorityTasks,
      completedHighPriority,
      categoryProgress,
      lastUpdated: project.updatedAt
    };
  }

  // データの保存
  saveProjects() {
    try {
      localStorage.setItem('businessStartupProjects', JSON.stringify(this.projects));
    } catch (error) {
      console.error('プロジェクトデータの保存に失敗しました:', error);
    }
  }

  saveCurrentProjectId() {
    try {
      localStorage.setItem('currentProjectId', this.currentProjectId);
    } catch (error) {
      console.error('現在のプロジェクトIDの保存に失敗しました:', error);
    }
  }

  // データの読み込み
  loadProjects() {
    try {
      const saved = localStorage.getItem('businessStartupProjects');
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error('プロジェクトデータの読み込みに失敗しました:', error);
      return {};
    }
  }

  loadCurrentProjectId() {
    try {
      return localStorage.getItem('currentProjectId');
    } catch (error) {
      console.error('現在のプロジェクトIDの読み込みに失敗しました:', error);
      return null;
    }
  }

  // データのエクスポート
  exportProject(projectId) {
    const project = this.projects[projectId];
    if (project) {
      const exportData = {
        ...project,
        exportedAt: new Date().toISOString(),
        version: '1.0'
      };
      return JSON.stringify(exportData, null, 2);
    }
    return null;
  }

  // データのインポート
  importProject(projectData) {
    try {
      const project = typeof projectData === 'string' ? JSON.parse(projectData) : projectData;
      
      // 新しいIDを生成して重複を避ける
      const newProjectId = `project-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      project.id = newProjectId;
      project.importedAt = new Date().toISOString();
      project.updatedAt = new Date().toISOString();
      
      // タスクIDも新しく生成
      project.tasks = project.tasks.map(task => ({
        ...task,
        id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      }));

      this.projects[newProjectId] = project;
      this.saveProjects();
      return project;
    } catch (error) {
      console.error('プロジェクトのインポートに失敗しました:', error);
      return null;
    }
  }

  // 全データのリセット
  resetAllData() {
    this.projects = {};
    this.currentProjectId = null;
    localStorage.removeItem('businessStartupProjects');
    localStorage.removeItem('currentProjectId');
  }
}

// シングルトンインスタンス
export const projectManager = new ProjectManager();