import { runCommand } from "@/lib/terminal";
import { TerminalWalker } from "./doodles/TerminalWalker";
import { useEffect, useRef, useState } from "react";
import { Terminal, Sun, Moon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";

import { notify, toggleTheme } from "@/lib/interactions";

export function ThemeToggle() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  useEffect(() => {
    const update = () =>
      setDark(document.documentElement.dataset.theme === "dark");
    window.addEventListener("theme-change", update);
    return () => window.removeEventListener("theme-change", update);
  }, []);
  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
export function DeveloperDetails() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [input, setInput] = useState("");
  const [lines, setLines] = useState([
    "Welcome to Harsh’s workbench. Type help to begin.",
  ]);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    const toast = (e: Event) => {
      setMessage((e as CustomEvent).detail);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMessage(""), 5000);
    };
    const sequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let index = 0;
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea,[contenteditable]"))
        return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      index = k === sequence[index] ? index + 1 : k === sequence[0] ? 1 : 0;
      if (index === sequence.length) {
        notify("Achievement Unlocked: Curious Developer 🏆");
        index = 0;
      }
    };
    window.addEventListener("portfolio-toast", toast);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("portfolio-toast", toast);
      window.removeEventListener("keydown", key);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <>
      <button
        className="terminal-launch"
        onClick={() => setOpen(true)}
        aria-label="Open developer terminal"
      >
        <Terminal size={19} />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="developer-terminal walker-dialog">
          <TerminalWalker />
          <div className="terminal-body">
            <DialogTitle>harsh / terminal</DialogTitle>
            <DialogDescription>
              Explore my work. Type help for commands.
            </DialogDescription>
            <div className="terminal-output" role="log">
              {lines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const command = input.trim().toLowerCase();
                if (command === "clear") setLines([]);
                else {
                  const reply = runCommand(command);
                  setLines((previous) => [
                    ...previous.slice(-30),
                    `> ${input}`,
                    reply,
                  ]);
                }
                setInput("");
              }}
            >
              <label htmlFor="terminal-input">Command</label>
              <input maxLength={256}
                id="terminal-input"
                autoComplete="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit">Run</button>
            </form>
          </div>
        </DialogContent>
      </Dialog>
      <div
        className={`portfolio-toast ${message ? "visible" : ""}`}
        role="status"
      >
        {message}
      </div>
    </>
  );
}
