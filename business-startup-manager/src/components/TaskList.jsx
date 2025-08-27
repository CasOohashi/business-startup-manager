import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Filter } from 'lucide-react';
import TaskItem from './TaskItem';
import { groupTasksByMonth, categoryColors } from '../data/businessTasks';

const TaskList = ({ tasks, onToggleComplete }) => {
  const [expandedMonths, setExpandedMonths] = useState(new Set([1, 2, 3])); // デフォルトで直近3ヶ月を展開
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [sortBy, setSortBy] = useState('month'); // month, priority, category

  // フィルタリング
  const filteredTasks = tasks.filter(task => {
    const categoryMatch = filterCategory === 'all' || task.category === filterCategory;
    const priorityMatch = filterPriority === 'all' || task.priority === filterPriority;
    return categoryMatch && priorityMatch;
  });

  // グループ化
  const tasksByMonth = groupTasksByMonth(filteredTasks);
  const months = Object.keys(tasksByMonth).sort((a, b) => parseInt(b) - parseInt(a));

  // カテゴリー一覧を取得
  const categories = [...new Set(tasks.map(task => task.category))];

  const toggleMonth = (month) => {
    const newExpanded = new Set(expandedMonths);
    if (newExpanded.has(month)) {
      newExpanded.delete(month);
    } else {
      newExpanded.add(month);
    }
    setExpandedMonths(newExpanded);
  };

  const getMonthLabel = (monthsBeforeOpening) => {
    if (monthsBeforeOpening === 0) return '開業月';
    return `開業${monthsBeforeOpening}ヶ月前`;
  };

  return (
    <div className="task-list">
      {/* フィルター・ソート */}
      <div className="task-controls">
        <div className="controls-header">
          <h3><Filter size={20} /> フィルター・並び替え</h3>
        </div>
        <div className="controls-grid">
          <div className="control-group">
            <label htmlFor="category-filter">カテゴリー</label>
            <select
              id="category-filter"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">すべて</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className="control-group">
            <label htmlFor="priority-filter">優先度</label>
            <select
              id="priority-filter"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="all">すべて</option>
              <option value="high">高</option>
              <option value="medium">中</option>
              <option value="low">低</option>
            </select>
          </div>
          <div className="control-group">
            <label htmlFor="sort-by">並び替え</label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="month">月順</option>
              <option value="priority">優先度順</option>
              <option value="category">カテゴリー順</option>
            </select>
          </div>
        </div>
      </div>

      {/* タスクリスト */}
      <div className="tasks-container">
        {months.length === 0 ? (
          <div className="no-tasks">
            <p>条件に合致するタスクがありません。</p>
          </div>
        ) : (
          months.map(month => {
            const monthTasks = tasksByMonth[month];
            const completedCount = monthTasks.filter(task => task.completed).length;
            const totalCount = monthTasks.length;
            const isExpanded = expandedMonths.has(parseInt(month));

            return (
              <div key={month} className="month-group">
                <div 
                  className="month-header"
                  onClick={() => toggleMonth(parseInt(month))}
                >
                  <div className="month-info">
                    {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                    <h3>{getMonthLabel(parseInt(month))}</h3>
                    <span className="task-count">
                      {completedCount}/{totalCount} 完了
                    </span>
                  </div>
                  <div className="month-progress">
                    <div className="month-progress-bar">
                      <div 
                        className="month-progress-fill"
                        style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
                {isExpanded && (
                  <div className="month-tasks">
                    {monthTasks.map(task => (
                      <TaskItem
                        key={task.id}
                        task={task}
                        onToggleComplete={onToggleComplete}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TaskList;