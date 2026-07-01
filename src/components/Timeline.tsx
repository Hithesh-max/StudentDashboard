'use client';

import React, { useState, useEffect } from 'react';
import styles from './Timeline.module.css';
import { TimelineStage } from '../data';

interface TimelineProps {
  opportunityId: string;
  opportunityName: string;
  stages: TimelineStage[];
  onUploadFile: (opportunityId: string, stageName: string, fileName: string) => void;
}

export default function Timeline({ opportunityId, opportunityName, stages, onUploadFile }: TimelineProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  // Set default selected index to the first incomplete stage
  useEffect(() => {
    const firstIncomplete = stages.findIndex(s => s.status !== 'Completed');
    setSelectedIdx(firstIncomplete >= 0 ? firstIncomplete : stages.length - 1);
  }, [stages]);

  if (!stages || stages.length === 0) return null;

  // Calculate line completion percentage
  const lastCompletedIndex = stages.map(s => s.status).lastIndexOf('Completed');
  const percent = lastCompletedIndex >= 0 
    ? (lastCompletedIndex / (stages.length - 1)) * 100 
    : 0;

  const currentStage = stages[selectedIdx];

  const handleUploadSimulate = () => {
    if (!currentStage.fileNameRequired) return;
    setUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploading(false);
            onUploadFile(opportunityId, currentStage.stageName, currentStage.fileNameRequired || 'document.pdf');
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  return (
    <div className={`${styles.timelineContainer} glass-panel`}>
      <div className={styles.timelineTitleRow}>
        <span className={styles.timelineTitle}>{opportunityName} Progress Timeline</span>
        <span className={styles.stageBadge} style={{ 
          backgroundColor: 
            stages[stages.length - 1].status === 'Completed' ? 'rgba(16, 185, 129, 0.15)' : 
            stages.some(s => s.status === 'Pending') ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255,255,255,0.05)',
          color: 
            stages[stages.length - 1].status === 'Completed' ? 'var(--success)' : 
            stages.some(s => s.status === 'Pending') ? 'var(--warning)' : '#9ca3af'
        }}>
          {stages[stages.length - 1].status === 'Completed' ? 'Finished' : 'In Progress'}
        </span>
      </div>

      <div className={styles.progressTrack}>
        <div className={styles.progressLine}>
          <div 
            className={styles.progressLineFilled} 
            style={{ width: `${percent}%` }}
          />
        </div>

        {stages.map((stage, idx) => {
          let dotClass = styles.dotNotYet;
          let icon = '○';

          if (stage.status === 'Completed') {
            dotClass = styles.dotCompleted;
            icon = '✓';
          } else if (stage.status === 'Pending') {
            dotClass = styles.dotPending;
            icon = '●';
          } else if (stage.status === 'Failed') {
            dotClass = styles.dotFailed;
            icon = '✕';
          }

          const isActive = idx === selectedIdx;

          return (
            <div 
              key={idx} 
              className={`${styles.stepNode} ${isActive ? styles.stepNodeActive : ''}`}
              onClick={() => setSelectedIdx(idx)}
            >
              <div className={`${styles.dot} ${dotClass}`}>
                {icon}
              </div>
              <div className={styles.stepLabel}>
                {stage.stageName}
                {stage.deadline && (
                  <div className={styles.stepDate}>
                    {new Date(stage.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail card of selected stage */}
      <div className={styles.detailsBox}>
        <div className={styles.detailsHeader}>
          <strong style={{ color: 'white', fontSize: '0.9rem' }}>
            Stage {selectedIdx + 1}: {currentStage.stageName}
          </strong>
          <span className={styles.stageBadge} style={{
            backgroundColor: 
              currentStage.status === 'Completed' ? 'rgba(16, 185, 129, 0.15)' : 
              currentStage.status === 'Pending' ? 'rgba(245, 158, 11, 0.15)' : 
              currentStage.status === 'Failed' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255,255,255,0.05)',
            color: 
              currentStage.status === 'Completed' ? 'var(--success)' : 
              currentStage.status === 'Pending' ? 'var(--warning)' : 
              currentStage.status === 'Failed' ? 'var(--danger)' : '#6b7280'
          }}>
            {currentStage.status}
          </span>
        </div>

        <p className={styles.descText}>{currentStage.details || 'No additional details provided for this stage.'}</p>

        {currentStage.deadline && currentStage.status === 'Pending' && (
          <div style={{ fontSize: '0.8rem', color: 'var(--warning)', display: 'flex', gap: '0.25rem', marginTop: '0.25rem' }}>
            <span>⚠️</span>
            <span>
              Deadline: {new Date(currentStage.deadline).toLocaleString('en-US', { 
                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
              })}
              {currentStage.daysLeft !== undefined && ` (${currentStage.daysLeft} days remaining)`}
            </span>
          </div>
        )}

        {/* Simulated File Upload UI if stage requires it */}
        {currentStage.fileNameRequired && (
          <div className={styles.uploadSection}>
            <div className={styles.uploadLabel}>
              📋 Action Required: Upload document `<strong>{currentStage.fileNameRequired}</strong>`
            </div>

            {currentStage.status === 'Completed' ? (
              <div className={styles.fileSuccess}>
                <span>✅ File Uploaded successfully</span>
                <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>(proposal_final_v2.pdf)</span>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div className={styles.fileInputWrapper}>
                  <div 
                    className={styles.customFileBtn}
                    onClick={() => setSelectedFile(currentStage.fileNameRequired || null)}
                  >
                    {selectedFile ? `📂 ${selectedFile}` : '📎 Select File'}
                  </div>
                  {selectedFile && (
                    <button 
                      className={styles.submitUploadBtn}
                      onClick={handleUploadSimulate}
                      disabled={uploading}
                    >
                      {uploading ? `Uploading ${uploadProgress}%` : 'Upload'}
                    </button>
                  )}
                </div>
                {uploading && (
                  <div style={{ 
                    width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', 
                    borderRadius: '2px', overflow: 'hidden' 
                  }}>
                    <div style={{ 
                      width: `${uploadProgress}%`, height: '100%', background: 'var(--primary)',
                      transition: 'width 0.2s'
                    }} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
