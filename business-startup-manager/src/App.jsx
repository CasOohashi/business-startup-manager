import React, { useState, useEffect } from 'react';
import { Building2, Calendar, Target, Menu, X } from 'lucide-react';
import ProgressBar from './components/ProgressBar';
import TaskList from './components/TaskList';
import ProjectSelector from './components/ProjectSelector';
import { calculateProgress } from './data/businessTasks';
import { projectManager } from './data/projectManager';
import './App.css';

function App() {
  const [currentProject, setCurrentProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [progress, setProgress] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // プロジェクトデータの初期化
  useEffect(() => {
    const project = projectManager.getCurrentProject();
    setCurrentProject(project);
    setTasks(project.tasks);
    setProgress(calculateProgress(project.tasks));
  }, []);

  // プロジェクト変更時の処理
  const handleProjectChange = (project) => {
    setCurrentProject(project);
    setTasks(project.tasks);
    setProgress(calculateProgress(project.tasks));
    setShowMobileMenu(false);
  };

  // プロジェクト情報の更新
  const handleProjectUpdate = (updates) => {
    if (currentProject) {
      const updatedProject = projectManager.updateProject(currentProject.id, updates);
      setCurrentProject(updatedProject);
    }
  };

  // タスクの完了状態を切り替える
  const toggleTaskComplete = (taskId) => {
    if (currentProject) {
      const updatedTask = projectManager.toggleTaskComplete(currentProject.id, taskId);
      if (updatedTask) {
        const updatedTasks = tasks.map(task =>
          task.id === taskId ? updatedTask : task
        );
        setTasks(updatedTasks);
        setProgress(calculateProgress(updatedTasks));
        
        // プロジェクト情報も更新
        const updatedProject = projectManager.getCurrentProject();
        setCurrentProject(updatedProject);
      }
    }
  };

  // 事業名の更新
  const handleBusinessNameChange = (name) => {
    handleProjectUpdate({ name });
  };

  // 開業日の更新
  const handleOpeningDateChange = (openingDate) => {
    handleProjectUpdate({ openingDate });
  };

  // データをリセット
  const resetAllData = () => {
    if (window.confirm('すべてのプロジェクトデータをリセットしますか？この操作は取り消せません。')) {
      projectManager.resetAllData();
      
      // 新しいデフォルトプロジェクトを作成
      const defaultProject = projectManager.createProject('メインプロジェクト', '新規事業');
      projectManager.setCurrentProject(defaultProject.id);
      
      setCurrentProject(defaultProject);
      setTasks(defaultProject.tasks);
      setProgress(calculateProgress(defaultProject.tasks));
    }
  };

  // 開業日までの日数を計算
  const getDaysUntilOpening = () => {
    if (!currentProject?.openingDate) return null;
    const today = new Date();
    const opening = new Date(currentProject.openingDate);
    const diffTime = opening - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilOpening = getDaysUntilOpening();

  if (!currentProject) {
    return <div className="app-loading">プロジェクトを読み込み中...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <button 
              className="mobile-menu-toggle"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Building2 size={32} className="app-icon" />
            <div>
              <h1 className="app-title">開業準備管理</h1>
              <p className="app-subtitle">ビジネスローンチまでのステップを管理</p>
            </div>
          </div>
          <div className="header-actions">
            <button onClick={resetAllData} className="reset-button">
              全データリセット
            </button>
          </div>
        </div>
      </header>

      <div className="app-body">
        {/* サイドバー / モバイルメニュー */}
        <aside className={`app-sidebar ${showMobileMenu ? 'mobile-open' : ''}`}>
          <ProjectSelector 
            currentProject={currentProject}
            onProjectChange={handleProjectChange}
            onProjectUpdate={handleProjectUpdate}
          />
        </aside>

        <main className="app-main">
          {/* プロジェクト情報 */}
          <section className="business-info">
            <h2><Target size={24} /> プロジェクト情報</h2>
            <div className="info-grid">
              <div className="info-item">
                <label htmlFor="business-name">プロジェクト名</label>
                <input
                  id="business-name"
                  type="text"
                  value={currentProject.name}
                  onChange={(e) => handleBusinessNameChange(e.target.value)}
                  placeholder="プロジェクト名を入力してください"
                  className="info-input"
                />
              </div>
              <div className="info-item">
                <label htmlFor="business-type">事業種別</label>
                <input
                  id="business-type"
                  type="text"
                  value={currentProject.businessType || ''}
                  onChange={(e) => handleProjectUpdate({ businessType: e.target.value })}
                  placeholder="例: 飲食業、IT事業、小売業"
                  className="info-input"
                />
              </div>
              <div className="info-item">
                <label htmlFor="opening-date">開業予定日</label>
                <input
                  id="opening-date"
                  type="date"
                  value={currentProject.openingDate || ''}
                  onChange={(e) => handleOpeningDateChange(e.target.value)}
                  className="info-input"
                />
              </div>
              {daysUntilOpening !== null && (
                <div className="info-item">
                  <div className="days-until-opening">
                    <Calendar size={20} />
                    <span>
                      {daysUntilOpening > 0
                        ? `開業まで ${daysUntilOpening} 日`
                        : daysUntilOpening === 0
                        ? '今日が開業日です！'
                        : `開業から ${Math.abs(daysUntilOpening)} 日経過`
                      }
                    </span>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 進捗表示 */}
          <section className="progress-section">
            <ProgressBar progress={progress} />
          </section>

          {/* タスクリスト */}
          <section className="tasks-section">
            <TaskList
              tasks={tasks}
              onToggleComplete={toggleTaskComplete}
            />
          </section>
        </main>
      </div>

      <footer className="app-footer">
        <p>&copy; 2024 開業準備管理システム. すべての権利を保有します.</p>
      </footer>

      {/* モバイルオーバーレイ */}
      {showMobileMenu && (
        <div 
          className="mobile-overlay"
          onClick={() => setShowMobileMenu(false)}
        />
      )}
    </div>
  );
}

export default App;