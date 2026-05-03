import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Sun,
  Moon,
  Plus,
  Search,
  Copy,
  Check,
  X,
  Upload,
  ChevronRight,
  Maximize2,
  Minimize2,
  Cpu,
  Zap,
  Clock,
  CheckCircle2,
  Circle,
  PlayCircle,
  Shuffle,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: ArduinoTracker,
})

// ─── Types ───────────────────────────────────────────────────────────────────

type Status = 'Not Started' | 'In Progress' | 'Completed'
type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced'

interface Project {
  id: string
  emoji: string
  name: string
  description: string
  status: Status
  difficulty: Difficulty
  createdAt: string
  documentation: string
  notes: string
  code: string
  circuitImage?: string // base64
}

// ─── Constants ───────────────────────────────────────────────────────────────

const STORAGE_KEY = 'arduino-tracker-projects'
const THEME_KEY = 'arduino-tracker-theme'

const PROJECT_EMOJIS = [
  '🤖', '💡', '🔧', '⚡', '🌡️', '🎮', '🔊', '📡', '🚦', '🔩',
  '🧲', '🔋', '🖥️', '📟', '🎛️', '🔌', '🌈', '🛠️', '🔬', '🧪',
  '🪄', '🎯', '🚀', '🌀', '🔦', '📻', '🎙️', '🧭', '🌊', '🔐',
]

const SEED_PROJECTS: Project[] = [
  {
    id: '1',
    emoji: '💡',
    name: 'LED Blink',
    description: 'Classic beginner project: blink an LED on and off using the built-in delay function.',
    status: 'Completed',
    difficulty: 'Beginner',
    createdAt: '2024-01-10',
    documentation: '## LED Blink\n\nConnect a 220Ω resistor in series with an LED between pin 13 and GND. The built-in LED on most Arduino boards is also connected to pin 13.\n\n### Components\n- Arduino Uno\n- LED\n- 220Ω resistor\n- Breadboard & jumper wires\n\n### Wiring\n1. Connect the long leg (anode) of the LED to one end of the resistor\n2. Connect the other end of the resistor to Arduino pin 13\n3. Connect the short leg (cathode) to GND',
    notes: 'Great starting point. Tried different delay values — 100ms gives a nice rapid flash effect. The built-in LED works without any external components.',
    code: `void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);  // LED on
  delay(1000);
  digitalWrite(13, LOW);   // LED off
  delay(1000);
}`,
    circuitImage: undefined,
  },
  {
    id: '2',
    emoji: '🌡️',
    name: 'Temperature Sensor',
    description: 'Read temperature and humidity from a DHT11 sensor and display values on the Serial Monitor.',
    status: 'In Progress',
    difficulty: 'Beginner',
    createdAt: '2024-02-14',
    documentation: '## DHT11 Temperature & Humidity Sensor\n\nThe DHT11 is a basic, low-cost digital temperature and humidity sensor. It uses a single-wire protocol.\n\n### Components\n- Arduino Uno\n- DHT11 sensor module\n- 10kΩ pull-up resistor (if using bare sensor)\n- Jumper wires\n\n### Library\nInstall the **DHT sensor library** by Adafruit via the Library Manager.\n\n### Pin Connections\n- VCC → 5V\n- DATA → Pin 2\n- GND → GND',
    notes: 'Need to add an LCD display to show values without needing a laptop. Also considering switching to DHT22 for better accuracy (±0.5°C vs ±2°C).\n\nNext steps:\n- Add 16x2 LCD\n- Log data to SD card\n- Add min/max tracking',
    code: `#include <DHT.h>

#define DHTPIN 2
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);
  float h = dht.readHumidity();
  float t = dht.readTemperature();

  if (isnan(h) || isnan(t)) {
    Serial.println("Sensor error!");
    return;
  }

  Serial.print("Humidity: ");
  Serial.print(h);
  Serial.print("%  Temperature: ");
  Serial.print(t);
  Serial.println("°C");
}`,
    circuitImage: undefined,
  },
  {
    id: '3',
    emoji: '🚦',
    name: 'Traffic Light',
    description: 'Simulate a traffic light sequence with red, yellow, and green LEDs on a timed cycle.',
    status: 'Completed',
    difficulty: 'Beginner',
    createdAt: '2024-03-05',
    documentation: '## Traffic Light Simulation\n\nSimulates a real traffic light with proper timing for red, yellow, and green phases.\n\n### Components\n- Arduino Uno\n- Red LED\n- Yellow LED\n- Green LED\n- 3× 220Ω resistors\n- Breadboard & jumper wires\n\n### Timing\n- Green: 5 seconds\n- Yellow: 2 seconds\n- Red: 5 seconds',
    notes: 'Added a pedestrian button using an interrupt on pin 2. When pressed, the system finishes the current green phase then goes to red for pedestrian crossing.',
    code: `const int RED_PIN = 13;
const int YELLOW_PIN = 12;
const int GREEN_PIN = 11;

void setup() {
  pinMode(RED_PIN, OUTPUT);
  pinMode(YELLOW_PIN, OUTPUT);
  pinMode(GREEN_PIN, OUTPUT);
}

void setLight(int r, int y, int g) {
  digitalWrite(RED_PIN, r);
  digitalWrite(YELLOW_PIN, y);
  digitalWrite(GREEN_PIN, g);
}

void loop() {
  setLight(LOW, LOW, HIGH);  // Green
  delay(5000);
  setLight(LOW, HIGH, LOW);  // Yellow
  delay(2000);
  setLight(HIGH, LOW, LOW);  // Red
  delay(5000);
}`,
    circuitImage: undefined,
  },
  {
    id: '4',
    emoji: '🎮',
    name: 'Servo Motor Control',
    description: 'Control a servo motor position using a potentiometer for smooth analog input mapping.',
    status: 'Not Started',
    difficulty: 'Intermediate',
    createdAt: '2024-03-20',
    documentation: '## Servo Motor Control\n\nUse a potentiometer to control the angle of a servo motor. The analog reading (0–1023) is mapped to servo degrees (0–180).\n\n### Components\n- Arduino Uno\n- SG90 or MG996R servo motor\n- 10kΩ potentiometer\n- External 5V power supply (for larger servos)\n- Jumper wires\n\n### Notes\n- Small servos can be powered from Arduino 5V pin\n- Larger servos MUST use external power to avoid browning out the Arduino',
    notes: 'Haven\'t started this yet. Want to extend it to a 2-axis gimbal with two servos and a joystick module.',
    code: `#include <Servo.h>

Servo myServo;
const int POT_PIN = A0;
const int SERVO_PIN = 9;

void setup() {
  myServo.attach(SERVO_PIN);
}

void loop() {
  int potValue = analogRead(POT_PIN);
  int angle = map(potValue, 0, 1023, 0, 180);
  myServo.write(angle);
  delay(15);
}`,
    circuitImage: undefined,
  },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

function loadProjects(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return SEED_PROJECTS
}

function saveProjects(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

function loadTheme(): 'light' | 'dark' {
  try {
    const t = localStorage.getItem(THEME_KEY)
    if (t === 'dark' || t === 'light') return t
  } catch {}
  return 'light'
}

function randomEmoji(): string {
  return PROJECT_EMOJIS[Math.floor(Math.random() * PROJECT_EMOJIS.length)]
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

// ─── Status config ───────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<Status, { color: string; bg: string; icon: React.ElementType; bar: string }> = {
  'Completed':   { color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300', icon: CheckCircle2, bar: 'bg-emerald-500' },
  'In Progress': { color: 'text-blue-600',    bg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',           icon: PlayCircle,   bar: 'bg-blue-500' },
  'Not Started': { color: 'text-gray-500',    bg: 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300',              icon: Circle,       bar: 'bg-gray-400' },
}

const DIFFICULTY_CONFIG: Record<Difficulty, { bg: string }> = {
  'Beginner':     { bg: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' },
  'Intermediate': { bg: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'Advanced':     { bg: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
}

// ─── Syntax highlighting (simple regex-based) ────────────────────────────────

function highlightArduino(code: string): string {
  const keywords = [
    'void', 'int', 'float', 'double', 'char', 'bool', 'String', 'byte',
    'long', 'unsigned', 'const', 'return', 'if', 'else', 'for', 'while',
    'do', 'break', 'continue', 'switch', 'case', 'default', 'new', 'delete',
    'true', 'false', 'NULL', 'nullptr', 'include', 'define',
  ]
  const functions = [
    'setup', 'loop', 'pinMode', 'digitalWrite', 'digitalRead', 'analogRead',
    'analogWrite', 'delay', 'millis', 'micros', 'Serial', 'begin', 'print',
    'println', 'map', 'constrain', 'abs', 'min', 'max', 'random', 'attach',
    'write', 'read', 'isnan', 'readHumidity', 'readTemperature',
  ]

  return code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/(\/\/[^\n]*)/g, '<span class="code-comment">$1</span>')
    .replace(/(#\w+)/g, '<span class="code-preprocessor">$1</span>')
    .replace(/("(?:[^"\\]|\\.)*")/g, '<span class="code-string">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="code-number">$1</span>')
    .replace(
      new RegExp(`\\b(${keywords.join('|')})\\b`, 'g'),
      '<span class="code-keyword">$1</span>',
    )
    .replace(
      new RegExp(`\\b(${functions.join('|')})\\b`, 'g'),
      '<span class="code-function">$1</span>',
    )
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {children}
    </span>
  )
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }
  return (
    <button
      onClick={copy}
      className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md bg-gray-700 hover:bg-gray-600 text-gray-200 transition-colors"
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

// ─── New Project Modal ────────────────────────────────────────────────────────

function NewProjectModal({
  onClose,
  onAdd,
  dark,
}: {
  onClose: () => void
  onAdd: (p: Project) => void
  dark: boolean
}) {
  const [form, setForm] = useState({
    emoji: randomEmoji(),
    name: '',
    description: '',
    status: 'Not Started' as Status,
    difficulty: 'Beginner' as Difficulty,
  })

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return
    onAdd({
      id: generateId(),
      emoji: form.emoji,
      name: form.name.trim(),
      description: form.description.trim(),
      status: form.status,
      difficulty: form.difficulty,
      createdAt: new Date().toISOString().split('T')[0],
      documentation: '',
      notes: '',
      code: `void setup() {\n  // setup code\n}\n\nvoid loop() {\n  // main code\n}`,
      circuitImage: undefined,
    })
    onClose()
  }

  const inputCls = `w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition ${
    dark
      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
  }`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full max-w-md rounded-2xl shadow-2xl p-6 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between mb-5">
          <h2 className={`text-lg font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>New Project</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Emoji picker */}
          <div>
            <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Project Emoji
            </label>
            <div className="flex items-center gap-2">
              <span className="text-4xl">{form.emoji}</span>
              <button
                type="button"
                onClick={() => set('emoji', randomEmoji())}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/60 transition-colors font-medium"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Randomize
              </button>
            </div>
          </div>

          <div>
            <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Project Name *
            </label>
            <input
              className={inputCls}
              placeholder="e.g. Ultrasonic Distance Meter"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              required
            />
          </div>

          <div>
            <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Description
            </label>
            <textarea
              className={`${inputCls} resize-none`}
              rows={2}
              placeholder="Brief description of what this project does"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Status
              </label>
              <select className={inputCls} value={form.status} onChange={(e) => set('status', e.target.value as Status)}>
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
            <div>
              <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Difficulty
              </label>
              <select className={inputCls} value={form.difficulty} onChange={(e) => set('difficulty', e.target.value as Difficulty)}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                dark ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function DetailPanel({
  project,
  onClose,
  onSave,
  dark,
}: {
  project: Project
  onClose: () => void
  onSave: (p: Project) => void
  dark: boolean
}) {
  const [expanded, setExpanded] = useState(false)
  const [local, setLocal] = useState(project)
  const fileRef = useRef<HTMLInputElement>(null)

  // keep in sync if parent switches projects
  useEffect(() => setLocal(project), [project])

  const update = (k: keyof Project, v: string) => {
    const updated = { ...local, [k]: v }
    setLocal(updated)
    onSave(updated)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const result = ev.target?.result as string
      update('circuitImage', result)
    }
    reader.readAsDataURL(file)
  }

  const textareaCls = `w-full rounded-xl border px-4 py-3 text-base leading-relaxed outline-none focus:ring-2 focus:ring-blue-500 transition resize-none font-sans ${
    dark ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
  }`

  const sectionLabelCls = `block text-sm font-semibold mb-2 ${dark ? 'text-gray-300' : 'text-gray-600'}`

  return (
    <div
      className={`fixed inset-y-0 right-0 z-40 flex flex-col shadow-2xl transition-all duration-300 ${
        expanded ? 'inset-x-0' : 'left-auto'
      } ${dark ? 'bg-gray-800' : 'bg-white'}`}
      style={expanded ? {} : { width: 'min(85vw, 1100px)' }}
    >
      {/* Panel header */}
      <div className={`flex items-center justify-between px-6 py-4 border-b shrink-0 ${dark ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-3xl">{local.emoji}</span>
          <div className="min-w-0">
            <h2 className={`text-lg font-bold truncate ${dark ? 'text-white' : 'text-gray-900'}`}>{local.name}</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge className={STATUS_CONFIG[local.status].bg}>{local.status}</Badge>
              <Badge className={DIFFICULTY_CONFIG[local.difficulty].bg}>{local.difficulty}</Badge>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setExpanded((e) => !e)}
            className={`p-2 rounded-lg transition-colors ${dark ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
            title={expanded ? 'Shrink panel' : 'Expand to full screen'}
          >
            {expanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${dark ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Panel body */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-7">
        {/* Description */}
        {local.description && (
          <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{local.description}</p>
        )}

        {/* Status/Difficulty editors */}
        <div className="grid grid-cols-2 gap-4">
          {(['status', 'difficulty'] as const).map((field) => (
            <div key={field}>
              <label className={sectionLabelCls}>{field === 'status' ? 'Status' : 'Difficulty'}</label>
              <select
                className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
                  dark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                }`}
                value={local[field]}
                onChange={(e) => update(field, e.target.value)}
              >
                {field === 'status'
                  ? ['Not Started', 'In Progress', 'Completed'].map((o) => <option key={o}>{o}</option>)
                  : ['Beginner', 'Intermediate', 'Advanced'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>

        {/* Documentation */}
        <div>
          <label className={sectionLabelCls}>Documentation</label>
          <textarea
            className={textareaCls}
            rows={10}
            placeholder="Add documentation, wiring notes, component list, datasheets…"
            value={local.documentation}
            onChange={(e) => update('documentation', e.target.value)}
          />
        </div>

        {/* Notes & Research */}
        <div>
          <label className={sectionLabelCls}>Notes & Research</label>
          <textarea
            className={textareaCls}
            rows={14}
            placeholder="Jot down ideas, observations, links, gotchas, things to try next…"
            value={local.notes}
            onChange={(e) => update('notes', e.target.value)}
          />
        </div>

        {/* Circuit Diagram */}
        <div>
          <label className={sectionLabelCls}>Circuit Diagram</label>
          <div
            className={`rounded-xl border-2 border-dashed p-4 transition-colors ${
              dark ? 'border-gray-600 hover:border-gray-500' : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            {local.circuitImage ? (
              <div className="space-y-3">
                <img
                  src={local.circuitImage}
                  alt="Circuit diagram"
                  className="max-w-full rounded-lg object-contain mx-auto"
                  style={{ maxHeight: 500 }}
                />
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="text-xs text-blue-500 hover:underline"
                  >
                    Replace image
                  </button>
                  <button
                    onClick={() => update('circuitImage', '')}
                    className="text-xs text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => fileRef.current?.click()}
                className={`w-full flex flex-col items-center gap-2 py-8 transition-colors ${
                  dark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Upload className="w-8 h-8" />
                <span className="text-sm font-medium">Upload circuit diagram</span>
                <span className="text-xs opacity-60">PNG, JPG, SVG, GIF up to 10MB</span>
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </div>
        </div>

        {/* Arduino Code */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className={sectionLabelCls}>Arduino C++ Code</label>
            <CopyButton text={local.code} />
          </div>

          {/* Highlighted preview */}
          <div className={`rounded-t-xl px-4 py-3 font-mono text-sm leading-relaxed overflow-x-auto ${dark ? 'bg-gray-900 text-gray-300' : 'bg-gray-900 text-gray-300'}`}>
            <pre
              className="whitespace-pre"
              dangerouslySetInnerHTML={{ __html: highlightArduino(local.code) }}
            />
          </div>

          {/* Editable textarea */}
          <textarea
            className={`w-full rounded-b-xl border-t-0 border px-4 py-3 font-mono text-sm leading-relaxed outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
              dark ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-gray-50 border-gray-200 text-gray-800'
            }`}
            rows={12}
            value={local.code}
            onChange={(e) => update('code', e.target.value)}
            spellCheck={false}
            placeholder="// Paste or write your Arduino C++ code here"
          />
          <p className={`text-xs mt-1.5 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
            Edit the code below — the highlighted preview above updates as you type.
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

function ArduinoTracker() {
  const [dark, setDark] = useState<boolean>(() => loadTheme() === 'dark')
  const [projects, setProjects] = useState<Project[]>(loadProjects)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<Status | 'All'>('All')
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'All'>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const [showNew, setShowNew] = useState(false)

  // Persist theme
  useEffect(() => {
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light')
  }, [dark])

  // Persist projects
  const persistProjects = useCallback((ps: Project[]) => {
    setProjects(ps)
    saveProjects(ps)
  }, [])

  const addProject = (p: Project) => persistProjects([p, ...projects])

  const updateProject = (p: Project) => {
    const updated = projects.map((x) => (x.id === p.id ? p : x))
    persistProjects(updated)
    setSelected(p)
  }

  // Filtered list
  const filtered = projects.filter((p) => {
    if (statusFilter !== 'All' && p.status !== statusFilter) return false
    if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  // Stats
  const totals = {
    all: projects.length,
    completed: projects.filter((p) => p.status === 'Completed').length,
    inProgress: projects.filter((p) => p.status === 'In Progress').length,
    notStarted: projects.filter((p) => p.status === 'Not Started').length,
  }

  const bg = dark ? 'bg-gray-900' : 'bg-gray-50'
  const sidebar = dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
  const card = dark ? 'bg-gray-800' : 'bg-white'
  const text = dark ? 'text-white' : 'text-gray-900'
  const subtext = dark ? 'text-gray-400' : 'text-gray-500'
  const border = dark ? 'border-gray-700' : 'border-gray-200'

  const navItem = (label: string, value: Status | 'All', icon?: React.ElementType, count?: number, barColor?: string) => {
    const active = statusFilter === value && difficultyFilter === 'All'
    const Icon = icon
    return (
      <button
        key={label}
        onClick={() => { setStatusFilter(value); setDifficultyFilter('All') }}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          active
            ? 'bg-blue-600 text-white'
            : dark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <span className="flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4" />}
          {label}
        </span>
        {count !== undefined && (
          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${active ? 'bg-blue-500 text-white' : dark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
            {count}
          </span>
        )}
      </button>
    )
  }

  const diffItem = (d: Difficulty | 'All') => {
    const active = difficultyFilter === d && statusFilter === 'All'
    return (
      <button
        key={d}
        onClick={() => { setDifficultyFilter(d); setStatusFilter('All') }}
        className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
          active
            ? 'bg-blue-600 text-white'
            : dark ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'
        }`}
      >
        {d}
      </button>
    )
  }

  return (
    <div className={`flex h-screen overflow-hidden ${bg} ${text}`}>
      {/* Sidebar */}
      <aside className={`w-60 shrink-0 flex flex-col border-r ${sidebar} overflow-y-auto`}>
        {/* Logo */}
        <div className={`px-4 py-5 border-b ${border}`}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm">Arduino Tracker</span>
          </div>
        </div>

        {/* Nav filters */}
        <div className="px-3 pt-4 pb-2 space-y-1">
          <p className={`text-xs font-semibold uppercase tracking-wider px-3 mb-2 ${subtext}`}>Status</p>
          {navItem('All Projects', 'All', undefined, totals.all)}
          {navItem('Completed', 'Completed', CheckCircle2, totals.completed, 'bg-emerald-500')}
          {navItem('In Progress', 'In Progress', PlayCircle, totals.inProgress, 'bg-blue-500')}
          {navItem('Not Started', 'Not Started', Circle, totals.notStarted, 'bg-gray-400')}
        </div>

        <div className="px-3 pt-4 pb-2 space-y-1">
          <p className={`text-xs font-semibold uppercase tracking-wider px-3 mb-2 ${subtext}`}>Difficulty</p>
          {diffItem('All')}
          {diffItem('Beginner')}
          {diffItem('Intermediate')}
          {diffItem('Advanced')}
        </div>

        {/* Summary */}
        <div className={`mt-auto mx-3 mb-4 rounded-xl p-3 ${dark ? 'bg-gray-700/60' : 'bg-gray-50 border border-gray-200'}`}>
          <p className={`text-xs font-semibold mb-2.5 ${subtext}`}>Live Summary</p>
          {([
            ['Completed', totals.completed, 'bg-emerald-500'],
            ['In Progress', totals.inProgress, 'bg-blue-500'],
            ['Not Started', totals.notStarted, 'bg-gray-400'],
          ] as const).map(([label, count, color]) => (
            <div key={label} className="mb-2">
              <div className="flex justify-between text-xs mb-1">
                <span className={subtext}>{label}</span>
                <span className={`font-medium ${text}`}>{count}</span>
              </div>
              <div className={`h-1.5 rounded-full ${dark ? 'bg-gray-600' : 'bg-gray-200'}`}>
                <div
                  className={`h-1.5 rounded-full ${color} transition-all`}
                  style={{ width: totals.all ? `${(count / totals.all) * 100}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className={`shrink-0 flex items-center gap-3 px-6 py-3.5 border-b ${card} ${border}`}>
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${subtext}`} />
            <input
              className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 transition ${
                dark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
              }`}
              placeholder="Search projects…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Theme toggle */}
            <button
              onClick={() => setDark((d) => !d)}
              className={`p-2 rounded-lg transition-colors ${dark ? 'text-yellow-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'}`}
              title="Toggle theme"
            >
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* New project */}
            <button
              onClick={() => setShowNew(true)}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Project
            </button>
          </div>
        </header>

        {/* Stat cards */}
        <div className={`shrink-0 grid grid-cols-4 gap-4 px-6 py-4 border-b ${border}`}>
          {([
            { label: 'Total Projects', value: totals.all, bar: 'bg-blue-500', icon: Cpu },
            { label: 'Completed', value: totals.completed, bar: 'bg-emerald-500', icon: CheckCircle2 },
            { label: 'In Progress', value: totals.inProgress, bar: 'bg-blue-400', icon: Zap },
            { label: 'Not Started', value: totals.notStarted, bar: 'bg-gray-400', icon: Clock },
          ] as const).map(({ label, value, bar, icon: Icon }) => (
            <div key={label} className={`rounded-xl shadow-sm overflow-hidden ${card}`}>
              <div className={`h-1 ${bar}`} />
              <div className="px-4 py-3 flex items-center gap-3">
                <div className={`p-2 rounded-lg ${bar} bg-opacity-20`}>
                  <Icon className={`w-4 h-4 ${bar.replace('bg-', 'text-')}`} />
                </div>
                <div>
                  <p className={`text-xs ${subtext}`}>{label}</p>
                  <p className={`text-2xl font-bold leading-tight ${text}`}>{value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project table */}
        <div className="flex-1 overflow-auto px-6 py-4">
          {filtered.length === 0 ? (
            <div className={`flex flex-col items-center justify-center h-48 gap-2 ${subtext}`}>
              <Cpu className="w-10 h-10 opacity-30" />
              <p className="text-sm">No projects match your filters</p>
              <button onClick={() => { setStatusFilter('All'); setDifficultyFilter('All'); setSearch('') }} className="text-xs text-blue-500 hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className={`rounded-xl border overflow-hidden ${card} ${border}`}>
              {/* Table header */}
              <div className={`grid grid-cols-[2fr_3fr_auto_auto_auto] gap-4 px-5 py-3 text-xs font-semibold uppercase tracking-wider border-b ${border} ${subtext}`}>
                <span>Project</span>
                <span>Description</span>
                <span>Status</span>
                <span>Difficulty</span>
                <span />
              </div>

              {/* Rows */}
              {filtered.map((p, i) => {
                const StatusIcon = STATUS_CONFIG[p.status].icon
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className={`w-full grid grid-cols-[2fr_3fr_auto_auto_auto] gap-4 items-center px-5 py-3.5 text-left transition-colors ${
                      selected?.id === p.id
                        ? dark ? 'bg-blue-900/20' : 'bg-blue-50'
                        : dark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'
                    } ${i !== 0 ? `border-t ${border}` : ''}`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xl shrink-0">{p.emoji}</span>
                      <span className={`font-semibold text-sm truncate ${text}`}>{p.name}</span>
                    </span>
                    <span className={`text-sm truncate ${subtext}`}>{p.description || '—'}</span>
                    <Badge className={STATUS_CONFIG[p.status].bg}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {p.status}
                    </Badge>
                    <Badge className={DIFFICULTY_CONFIG[p.difficulty].bg}>{p.difficulty}</Badge>
                    <ChevronRight className={`w-4 h-4 ${subtext}`} />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <DetailPanel
          project={selected}
          onClose={() => setSelected(null)}
          onSave={updateProject}
          dark={dark}
        />
      )}

      {/* Overlay for panel on smaller screens */}
      {selected && (
        <div
          className="fixed inset-0 z-30 bg-black/20 lg:hidden"
          onClick={() => setSelected(null)}
        />
      )}

      {/* New project modal */}
      {showNew && <NewProjectModal onClose={() => setShowNew(false)} onAdd={addProject} dark={dark} />}
    </div>
  )
}
