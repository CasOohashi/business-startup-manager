import React from 'react';
import { CheckCircle, Circle, Clock, AlertCircle } from 'lucide-react';
import { categoryColors, priorityLevels } from '../data/businessTasks';

const TaskItem = ({ task, onToggleComplete }) => {
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertCircle size={16} className="priority-icon high" />;
      case 'medium':
        return <Clock size={16} className="priority-icon medium" />;
      case 'low':
        return <Circle size={16} className="priority-icon low" />;
      default:
        return null;
    }
  };

  const categoryColor = categoryColors[task.category] || '#6B7280';

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <div className="task-left">
          <button
            className="task-checkbox"
            onClick={() => onToggleComplete(task.id)}
            aria-label={task.completed ? 'タスクを未完了にする' : 'タスクを完了にする'}
          >
            {task.completed ? (
              <CheckCircle size={24} className="check-icon completed" />
            ) : (
              <Circle size={24} className="check-icon" />
            )}
          </button>
          <div className="task-info">
            <h3 className={`task-title ${task.completed ? 'completed-text' : ''}`}>
              {task.title}
            </h3>
            <div className="task-meta">
              <span 
                className="task-category"
                style={{ backgroundColor: categoryColor }}
              >
                {task.category}
              </span>
              <span className="task-months">
                開業{task.monthsBeforeOpening}ヶ月前
              </span>
              <span className="task-duration">
                所要時間: {task.estimatedDuration}
              </span>
            </div>
          </div>
        </div>
        <div className="task-right">
          <div className="task-priority">
            {getPriorityIcon(task.priority)}
            <span className={`priority-text ${task.priority}`}>
              {priorityLevels[task.priority]}
            </span>
          </div>
        </div>
      </div>
      <div className="task-description">
        <p>{task.description}</p>
      </div>
    </div>
  );
};

export default TaskItem;