"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Carregar tarefas do localStorage
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Salvar automaticamente
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = {
      text: task,
      done: false,
      createdAt: new Date().toLocaleString("pt-BR"),
    };
    setTasks([newTask, ...tasks]);
    setTask("");
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white flex flex-col items-center p-6">
      <div className="w-full max-w-3xl">
        <h1 className="text-4xl font-extrabold mb-2 text-center">📝 Minha To-Do List</h1>
        <p className="text-gray-400 text-center mb-8">
          Gerencie suas tarefas com estilo e produtividade
        </p>

        {/* Campo de adicionar tarefa */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Digite uma nova tarefa..."
            className="flex-1 px-4 py-3 rounded-lg text-black outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <button
            onClick={addTask}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold shadow-md transition-all"
          >
            Adicionar
          </button>
        </div>

        {/* Informações gerais */}
        <div className="flex justify-between items-center text-gray-400 mb-4 text-sm">
          <span>Total: {tasks.length}</span>
          <span>Concluídas: {doneCount}</span>
        </div>

        {/* Tabela de tarefas */}
        <div className="overflow-x-auto rounded-xl shadow-2xl border border-gray-700">
          <table className="w-full border-collapse">
            <thead className="bg-gray-800/70 text-gray-300 text-sm uppercase">
              <tr>
                <th className="py-3 px-4 text-left">Tarefa</th>
                <th className="py-3 px-4 text-left">Criada em</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Ações</th>
              </tr>
            </thead>

            <tbody>
              {tasks.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-6 text-gray-500 bg-gray-900/60"
                  >
                    Nenhuma tarefa ainda 😴
                  </td>
                </tr>
              )}

              {tasks.map((t, i) => (
                <tr
                  key={i}
                  className={`transition-all hover:bg-gray-800/60 ${t.done ? "opacity-60 line-through" : ""
                    }`}
                >
                  <td
                    onClick={() => toggleTask(i)}
                    className="py-3 px-4 cursor-pointer select-none"
                  >
                    {t.text}
                  </td>
                  <td className="py-3 px-4 text-gray-400">{t.createdAt}</td>
                  <td className="py-3 px-4 text-center">
                    {t.done ? (
                      <span className="bg-green-600/30 text-green-400 px-2 py-1 rounded-lg text-xs">
                        Concluída
                      </span>
                    ) : (
                      <span className="bg-yellow-600/30 text-yellow-400 px-2 py-1 rounded-lg text-xs">
                        Pendente
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => removeTask(i)}
                      className="text-red-400 hover:text-red-600 transition-all"
                      title="Excluir"
                    >
                      ✖
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Rodapé */}
        <p className="text-gray-600 text-xs text-center mt-8">
          Feito por mim : Gabriel Esteter
        </p>
      </div>
    </main>
  );
}
