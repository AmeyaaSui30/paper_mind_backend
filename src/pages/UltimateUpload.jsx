import React, { useState, useRef, useCallback } from 'react';
import { Upload, X, Check, File, FileText, Camera, Link, Cloud, FolderOpen, Download, Eye, Trash2 } from 'lucide-react';
import './Upload.css';

const UltimateUpload = () => {
  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState('files');
  const [urlInput, setUrlInput] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [uploadMode, setUploadMode] = useState('single');
  const [processingOptions, setProcessingOptions] = useState({
    autoRename: false,
    compress: false,
    extractText: true,
    createBackup: false
  });

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const fileTypes = {
    'application/pdf': { icon: FileText, color: '#e53e3e', name: 'PDF' },
    'application/msword': { icon: FileText, color: '#2b6cb0', name: 'DOC' },
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { icon: FileText, color: '#2b6cb0', name: 'DOCX' },
    'text/plain': { icon: File, color: '#38a169', name: 'TXT' },
    'image/jpeg': { icon: Camera, color: '#d69e2e', name: 'JPG' },
    'image/png': { icon: Camera, color: '#d69e2e', name: 'PNG' },
    'image/gif': { icon: Camera, color: '#d69e2e', name: 'GIF' }
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  }, []);

  const handleFileInput = (e) => {
    const selectedFiles = Array.from(e.target.files);
    addFiles(selectedFiles);
  };

  const addFiles = (newFiles) => {
    const validTypes = Object.keys(fileTypes);
    const maxSize = uploadMode === 'batch' ? 50 * 1024 * 1024 : 10 * 1024 * 1024;

    const validFiles = newFiles.filter(file => {
      return validTypes.includes(file.type) && file.size <= maxSize;
    });

    const processedFiles = validFiles.map(file => ({
      file,
      id: Date.now() + Math.random(),
      name: processingOptions.autoRename ? generateSmartName(file.name) : file.name,
      size: file.size,
      type: file.type,
      status: 'ready',
      progress: 0,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      uploadedAt: null,
      compressed: false
    }));

    setFiles(prev => [...prev, ...processedFiles]);
  };

  const generateSmartName = (originalName) => {
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-');
    const extension = originalName.split('.').pop();
    return `paper-${timestamp}.${extension}`;
  };

  const removeFile = (id) => {
    setFiles(prev => prev.filter(file => file.id !== id));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileTypeInfo = (type) => {
    return fileTypes[type] || { icon: File, color: '#718096', name: 'FILE' };
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);

    files.forEach((file, index) => {
      setTimeout(() => {
        simulateFileUpload(file.id);
      }, index * 500);
    });
  };

  const simulateFileUpload = (fileId) => {
    const interval = setInterval(() => {
      setFiles(prev => prev.map(file => {
        if (file.id === fileId) {
          const newProgress = Math.min(file.progress + Math.random() * 15, 100);
          if (newProgress >= 100) {
            clearInterval(interval);
            return { ...file, status: 'completed', progress: 100, uploadedAt: new Date() };
          }
          return { ...file, progress: newProgress, status: 'uploading' };
        }
        return file;
      }));
    }, 200);
  };

  const addFromUrl = async () => {
    if (!urlInput.trim()) return;

    const mockFile = {
      id: Date.now() + Math.random(),
      name: `URL_${urlInput.split('/').pop() || 'document'}`,
      size: 1024000,
      type: 'application/pdf',
      status: 'ready',
      progress: 0,
      url: urlInput,
      preview: null,
      uploadedAt: null
    };

    setFiles(prev => [...prev, mockFile]);
    setUrlInput('');
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error('Camera access denied:', err);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      context.drawImage(videoRef.current, 0, 0, 640, 480);

      canvasRef.current.toBlob((blob) => {
        const file = new File([blob], `camera-capture-${Date.now()}.jpg`, { type: 'image/jpeg' });
        addFiles([file]);
      });

      const stream = videoRef.current.srcObject;
      stream?.getTracks().forEach(track => track.stop());
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach(track => track.stop());
      setCameraActive(false);
    }
  };

  const clearAll = () => {
    setFiles([]);
    setUploading(false);
  };

  const downloadFile = (file) => {
    if (file.url) {
      window.open(file.url, '_blank');
    } else if (file.file) {
      const url = URL.createObjectURL(file.file);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const previewFile = (file) => {
    if (file.preview || file.file?.type.startsWith('image/')) {
      const url = file.preview || URL.createObjectURL(file.file);
      window.open(url, '_blank');
    }
  };

  const completedFiles = files.filter(f => f.status === 'completed').length;
  const totalFiles = files.length;
  const overallProgress = totalFiles > 0 ? (completedFiles / totalFiles) * 100 : 0;

  return (
    <div className="upload-container">
      <nav className="site-nav">
        <div className="logo">
          <span className="logo-icon">PM</span>
          <span className="logo-text">Paper~Mind</span>
        </div>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/upload" className="active-link">Upload</a>
          <a href="/form">Form</a>
          <a href="/generate">Generate</a>
        </div>
      </nav>

      <div className="main-content">
        <div className="header-section">
          <h1 className="title">Ultimate File Upload Experience</h1>
          <p className="subtitle">Upload, capture, or import your documents with advanced processing options</p>
          <div className="upload-mode-selector">
            {[
              { key: 'single', label: 'Single Upload', icon: File },
              { key: 'batch', label: 'Batch Upload', icon: FolderOpen },
              { key: 'smart', label: 'Smart Upload', icon: Cloud }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setUploadMode(key)}
                className={`mode-button ${uploadMode === key ? 'active' : ''}`}
              >
                <Icon className="mode-icon" />
                <span className="mode-label">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="upload-card">
          <div className="tab-nav">
            {[
              { key: 'files', label: 'Files', icon: Upload },
              { key: 'url', label: 'From URL', icon: Link },
              { key: 'camera', label: 'Camera', icon: Camera }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`tab-button ${activeTab === key ? 'active' : ''}`}
              >
                <Icon className="tab-icon" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'files' && (
              <div
                className={`drop-zone ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple={uploadMode !== 'single'}
                  accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif"
                  onChange={handleFileInput}
                  className="file-input"
                />
                <div className="drop-content">
                  <div className="drop-icon-container">
                    <Upload className="drop-icon" />
                  </div>
                  <h3>
                    {dragActive ? 'Drop files here' : 'Drag & drop files here'}
                  </h3>
                  <p>
                    or <span className="browse-link">browse files</span>
                  </p>
                  <div className="supported-formats">
                    <p>Supported: PDF, DOC, DOCX, TXT, JPG, PNG, GIF</p>
                    <p>Max size: {uploadMode === 'batch' ? '50MB' : '10MB'} per file</p>
                    {uploadMode === 'smart' && <p>✨ Auto-compression and text extraction enabled</p>}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'url' && (
              <div className="url-form">
                <div className="url-header">
                  <Link className="url-icon" />
                  <h3>Import from URL</h3>
                </div>
                <div className="input-group">
                  <input
                    type="url"
                    placeholder="https://example.com/document.pdf"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                  />
                  <button
                    onClick={addFromUrl}
                    disabled={!urlInput.trim()}
                  >
                    Add
                  </button>
                </div>
                <p className="url-help-text">Enter a direct link to a document file</p>
              </div>
            )}

            {activeTab === 'camera' && (
              <div className="camera-section">
                <div className="camera-header">
                  <Camera className="camera-icon" />
                  <h3>Capture Document</h3>
                </div>
                {!cameraActive ? (
                  <div className="camera-inactive">
                    <div className="camera-placeholder">
                      <Camera className="camera-placeholder-icon" />
                    </div>
                    <button onClick={startCamera}>Start Camera</button>
                    <p>Take photos of documents to upload</p>
                  </div>
                ) : (
                  <div className="camera-active">
                    <video ref={videoRef} autoPlay playsInline />
                    <div className="camera-controls">
                      <button onClick={capturePhoto}>Capture</button>
                      <button onClick={stopCamera} className="cancel-btn">Cancel</button>
                    </div>
                  </div>
                )}
                <canvas ref={canvasRef} width="640" height="480" className="hidden-canvas" />
              </div>
            )}
          </div>
        </div>

        <div className="processing-options">
          <h3>Processing Options</h3>
          <div className="options-grid">
            {[
              { key: 'autoRename', label: 'Auto Rename', desc: 'Generate smart filenames' },
              { key: 'compress', label: 'Compress', desc: 'Reduce file size' },
              { key: 'extractText', label: 'Extract Text', desc: 'OCR processing' },
              { key: 'createBackup', label: 'Backup', desc: 'Keep originals' }
            ].map(({ key, label, desc }) => (
              <label key={key} className="option-item">
                <input
                  type="checkbox"
                  checked={processingOptions[key]}
                  onChange={(e) => setProcessingOptions(prev => ({ ...prev, [key]: e.target.checked }))}
                />
                <div>
                  <div className="option-label">{label}</div>
                  <div className="option-desc">{desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {files.length > 0 && (
          <div className="files-card">
            <div className="files-header">
              <h3>Uploaded Files ({completedFiles}/{totalFiles})</h3>
              <button onClick={clearAll} className="clear-btn">
                <Trash2 className="icon" />
                <span>Clear All</span>
              </button>
            </div>
            {uploading && (
              <div className="overall-progress">
                <div className="progress-label">
                  <span>Overall Progress</span>
                  <span>{Math.round(overallProgress)}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${overallProgress}%` }} />
                </div>
              </div>
            )}
            <div className="files-list">
              {files.map((file) => {
                const { icon: FileIcon, color, name: typeName } = getFileTypeInfo(file.type);
                return (
                  <div key={file.id} className="file-item">
                    <div className="file-info">
                      <div className="file-icon-container">
                        {file.preview ? (
                          <img src={file.preview} alt="" className="file-preview" />
                        ) : (
                          <div className="file-icon-circle" style={{ backgroundColor: `${color}20` }}>
                            <FileIcon style={{ color }} />
                          </div>
                        )}
                        {file.status === 'completed' && (
                          <div className="file-status-badge">
                            <Check className="check-icon" />
                          </div>
                        )}
                      </div>
                      <div className="file-details">
                        <div className="file-name-row">
                          <h4 className="file-name">{file.name}</h4>
                          <span className="file-type-badge" style={{ backgroundColor: `${color}20`, color }}>
                            {typeName}
                          </span>
                        </div>
                        <div className="file-meta">
                          <span>{formatFileSize(file.size)}</span>
                          {file.uploadedAt && (
                            <span>• Uploaded {file.uploadedAt.toLocaleTimeString()}</span>
                          )}
                        </div>
                        {file.status === 'uploading' && (
                          <div className="file-progress-bar">
                            <div className="progress-bar-fill" style={{ width: `${file.progress}%` }} />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="file-actions">
                      {file.preview && (
                        <button onClick={() => previewFile(file)} title="Preview">
                          <Eye />
                        </button>
                      )}
                      <button onClick={() => downloadFile(file)} title="Download">
                        <Download />
                      </button>
                      <button onClick={() => removeFile(file.id)} title="Remove">
                        <X />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="action-buttons">
          <button
            onClick={handleUpload}
            disabled={files.length === 0 || uploading}
            className="upload-btn"
          >
            {uploading ? 'Processing...' : `Upload ${files.length} File${files.length !== 1 ? 's' : ''}`}
          </button>
          {completedFiles === totalFiles && totalFiles > 0 && (
            <button className="continue-btn">
              Continue to Form →
            </button>
          )}
        </div>

        {files.length > 0 && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{totalFiles}</div>
              <div className="stat-label">Total Files</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{completedFiles}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {formatFileSize(files.reduce((sum, file) => sum + file.size, 0))}
              </div>
              <div className="stat-label">Total Size</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UltimateUpload;