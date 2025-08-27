import React from 'react';

const ProgressBar = ({ progress, className = '' }) => {
  return (
    <div className={`progress-container ${className}`}>
      <div className="progress-header">
        <h2 className="progress-title">全体進捗</h2>
        <span className="progress-percentage">{progress}%</span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="progress-status">
        {progress === 100 ? (
          <span className="status-complete">🎉 すべてのタスクが完了しました！</span>
        ) : progress >= 75 ? (
          <span className="status-almost">もう少しで完了です！</span>
        ) : progress >= 50 ? (
          <span className="status-halfway">順調に進んでいます</span>
        ) : progress > 0 ? (
          <span className="status-started">開業準備を開始しました</span>
        ) : (
          <span className="status-not-started">開業準備を始めましょう</span>
        )}
      </div>
    </div>
  );
};

export default ProgressBar;