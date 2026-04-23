// 全局变量
let notes = [];
let currentNote = null;

// 初始化
chrome.storage.sync.get(['notes', 'currentNote'], function(result) {
  notes = result.notes || [];
  currentNote = result.currentNote || null;
  init();
});

function init() {
  renderNoteList();
  setupEventListeners();

  // 如果有当前笔记，加载它
  if (currentNote && notes.find(n => n.id === currentNote)) {
    loadNote(currentNote);
  } else {
    disableEditor();
  }
}

function setupEventListeners() {
  // 新建笔记
  document.getElementById('new-note').addEventListener('click', createNewNote);

  // 删除笔记
  document.getElementById('delete-note').addEventListener('click', deleteCurrentNote);

  // 标题输入
  const titleInput = document.getElementById('note-title');
  titleInput.addEventListener('input', debounce(saveCurrentNote, 500));
  titleInput.addEventListener('blur', saveCurrentNote);

  // Markdown 编辑器
  const editor = document.getElementById('markdown-editor');
  editor.addEventListener('input', debounce(saveCurrentNote, 500));
  editor.addEventListener('blur', saveCurrentNote);

  // 笔记列表点击
  document.getElementById('note-list').addEventListener('click', function(e) {
    const noteItem = e.target.closest('.note-item');
    if (noteItem) {
      const noteId = noteItem.dataset.noteId;
      loadNote(noteId);
    }
  });
}

function createNewNote() {
  const newNote = {
    id: generateId(),
    title: 'Untitled',
    content: '',
    createdAt: Date.now(),
    updatedAt: Date.now()
  };

  notes.unshift(newNote);
  currentNote = newNote.id;

  saveNotes(() => {
    renderNoteList();
    loadNote(newNote.id);
  });
}

function deleteCurrentNote() {
  if (!currentNote) return;

  const note = notes.find(n => n.id === currentNote);
  if (!note) return;

  if (!confirm(`确定要删除「${note.title}」吗?`)) return;

  notes = notes.filter(n => n.id !== currentNote);
  currentNote = notes.length > 0 ? notes[0].id : null;

  saveNotes(() => {
    renderNoteList();
    if (currentNote) {
      loadNote(currentNote);
    } else {
      disableEditor();
    }
  });
}

function loadNote(noteId) {
  const note = notes.find(n => n.id === noteId);
  if (!note) return;

  currentNote = noteId;
  
  document.getElementById('note-title').value = note.title;
  document.getElementById('markdown-editor').value = note.content;
  
  updateActiveNote();
  enableEditor();

  chrome.storage.sync.set({ currentNote });
}

function saveCurrentNote() {
  if (!currentNote) return;

  const note = notes.find(n => n.id === currentNote);
  if (!note) return;

  const titleInput = document.getElementById('note-title');
  const editor = document.getElementById('markdown-editor');
  const content = editor.value;

  // 如果标题为空或仍是默认的 Untitled，自动从内容第一行提取标题
  const manualTitle = titleInput.value.trim();
  if (!manualTitle || manualTitle === 'Untitled') {
    const autoTitle = extractTitleFromContent(content);
    if (autoTitle) {
      note.title = autoTitle;
      titleInput.value = autoTitle;
    } else {
      note.title = manualTitle || 'Untitled';
    }
  } else {
    note.title = manualTitle;
  }

  note.content = content;
  note.updatedAt = Date.now();

  saveNotes(() => {
    renderNoteList();
    updateActiveNote();
  });
}

// 从内容的第一行提取标题，去掉 Markdown 标记
function extractTitleFromContent(content) {
  if (!content) return '';
  const firstLine = content.split('\n').find(line => line.trim() !== '');
  if (!firstLine) return '';
  return firstLine
    .replace(/^#+\s*/, '')       // 去掉 # 标题标记
    .replace(/[*_`~>\[\]!]/g, '') // 去掉常见 Markdown 符号
    .trim()
    .substring(0, 50);           // 限制长度
}

function renderNoteList() {
  const listContainer = document.getElementById('note-list');
  
  if (notes.length === 0) {
    listContainer.innerHTML = '<div class="empty-state">No notes yet</div>';
    return;
  }

  listContainer.innerHTML = notes.map(note => {
    const preview = getPreviewText(note.content);
    return `
      <div class="note-item ${note.id === currentNote ? 'active' : ''}" data-note-id="${note.id}">
        <div class="note-item-title">${escapeHtml(note.title)}</div>
        <div class="note-item-preview">${escapeHtml(preview)}</div>
      </div>
    `;
  }).join('');
}

function updateActiveNote() {
  document.querySelectorAll('.note-item').forEach(item => {
    item.classList.toggle('active', item.dataset.noteId === currentNote);
  });
}

function enableEditor() {
  document.getElementById('note-title').classList.remove('disabled');
  document.getElementById('markdown-editor').classList.remove('disabled');
  document.getElementById('delete-note').classList.remove('disabled');
}

function disableEditor() {
  document.getElementById('note-title').value = '';
  document.getElementById('note-title').classList.add('disabled');
  document.getElementById('markdown-editor').value = '';
  document.getElementById('markdown-editor').classList.add('disabled');
  document.getElementById('delete-note').classList.add('disabled');
}

// 工具函数
function saveNotes(callback) {
  chrome.storage.sync.set({ notes }, callback);
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getPreviewText(content) {
  return content
    .replace(/[#*`>\[\]!-]/g, '')
    .trim()
    .substring(0, 50) || 'Empty note';
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}