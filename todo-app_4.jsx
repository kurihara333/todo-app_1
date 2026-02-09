import React, { useState, useEffect } from 'react';
import { Check, X, Plus } from 'lucide-react';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  // Load todos from storage on mount
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const result = await window.storage.get('todos');
      if (result) {
        setTodos(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('No existing todos');
    } finally {
      setLoading(false);
    }
  };

  const saveTodos = async (newTodos) => {
    try {
      await window.storage.set('todos', JSON.stringify(newTodos));
    } catch (error) {
      console.error('Failed to save todos:', error);
    }
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      createdAt: new Date().toISOString()
    };

    const newTodos = [...todos, newTodo];
    setTodos(newTodos);
    saveTodos(newTodos);
    setInput('');
  };

  const toggleTodo = (id) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const deleteTodo = (id) => {
    const newTodos = todos.filter(todo => todo.id !== id);
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <div className="text-2xl font-serif text-amber-900">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-4 sm:p-8">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Crimson+Pro:wght@400;600&display=swap');
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes checkmark {
          0% { transform: scale(0) rotate(45deg); }
          50% { transform: scale(1.2) rotate(45deg); }
          100% { transform: scale(1) rotate(45deg); }
        }
        
        .fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        
        .slide-in {
          animation: slideIn 0.4s ease-out;
        }
        
        .todo-item {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .todo-item:hover {
          transform: translateX(4px);
        }
        
        .checkbox-wrapper {
          position: relative;
        }
        
        .checkbox-wrapper input[type="checkbox"] {
          opacity: 0;
          position: absolute;
        }
        
        .custom-checkbox {
          width: 24px;
          height: 24px;
          border: 2.5px solid #92400e;
          border-radius: 6px;
          background: #fffbeb;
          cursor: pointer;
          position: relative;
          transition: all 0.2s ease;
          box-shadow: 0 2px 4px rgba(146, 64, 14, 0.1);
        }
        
        .custom-checkbox:hover {
          background: #fef3c7;
          transform: scale(1.05);
        }
        
        .checkbox-wrapper input[type="checkbox"]:checked + .custom-checkbox {
          background: #92400e;
          border-color: #92400e;
        }
        
        .checkbox-wrapper input[type="checkbox"]:checked + .custom-checkbox::after {
          content: '';
          position: absolute;
          left: 7px;
          top: 3px;
          width: 6px;
          height: 12px;
          border: solid #fffbeb;
          border-width: 0 2.5px 2.5px 0;
          transform: rotate(45deg);
          animation: checkmark 0.3s ease-out;
        }
        
        .paper-texture {
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(217, 119, 6, 0.03) 0%, transparent 50%);
        }
        
        .handwritten {
          font-family: 'Caveat', cursive;
        }
        
        .serif {
          font-family: 'Crimson Pro', serif;
        }
        
        .ink-underline {
          position: relative;
        }
        
        .ink-underline::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, #92400e 0%, #92400e 95%, transparent 95%);
          opacity: 0.6;
        }
      `}</style>

      <div className="max-w-2xl mx-auto fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="handwritten text-7xl sm:text-8xl text-amber-900 mb-2 ink-underline inline-block pb-2">
            やることリスト
          </h1>
          <p className="serif text-amber-800 text-lg mt-4 italic">
            今日も一歩ずつ、前へ
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6 slide-in" style={{ animationDelay: '0.1s' }}>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-amber-200 paper-texture shadow-lg">
            <div className="handwritten text-3xl text-amber-900 mb-1">{stats.total}</div>
            <div className="serif text-sm text-amber-700">全タスク</div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-orange-200 paper-texture shadow-lg">
            <div className="handwritten text-3xl text-orange-900 mb-1">{stats.active}</div>
            <div className="serif text-sm text-orange-700">進行中</div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-emerald-200 paper-texture shadow-lg">
            <div className="handwritten text-3xl text-emerald-900 mb-1">{stats.completed}</div>
            <div className="serif text-sm text-emerald-700">完了</div>
          </div>
        </div>

        {/* Add Todo Form */}
        <form onSubmit={addTodo} className="mb-6 slide-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="新しいタスクを入力..."
              className="flex-1 px-5 py-4 rounded-2xl border-2 border-amber-300 bg-white/80 backdrop-blur-sm serif text-lg text-amber-900 placeholder-amber-400 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-200 shadow-lg transition-all paper-texture"
            />
            <button
              type="submit"
              className="px-6 py-4 bg-amber-900 text-amber-50 rounded-2xl hover:bg-amber-800 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 border-2 border-amber-950 serif font-semibold flex items-center gap-2"
            >
              <Plus size={20} strokeWidth={2.5} />
              追加
            </button>
          </div>
        </form>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 slide-in" style={{ animationDelay: '0.3s' }}>
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-xl serif font-semibold transition-all shadow-md ${
                filter === f
                  ? 'bg-amber-900 text-amber-50 border-2 border-amber-950 scale-105'
                  : 'bg-white/60 text-amber-800 border-2 border-amber-200 hover:bg-amber-100/80 hover:scale-105'
              }`}
            >
              {f === 'all' && 'すべて'}
              {f === 'active' && '進行中'}
              {f === 'completed' && '完了'}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-16 bg-white/40 backdrop-blur-sm rounded-2xl border-2 border-dashed border-amber-300 paper-texture">
              <p className="serif text-xl text-amber-600 italic">
                {filter === 'completed' ? '完了したタスクはありません' : 'タスクがありません'}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo, index) => (
              <div
                key={todo.id}
                className="todo-item bg-white/70 backdrop-blur-sm rounded-2xl p-5 border-2 border-amber-200 shadow-lg hover:shadow-xl paper-texture slide-in"
                style={{ animationDelay: `${0.4 + index * 0.05}s` }}
              >
                <div className="flex items-start gap-4">
                  <label className="checkbox-wrapper flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <div className="custom-checkbox"></div>
                  </label>
                  
                  <div className="flex-1 min-w-0">
                    <p className={`serif text-lg ${
                      todo.completed 
                        ? 'text-amber-500 line-through' 
                        : 'text-amber-900'
                    }`}>
                      {todo.text}
                    </p>
                    <p className="serif text-sm text-amber-600 mt-1 italic">
                      {new Date(todo.createdAt).toLocaleDateString('ja-JP', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="flex-shrink-0 p-2 rounded-xl bg-rose-100 text-rose-700 hover:bg-rose-200 hover:text-rose-800 transition-all hover:scale-110 active:scale-95 border-2 border-rose-200 shadow-md"
                    aria-label="削除"
                  >
                    <X size={20} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {todos.length > 0 && (
          <div className="mt-8 text-center fade-in" style={{ animationDelay: '0.6s' }}>
            <p className="serif text-amber-700 italic">
              {stats.active > 0 
                ? `あと${stats.active}個のタスクが残っています。頑張りましょう！` 
                : 'すべてのタスクが完了しました！素晴らしい！'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
