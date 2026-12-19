import type { ReactNode } from 'react'

type Kind = 'comment' | 'string' | 'keyword' | 'number' | 'flag' | 'command' | 'plain'
const COLORS: Record<Kind, string> = {
  comment: 'text-slate-400 italic',
  string: 'text-emerald-300',
  keyword: 'text-sky-300',
  number: 'text-amber-300',
  flag: 'text-violet-300',
  command: 'text-teal-200 font-semibold',
  plain: '',
}

const KEYWORDS = {
  java: 'public private protected class interface extends implements static final void new return if else for while try catch throw throws import package this super int long boolean String',
  typescript: 'import export from const let var function async await return if else for while try catch throw new class interface type extends implements true false null undefined test expect',
}

const BASH_COMMANDS = new Set(['mvn', 'npm', 'npx', 'cd', 'git', 'node', 'gradle'])

export function highlight(code: string, lang: 'bash' | 'java' | 'typescript'): ReactNode[] {
  return code.split('\n').map((line, i) => (
    <div key={i} className="min-h-[1.5em]">
      {lang === 'bash' ? bashLine(line) : codeLine(line, lang)}
    </div>
  ))
}

function span(kind: Kind, text: string, key: number) {
  return kind === 'plain' ? text : (
    <span key={key} className={COLORS[kind]}>
      {text}
    </span>
  )
}

function bashLine(line: string): ReactNode[] {
  const out: ReactNode[] = []
  const hash = line.search(/(^|\s)#/)
  const body = hash >= 0 ? line.slice(0, hash + (line[hash] === '#' ? 0 : 1)) : line
  const comment = hash >= 0 ? line.slice(body.length) : ''
  const re = /("[^"]*"|'[^']*')|(-{1,2}[A-Za-z][\w.=-]*|-D[\w.=/-]+)|(\s+)|([^\s"']+)/g
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(body))) {
    const [t, str, flag, ws, word] = m
    if (str) out.push(span('string', t, k++))
    else if (flag) out.push(span('flag', t, k++))
    else if (ws) out.push(t)
    else if (word) {
      out.push(span(BASH_COMMANDS.has(word) ? 'command' : 'plain', word, k++))
    }
  }
  if (comment) out.push(span('comment', comment, k++))
  return out
}

function codeLine(line: string, lang: 'java' | 'typescript'): ReactNode[] {
  const kw = new RegExp(`^(${KEYWORDS[lang].split(' ').join('|')})$`)
  const out: ReactNode[] = []
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$]*)|(\s+|.)/g
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(line))) {
    const [t, com, str, num, id] = m
    if (com) out.push(span('comment', t, k++))
    else if (str) out.push(span('string', t, k++))
    else if (num) out.push(span('number', t, k++))
    else if (id && kw.test(id)) out.push(span('keyword', t, k++))
    else out.push(t)
  }
  return out
}
