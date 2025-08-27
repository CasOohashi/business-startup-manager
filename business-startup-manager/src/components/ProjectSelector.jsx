import React, { useState, useEffect } from 'react';
import { Plus, ChevronDown, Building2, Calendar, MoreVertical, Edit2, Trash2, Download, Upload } from 'lucide-react';
import { projectManager } from '../data/projectManager';

const ProjectSelector = ({ currentProject, onProjectChange, onProjectUpdate }) => {
  const [projects, setProjects] = useState({});
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showProjectMenu, setShowProjectMenu] = useState(null);
  const [newProjectForm, setNewProjectForm] = useState({
    name: '',
    businessType: '',
    description: ''
  });

  useEffect(() => {
    refreshProjects();
  }, []);

  const refreshProjects = () => {
    setProjects(projectManager.getProjects());
  };

  const handleCreateProject = () => {
    if (newProjectForm.name.trim()) {
      const newProject = projectManager.createProject(
        newProjectForm.name.trim(),
        newProjectForm.businessType.trim(),
        newProjectForm.description.trim()
      );
      
      projectManager.setCurrentProject(newProject.id);
      onProjectChange(newProject);
      refreshProjects();
      setShowNewProjectModal(false);
      setNewProjectForm({ name: '', businessType: '', description: '' });
    }
  };

  const handleProjectSelect = (project) => {
    projectManager.setCurrentProject(project.id);
    onProjectChange(project);
    setShowDropdown(false);
  };

  const handleDeleteProject = (projectId, event) => {
    event.stopPropagation();
    
    if (window.confirm('このプロジェクトを削除しますか？この操作は取り消せません。')) {
      projectManager.deleteProject(projectId);
      const remainingProjects = projectManager.getProjects();
      const projectKeys = Object.keys(remainingProjects);
      
      if (projectKeys.length > 0) {
        const newCurrentProject = remainingProjects[projectKeys[0]];
        onProjectChange(newCurrentProject);
      } else {
        // 新しいプロジェクトを作成
        const defaultProject = projectManager.createProject('新しいプロジェクト', '新規事業');
        onProjectChange(defaultProject);
      }
      
      refreshProjects();
    }
    setShowProjectMenu(null);
  };

  const handleExportProject = (projectId, event) => {
    event.stopPropagation();
    const exportData = projectManager.exportProject(projectId);
    if (exportData) {
      const blob = new Blob([exportData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const project = projects[projectId];
      a.href = url;
      a.download = `${project.name}_backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
    setShowProjectMenu(null);
  };

  const handleImportProject = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedProject = projectManager.importProject(e.target.result);
          if (importedProject) {
            projectManager.setCurrentProject(importedProject.id);
            onProjectChange(importedProject);
            refreshProjects();
            alert('プロジェクトが正常にインポートされました。');
          } else {
            alert('プロジェクトのインポートに失敗しました。');
          }
        } catch (error) {
          alert('無効なファイル形式です。');
        }
      };
      reader.readAsText(file);
    }
  };

  const getProjectStats = (projectId) => {
    return projectManager.getProjectStats(projectId);
  };

  const projectList = Object.values(projects);

  return (
    <div className="project-selector">
      <div className="project-selector-header">
        <h2>プロジェクト管理</h2>
        <div className="project-actions">
          <label className="import-button">
            <Upload size={20} />
            インポート
            <input
              type="file"
              accept=".json"
              onChange={handleImportProject}
              style={{ display: 'none' }}
            />
          </label>
          <button
            className="new-project-button"
            onClick={() => setShowNewProjectModal(true)}
          >
            <Plus size={20} />
            新規プロジェクト
          </button>
        </div>
      </div>

      {/* Current Project Display */}
      {currentProject && (
        <div className="current-project">
          <div 
            className="project-dropdown-trigger"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="project-info">
              <Building2 size={24} className="project-icon" />
              <div>
                <h3>{currentProject.name}</h3>
                <span className="project-type">{currentProject.businessType || '未設定'}</span>
              </div>
            </div>
            <ChevronDown size={20} className={`dropdown-arrow ${showDropdown ? 'open' : ''}`} />
          </div>

          {showDropdown && (
            <div className="project-dropdown">
              <div className="project-list">
                {projectList.map((project) => {
                  const stats = getProjectStats(project.id);
                  return (
                    <div
                      key={project.id}
                      className={`project-item ${project.id === currentProject.id ? 'active' : ''}`}
                      onClick={() => handleProjectSelect(project)}
                    >
                      <div className="project-item-info">
                        <h4>{project.name}</h4>
                        <span className="project-meta">
                          {project.businessType} • {stats?.progress || 0}% 完了
                        </span>
                        {project.openingDate && (
                          <span className="project-date">
                            <Calendar size={14} />
                            開業予定: {new Date(project.openingDate).toLocaleDateString('ja-JP')}
                          </span>
                        )}
                      </div>
                      <div className="project-item-actions">
                        <button
                          className="project-menu-button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowProjectMenu(showProjectMenu === project.id ? null : project.id);
                          }}
                        >
                          <MoreVertical size={16} />
                        </button>
                        {showProjectMenu === project.id && (
                          <div className="project-menu">
                            <button onClick={(e) => handleExportProject(project.id, e)}>
                              <Download size={16} />
                              エクスポート
                            </button>
                            <button
                              onClick={(e) => handleDeleteProject(project.id, e)}
                              className="danger"
                              disabled={projectList.length === 1}
                            >
                              <Trash2 size={16} />
                              削除
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* New Project Modal */}
      {showNewProjectModal && (
        <div className="modal-overlay" onClick={() => setShowNewProjectModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>新しいプロジェクトを作成</h3>
            <div className="form-group">
              <label>プロジェクト名 *</label>
              <input
                type="text"
                value={newProjectForm.name}
                onChange={(e) => setNewProjectForm({...newProjectForm, name: e.target.value})}
                placeholder="例: カフェ開業プロジェクト"
                autoFocus
              />
            </div>
            <div className="form-group">
              <label>事業種別</label>
              <input
                type="text"
                value={newProjectForm.businessType}
                onChange={(e) => setNewProjectForm({...newProjectForm, businessType: e.target.value})}
                placeholder="例: 飲食業、IT事業、小売業"
              />
            </div>
            <div className="form-group">
              <label>プロジェクト説明</label>
              <textarea
                value={newProjectForm.description}
                onChange={(e) => setNewProjectForm({...newProjectForm, description: e.target.value})}
                placeholder="プロジェクトの詳細説明（任意）"
                rows="3"
              />
            </div>
            <div className="modal-actions">
              <button
                className="cancel-button"
                onClick={() => setShowNewProjectModal(false)}
              >
                キャンセル
              </button>
              <button
                className="create-button"
                onClick={handleCreateProject}
                disabled={!newProjectForm.name.trim()}
              >
                作成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectSelector;