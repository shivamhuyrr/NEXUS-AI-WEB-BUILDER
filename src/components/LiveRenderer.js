import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  Code,
  Sparkles,
  Edit3,
  Eye,
  Loader2,
  ChevronRight,
  Terminal,
  Code2,
  Lightbulb,
  LogIn,
  LogOut,
  History,
  Plus,
  Trash2,
  MessageSquare,
  User as UserIcon,
} from 'lucide-react';
import StreamingLivePreview from './StreamingLivePreview';
import { generateWebsite, modifyWebsite } from '../services/aiService';
import { useAppContext } from '../context/AppContext';
import '../styles/LiveRenderer.css';
import { getParameters } from 'codesandbox/lib/api/define';

// Function to open the generated site in CodeSandbox
function openInCodeSandbox(html, css, js = '') {
  const parameters = getParameters({
    files: {
      'index.html': { content: html },
      'styles.css': { content: css },
      'index.js': { content: js || 'console.log("Ready to use!")' },
    },
  });

  const form = document.createElement('form');
  form.action = 'https://codesandbox.io/api/v1/sandboxes/define';
  form.method = 'POST';
  form.target = '_blank';

  const input = document.createElement('input');
  input.type = 'hidden';
  input.name = 'parameters';
  input.value = parameters;

  form.appendChild(input);
  document.body.appendChild(form);
  form.submit();
  document.body.removeChild(form);
}

function prepareHtmlForSandbox(html) {
  if (!html.includes('href="styles.css"')) {
    if (html.includes('</head>')) {
      return html.replace(
        '</head>',
        '<link rel="stylesheet" href="styles.css"></head>'
      );
    }
    return `<link rel="stylesheet" href="styles.css">\n${html}`;
  }
  return html;
}

function formatBuildTitle(prompt) {
  const clean = prompt.trim();
  return clean.length > 42 ? `${clean.slice(0, 42)}...` : clean;
}

const LiveRenderer = ({ onNavigateHome }) => {
  const {
    theme,
    toggleTheme,
    user,
    openAuthModal,
    signOut,
    builds,
    saveBuild,
    deleteBuild,
  } = useAppContext();

  const [userInput, setUserInput] = useState('');
  const [modifyInput, setModifyInput] = useState('');
  const [htmlCode, setHtmlCode] = useState('');
  const [cssCode, setCssCode] = useState('');
  const [activeBuildId, setActiveBuildId] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [showHistory, setShowHistory] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(null);
  const [generationProgress, setGenerationProgress] = useState(0);
  const streamEndTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (streamEndTimerRef.current) clearTimeout(streamEndTimerRef.current);
    };
  }, []);

  // Simulated progress calculator
  useEffect(() => {
    let progressInterval;

    if (isStreaming) {
      setGenerationProgress(0);
      progressInterval = setInterval(() => {
        setGenerationProgress((prevProgress) => {
          if (prevProgress >= 90) {
            return Math.min(prevProgress + 0.2, 99.9);
          } else if (prevProgress >= 75) {
            return prevProgress + 0.5;
          } else if (prevProgress >= 50) {
            return prevProgress + 0.8;
          } else if (prevProgress >= 25) {
            return prevProgress + 1.0;
          }
          return prevProgress + 1.5;
        });
      }, 100);
    } else {
      setGenerationProgress((prev) => (prev > 0 && prev < 100 ? 100 : prev));
    }

    return () => {
      if (progressInterval) clearInterval(progressInterval);
    };
  }, [isStreaming]);

  const handleNewBuild = useCallback(() => {
    setActiveBuildId(null);
    setChatMessages([]);
    setUserInput('');
    setModifyInput('');
    setHtmlCode('');
    setCssCode('');
    setError(null);
  }, []);

  const handleSelectBuild = useCallback((build) => {
    setActiveBuildId(build.id);
    setHtmlCode(build.htmlCode || '');
    setCssCode(build.cssCode || '');
    setChatMessages(build.messages || []);
    setError(null);
  }, []);

  const handleDeleteBuild = useCallback(
    (e, buildId) => {
      e.stopPropagation();
      deleteBuild(buildId);
      if (activeBuildId === buildId) {
        handleNewBuild();
      }
    },
    [deleteBuild, activeBuildId, handleNewBuild]
  );

  const handleGenerateWebsite = useCallback(async () => {
    if (!userInput.trim()) {
      setError('Please enter a website description');
      return;
    }

    const promptText = userInput.trim();
    const buildId = `build_${Date.now()}`;
    const initialMessages = [
      { role: 'user', text: promptText, timestamp: new Date().toISOString() },
    ];

    setIsLoading(true);
    setError(null);
    setHtmlCode('');
    setCssCode('');
    setActiveBuildId(buildId);
    setChatMessages(initialMessages);
    setIsStreaming(true);

    let latestHtml = '';
    let latestCss = '';

    try {
      await generateWebsite(promptText, ({ html, css }) => {
        latestHtml = html;
        latestCss = css;
        setHtmlCode(html);
        setCssCode(css);
      });

      const updatedMessages = [
        ...initialMessages,
        {
          role: 'assistant',
          text: 'Generated website layout and styles.',
          timestamp: new Date().toISOString(),
        },
      ];
      setChatMessages(updatedMessages);
      saveBuild({
        id: buildId,
        title: formatBuildTitle(promptText),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: updatedMessages,
        htmlCode: latestHtml,
        cssCode: latestCss,
      });
    } catch (err) {
      setError('Failed to generate website: ' + err.message);
      console.error('Error generating website:', err);
    } finally {
      setIsLoading(false);
      if (streamEndTimerRef.current) clearTimeout(streamEndTimerRef.current);
      streamEndTimerRef.current = setTimeout(() => {
        setIsStreaming(false);
      }, 1000);
    }
  }, [userInput, saveBuild]);

  const handleModifyWebsite = useCallback(async () => {
    if (!modifyInput.trim()) {
      setError('Please enter a modification description');
      return;
    }
    if (!htmlCode) {
      setError('Please generate a website first');
      return;
    }

    const modText = modifyInput.trim();
    const targetBuildId = activeBuildId || `build_${Date.now()}`;
    const nextMessages = [
      ...chatMessages,
      { role: 'user', text: modText, timestamp: new Date().toISOString() },
    ];

    setIsLoading(true);
    setError(null);
    setChatMessages(nextMessages);
    setIsStreaming(true);

    let latestHtml = htmlCode;
    let latestCss = cssCode;

    try {
      await modifyWebsite(modText, htmlCode, cssCode, ({ html, css }) => {
        latestHtml = html;
        latestCss = css;
        setHtmlCode(html);
        setCssCode(css);
      });

      const finalMessages = [
        ...nextMessages,
        {
          role: 'assistant',
          text: 'Applied requested modifications.',
          timestamp: new Date().toISOString(),
        },
      ];
      setChatMessages(finalMessages);
      setActiveBuildId(targetBuildId);
      setModifyInput('');
      saveBuild({
        id: targetBuildId,
        title: formatBuildTitle(finalMessages[0]?.text || modText),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: finalMessages,
        htmlCode: latestHtml,
        cssCode: latestCss,
      });
    } catch (err) {
      setError('Failed to modify website: ' + err.message);
      console.error('Error modifying website:', err);
    } finally {
      setIsLoading(false);
      if (streamEndTimerRef.current) clearTimeout(streamEndTimerRef.current);
      streamEndTimerRef.current = setTimeout(() => {
        setIsStreaming(false);
      }, 1000);
    }
  }, [modifyInput, htmlCode, cssCode, activeBuildId, chatMessages, saveBuild]);

  return (
    <div className="builder-container">
      {/* Navigation Header */}
      <nav className="builder-nav">
        <div className="nav-content">
          <button
            type="button"
            onClick={onNavigateHome}
            className="logo-button interactive-btn"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
            </div>
            <span className="font-display text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Nexus AI
            </span>
          </button>

          <div className="nav-actions">
            {isStreaming && (
              <div className="streaming-indicator">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowHistory((prev) => !prev)}
              className="secondary-button px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5"
              title="Toggle build history"
            >
              <History className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">History</span>
              <span className="px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-[11px]">
                {builds.length}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="interactive-btn p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <Lightbulb className={`w-4 h-4 ${theme === 'light' ? 'text-amber-500' : 'text-zinc-300'}`} />
            </button>

            {user ? (
              <>
                <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <UserIcon className="w-3.5 h-3.5" />
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  className="secondary-button px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openAuthModal}
                className="secondary-button px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Builder Interface */}
      <div className="builder-content">
        {/* Personalized History & Previous Builds Sidebar */}
        {showHistory && (
          <aside className="history-sidebar">
            <div className="history-header">
              <h3>{user ? `${user.name}'s Builds` : 'Session Builds'}</h3>
              <button
                type="button"
                onClick={handleNewBuild}
                className="secondary-button px-2.5 py-1 rounded-md text-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                New
              </button>
            </div>

            {!user && (
              <button
                type="button"
                onClick={openAuthModal}
                className="mb-3 w-full text-left px-3 py-2 rounded-md text-xs bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/15 transition-colors cursor-pointer"
              >
                Sign in to sync your personalized chat history &amp; builds.
              </button>
            )}

            <div className="history-list">
              {builds.length === 0 ? (
                <p className="text-xs text-zinc-500 py-4 text-center">
                  No previous builds yet. Generate a website to save it here.
                </p>
              ) : (
                builds.map((build) => (
                  <div
                    key={build.id}
                    onClick={() => handleSelectBuild(build)}
                    className={`history-item ${activeBuildId === build.id ? 'active' : ''}`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleSelectBuild(build);
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {build.title}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">
                        {new Date(build.updatedAt || build.createdAt).toLocaleDateString()} ·{' '}
                        {build.messages?.length || 0} msgs
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteBuild(e, build.id)}
                      className="p-1 rounded text-zinc-400 hover:text-red-500 cursor-pointer"
                      aria-label={`Delete ${build.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </aside>
        )}

        {/* Input Panel */}
        <div className="input-panel">
          {/* Website Description Section */}
          <div className="input-section generate-section">
            <div className="section-header">
              <div className="header-icon">
                <Sparkles className="w-4 h-4" />
              </div>
              <h2>Website Description</h2>
            </div>
            <p className="section-description">
              Describe your dream website and watch AI bring it to life
            </p>
            <div className="input-group">
              <textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="A modern portfolio website with a dark theme, hero section, project showcase grid, and contact form..."
                className="builder-textarea"
                disabled={isStreaming}
              />
              <button
                type="button"
                onClick={handleGenerateWebsite}
                disabled={isLoading || isStreaming}
                className="generate-button"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Terminal className="w-4 h-4" />
                    Generate Website
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Modify Website Section */}
          <div className="input-section modify-section">
            <div className="section-header">
              <div className="header-icon modify-icon">
                <Edit3 className="w-4 h-4" />
              </div>
              <h2>Modify Website</h2>
            </div>
            <p className="section-description">
              Fine-tune your website with specific changes
            </p>
            <div className="input-group">
              <textarea
                value={modifyInput}
                onChange={(e) => setModifyInput(e.target.value)}
                placeholder="Add a testimonials section, change the color scheme to blue..."
                className="builder-textarea"
                disabled={isStreaming || !htmlCode}
              />
              <button
                type="button"
                onClick={handleModifyWebsite}
                disabled={isLoading || isStreaming || !htmlCode}
                className="modify-button"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Edit3 className="w-4 h-4" />
                    Apply Changes
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Active Build Chat History */}
          {chatMessages.length > 0 && (
            <div className="input-section">
              <div className="section-header">
                <div className="header-icon">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h2>Chat History</h2>
              </div>
              <div className="chat-history-list mt-2">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`chat-bubble ${msg.role}`}>
                    <span className="font-semibold mr-1.5">
                      {msg.role === 'user' ? (user?.name || 'You') : 'Nexus AI'}:
                    </span>
                    <span>{msg.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="error-message">
              <div className="error-icon">!</div>
              {error}
            </div>
          )}
        </div>

        {/* Preview Panel */}
        <div className="preview-panel">
          <div className="preview-header">
            <div className="header-icon preview-icon">
              <Eye className="w-4 h-4" />
            </div>
            <h2>Live Preview</h2>
            <div className="preview-status">
              {isStreaming ? (
                <>
                  <div className="status-dot streaming"></div>
                  <span>Generating ({Math.round(generationProgress)}%)</span>
                </>
              ) : htmlCode ? (
                <>
                  <div className="status-dot complete"></div>
                  <span>Ready</span>
                </>
              ) : (
                <>
                  <div className="status-dot waiting"></div>
                  <span>Waiting</span>
                </>
              )}
            </div>
          </div>

          <div className="preview-window">
            <StreamingLivePreview
              htmlCode={htmlCode}
              cssCode={cssCode}
              isGenerating={isStreaming}
              generationProgress={generationProgress}
            />
          </div>

          {htmlCode && !isStreaming && (
            <button
              type="button"
              onClick={() =>
                openInCodeSandbox(prepareHtmlForSandbox(htmlCode), cssCode)
              }
              className="codesandbox-button"
            >
              <Code className="w-4 h-4" />
              Open in CodeSandbox
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveRenderer;
