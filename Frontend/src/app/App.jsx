import './App.css'
import { MonacoBinding } from "y-monaco"
import { Editor } from '@monaco-editor/react'
import { useRef, useMemo, useState, useEffect } from "react"
import * as Y from "yjs"
import { SocketIOProvider } from "y-socket.io"

function App() {

  const [username, setUsername] = useState(() => {
    return new URLSearchParams(window.location.search).get("username") || "";
  });

  const [users, setUsers] = useState([]);
  const editorRef = useRef(null);
  const providerRef = useRef(null);
  const monacoBindingRef = useRef(null);

  const ydoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => ydoc.getText("monaco"), [ydoc]);

  const handleMount = (editor) => {
    editorRef.current = editor;

    if (username && !providerRef.current) {
      const provider = new SocketIOProvider(
        "http://localhost:3000",
        "my-roomname",
        ydoc,
        { autoConnect: true }
      );

      providerRef.current = provider;

      provider.awareness.setLocalStateField("user", {
        name: username,
        color: "#" + Math.floor(Math.random() * 16777215).toString(16)
      });

      provider.awareness.on("change", () => {
        const states = Array.from(provider.awareness.getStates().values());
        setUsers(states.filter(s => s?.user).map(s => s.user));
      });

      const monacoBinding = new MonacoBinding(
        yText,
        editorRef.current.getModel(),
        new Set([editorRef.current]),
        provider.awareness
      );

      monacoBindingRef.current = monacoBinding;

      const handleBeforeUnload = () => {
        provider.awareness.setLocalStateField("user", null);
      };

      window.addEventListener("beforeunload", handleBeforeUnload);

      window.cleanup = () => {
        window.removeEventListener("beforeunload", handleBeforeUnload);
        monacoBinding.destroy();
        provider.destroy();
      };
    }
  };

  useEffect(() => {
    return () => {
      window.cleanup?.();
      providerRef.current?.destroy();
      monacoBindingRef.current?.destroy();
    };
  }, []);

  const handleJoin = (e) => {
    e.preventDefault();
    const newUsername = e.target.username.value;
    setUsername(newUsername);
    window.history.pushState({}, "", "?username=" + encodeURIComponent(newUsername));
  };

  // ================= JOIN PAGE =================
  if (!username) {
    return (
      <main className="h-screen w-full flex items-center justify-center bg-[#F2E9DA]">

        <div className="w-[380px] bg-[#FBF5EA] border border-[#D8CBB6] rounded-xl p-7 shadow-md">

          <h1 className="text-2xl font-extrabold text-[#1F1F1F]">
            Collaborative Editor
          </h1>

          <p className="text-sm font-semibold text-[#4A4A4A] mt-2 mb-6">
            Enter your name to join the session
          </p>

          <form onSubmit={handleJoin}>
            <input
              name="username"
              placeholder="Username"
              className="w-full px-3 py-3 rounded-lg bg-[#F7F0E3] border border-[#D6C6AE] text-[#1F1F1F] font-semibold placeholder-[#8C7F6B] outline-none focus:border-[#B9A88F]"
            />

            <button
              type="submit"
              className="w-full mt-4 py-3 rounded-lg bg-[#1F1F1F] text-[#F2E9DA] font-bold hover:bg-black transition"
            >
              Join Session
            </button>
          </form>

          <p className="text-[11px] font-semibold text-[#7A6F60] mt-4 text-center">
            Real-time collaborative workspace
          </p>

        </div>
      </main>
    );
  }

  // ================= MAIN UI =================
  return (
    <main className="h-screen w-full flex bg-[#F2E9DA] text-[#1F1F1F]">

      {/* SIDEBAR */}
      <aside className="w-72 bg-[#FBF5EA] border-r border-[#D8CBB6] flex flex-col">

        <div className="p-4 border-b border-[#D8CBB6]">
          <h2 className="text-xs uppercase tracking-widest font-extrabold text-[#4A4A4A]">
            Active Users
          </h2>
          <p className="text-xs font-semibold text-[#7A6F60] mt-1">
            {users.length} online
          </p>
        </div>

        <div className="p-3 flex-1 overflow-auto space-y-2">

          {users.map((user, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F7F0E3] border border-[#D6C6AE] hover:bg-[#F3E9D8] transition"
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: user.color }}
                />
                <span className="text-sm font-bold text-[#1F1F1F]">
                  {user.name}
                </span>
              </div>

              <span className="text-[10px] font-bold text-[#7A6F60]">
                online
              </span>
            </div>
          ))}

        </div>

        <div className="p-3 border-t border-[#D8CBB6] text-[11px] font-semibold text-[#7A6F60]">
          Live collaborative session
        </div>

      </aside>

      {/* EDITOR */}
      <section className="flex-1 p-3">

        <div className="h-full rounded-xl border border-[#D8CBB6] overflow-hidden bg-[#FBF5EA] shadow-sm">

          <div className="h-10 border-b border-[#D8CBB6] flex items-center px-4 text-xs font-bold text-[#4A4A4A]">
            editor.js • collaborative session
          </div>

          <Editor
            height="100%"
            defaultLanguage="javascript"
            theme="vs-dark"
            defaultValue="// start coding together..."
            onMount={handleMount}
          />

        </div>

      </section>

    </main>
  );
}

export default App;