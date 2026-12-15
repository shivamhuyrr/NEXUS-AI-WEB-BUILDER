import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import '../styles/AIStepVisualizer.css';

const steps = [
  {
    id: 'analyze',
    title: 'Analyzing your request',
    description: 'Extracting key requirements and design goals',
    insights: [
      'Identifying page structure based on content needs',
      'Determining appropriate color scheme from request',
      'Considering target audience and purpose',
      'Extracting brand personality elements'
    ]
  },
  {
    id: 'plan',
    title: 'Planning layout structure',
    description: 'Organizing content for optimal user experience',
    insights: [
      'Arranging sections based on information hierarchy',
      'Creating logical navigation flow',
      'Planning responsive layout strategy',
      'Positioning content for balanced visual weight'
    ]
  },
  {
    id: 'design',
    title: 'Designing visual elements',
    description: 'Creating cohesive aesthetic and interactions',
    insights: [
      'Selecting typography for readability and style',
      'Creating visual hierarchy through spacing and size',
      'Designing UI components with consistent styling',
      'Adding subtle transitions and states'
    ]
  },
  {
    id: 'code',
    title: 'Writing clean code',
    description: 'Implementing designs with semantic HTML and CSS',
    insights: [
      'Using semantic HTML elements for accessibility',
      'Writing efficient CSS with modern techniques',
      'Implementing responsive design patterns',
      'Organizing code for maintainability'
    ]
  }
];

/**
 * Displays the current AI generation stage and progress.
 */
const AIStepVisualizer = ({ isActive = false, progress = 0 }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [activeInsight, setActiveInsight] = useState(steps[0].insights[0]);
  const timerRef = useRef(null);
  const insightTimerRef = useRef(null);

  // Reset state whenever a new generation starts or stops
  useEffect(() => {
    if (!isActive) {
      setCurrentStepIndex(0);
      setCompletedSteps([]);
      setActiveInsight(steps[0].insights[0]);
    }
  }, [isActive]);

  // Fallback timer so steps advance even if progress updates slowly
  useEffect(() => {
    if (!isActive) return;

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev >= steps.length - 1) return prev;
        setCompletedSteps(done => (done.includes(prev) ? done : [...done, prev]));
        return prev + 1;
      });
    }, 8000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  // Advance steps based on progress
  useEffect(() => {
    if (!isActive) return;

    const totalSteps = steps.length;
    const stepSize = 100 / totalSteps;
    const targetStepIndex = Math.min(
      Math.floor(Math.max(1, progress) / stepSize),
      totalSteps - 1
    );

    if (targetStepIndex > currentStepIndex) {
      setCompletedSteps(prev => {
        const next = new Set(prev);
        for (let i = 0; i < targetStepIndex; i += 1) {
          next.add(i);
        }
        return Array.from(next);
      });
      setCurrentStepIndex(targetStepIndex);
    }

    if (progress >= 99) {
      setCompletedSteps(Array.from({ length: totalSteps }, (_, i) => i));
      setCurrentStepIndex(totalSteps - 1);
    }
  }, [isActive, progress, currentStepIndex]);

  // Cycle through insights for the current step
  useEffect(() => {
    if (!isActive) return;

    const currentInsights = steps[currentStepIndex]?.insights || [];
    if (currentInsights.length === 0) return;

    setActiveInsight(currentInsights[0]);

    if (insightTimerRef.current) clearInterval(insightTimerRef.current);

    insightTimerRef.current = setInterval(() => {
      setActiveInsight(prev => {
        const idx = currentInsights.indexOf(prev);
        if (idx === -1 || idx === currentInsights.length - 1) {
          return currentInsights[0];
        }
        return currentInsights[idx + 1];
      });
    }, 3000);

    return () => {
      if (insightTimerRef.current) clearInterval(insightTimerRef.current);
    };
  }, [isActive, currentStepIndex]);

  if (!isActive) return null;

  return (
    <div className="ai-visualizer-overlay">
      <div className="ai-visualizer-container">
        <div className="visualizer-progress">
          <div className="visualizer-steps">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`visualizer-step ${index === currentStepIndex ? 'active' : ''} ${completedSteps.includes(index) ? 'completed' : ''}`}
              >
                <div className="step-indicator">
                  {completedSteps.includes(index) ? (
                    <CheckCircle className="check-icon" size={16} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <div className="step-label">{step.title}</div>
                <div className="progress-line"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="step-panel">
          <div className="panel-content">
            <div className="step-number">
              <span>{currentStepIndex + 1}</span>
            </div>
            <div className="step-content">
              <h3>{steps[currentStepIndex]?.title}</h3>
              <p className="step-desc">{steps[currentStepIndex]?.description}</p>

              <div className="insight-box">
                <ArrowRight size={12} className="insight-arrow" />
                <p className="insight-text">{activeInsight}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="progress-indicator">
          <span className="progress-text">{Math.round(progress)}% complete</span>
        </div>
      </div>
    </div>
  );
};

export default AIStepVisualizer;
