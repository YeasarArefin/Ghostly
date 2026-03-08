export const detectLanguage = (code) => {
  const lowerCode = code.toLowerCase();

  const scores = {
    javascript: 0,
    python: 0,
    java: 0,
    cpp: 0,
    csharp: 0,
    html: 0,
    css: 0,
    sql: 0,
    json: 0,
    php: 0,
    bash: 0,
    typescript: 0,
  };

  if (/\b(function|const|let|var|=>|console\.log|document\.|window\.)\b/.test(code)) scores.javascript += 2;
  if (/\b(require\(|import\s+.*from|export\s+(default\s+)?)\b/.test(code)) scores.javascript += 2;
  if (/\.(map|filter|forEach|reduce|find)\s*\(/.test(code)) scores.javascript += 2;
  if (/\b(React|useState|useEffect|Component)\b/.test(code)) scores.javascript += 3;
  if (/\$\{.*\}/.test(code)) scores.javascript += 2;
  if (/\{[\s\S]*\}/.test(code) && /;\s*$/.test(code.trim())) scores.javascript += 1;

  if (/\b(interface|type\s+\w+\s*=|as\s+\w+|<\w+>)\b/.test(code)) scores.typescript += 3;
  if (/:\s*(string|number|boolean|any|void|object)\b/.test(code)) scores.typescript += 2;

  if (/\b(def |import |from |print\()\b/.test(code)) scores.python += 2;
  if (/\b(if __name__|range\(|len\(|str\(|int\(|float\()\b/.test(code)) scores.python += 2;
  if (/\.(append|join|split|strip)\s*\(/.test(code)) scores.python += 2;
  if (/^\s*#[^#]/.test(code)) scores.python += 1;
  if (/:\s*$/.test(code.trim()) && /^\s{4}/.test(code)) scores.python += 2;
  if (/\bfor\s+\w+\s+in\s+/.test(code)) scores.python += 2;
  if (/\b(True|False|None|self|cls)\b/.test(code)) scores.python += 2;

  if (/\b(public\s+class|private\s+|protected\s+|static\s+)\b/.test(code)) scores.java += 2;
  if (/\b(public\s+static\s+void\s+main|System\.out\.println)\b/.test(code)) scores.java += 3;
  if (/\b(extends|implements|new\s+\w+\s*\()\b/.test(code)) scores.java += 2;
  if (/\b(String|Integer|Boolean|ArrayList|HashMap)\b/.test(code)) scores.java += 2;
  if (/\bclass\s+\w+\s*\{/.test(code)) scores.java += 1;

  if (/\b(using\s+System|namespace\s+|Console\.WriteLine)\b/.test(code)) scores.csharp += 3;
  if (/\b(public\s+static\s+void\s+Main|string\s+\w+)\b/.test(code)) scores.csharp += 2;
  if (/\b(var\s+\w+\s*=|List<|Dictionary<)\b/.test(code)) scores.csharp += 2;

  if (/\b(#include|int\s+main|printf|scanf)\b/.test(code)) scores.cpp += 2;
  if (/#include\s*<.*>/.test(code)) scores.cpp += 2;
  if (/\b(malloc|free|struct\s+|typedef\s+)\b/.test(code)) scores.cpp += 2;
  if (/\b(std::|cout|cin|endl)\b/.test(code)) scores.cpp += 2;
  if (/\*\w+|&\w+/.test(code)) scores.cpp += 1;

  if (/<\/?[a-z][\s\S]*>/i.test(code)) scores.html += 2;
  if (/<!DOCTYPE|<html|<head|<body/.test(lowerCode)) scores.html += 3;
  if (/<(div|span|p|h[1-6]|a|img|form|input)[\s>]/.test(lowerCode)) scores.html += 2;
  if (/class\s*=\s*["']|id\s*=\s*["']/.test(code)) scores.html += 1;

  if (/\{[\s\S]*:[^:;]+;[\s\S]*\}/.test(code)) scores.css += 2;
  if (/\.([\w-]+)\s*\{|#[\w-]+\s*\{/.test(code)) scores.css += 2;
  if (/@(media|import|keyframes|font-face)/.test(code)) scores.css += 2;
  if (/(margin|padding|color|background|font-size|display|position):\s*/.test(code)) scores.css += 1;

  if (/\b(SELECT|FROM|WHERE|INSERT|UPDATE|DELETE)\b/i.test(code)) scores.sql += 3;
  if (/\b(CREATE|DROP|ALTER|TABLE|DATABASE|INDEX)\b/i.test(code)) scores.sql += 2;
  if (/\b(JOIN|INNER|LEFT|RIGHT|OUTER|ON|GROUP BY|ORDER BY)\b/i.test(code)) scores.sql += 2;

  if (/^\s*[{[]([\s\S]*)[}\]]\s*$/.test(code.trim())) scores.json += 2;
  if (/"[\w\s]*"\s*:\s*/.test(code)) scores.json += 2;
  if (/"[\w\s]*"\s*:\s*"[\s\S]*"/.test(code)) scores.json += 1;

  if (/^\s*<\?php|\$\w+/.test(code)) scores.php += 3;
  if (/\b(echo|print|var_dump|isset|empty)\b/.test(code)) scores.php += 2;
  if (/\b(function\s+\w+\s*\(|\$this->)\b/.test(code)) scores.php += 2;

  if (/^#!\/bin\/(bash|sh)/.test(code)) scores.bash += 3;
  if (/\b(echo|grep|awk|sed|cat|ls|cd|mkdir)\b/.test(code)) scores.bash += 2;
  if (/\$\{?\w+\}?|\$[0-9]/.test(code)) scores.bash += 2;
  if (/^\s*#/.test(code) && !/^\s*#include/.test(code)) scores.bash += 1;

  const maxScore = Math.max(...Object.values(scores));
  if (maxScore < 2) return 'text';

  const detectedLanguage = Object.keys(scores).find((lang) => scores[lang] === maxScore);

  if (detectedLanguage === 'typescript' && scores.javascript > 0) {
    return scores.typescript > scores.javascript ? 'typescript' : 'javascript';
  }

  return detectedLanguage || 'text';
};

export const isLikelyCode = (text) => {
  if (text.trim().length < 10) return false;

  const codePatterns = [
    /\b(function|def|public|private|protected|static|void|int|string|bool|var|let|const)\b/,
    /\b(if\s*\(|for\s*\(|while\s*\(|switch\s*\(|try\s*\{|catch\s*\(|else\s*\{)\b/,
    /\b(class|interface|extends|implements|new\s+\w+\s*\()\b/,
    /[{}]\s*$|;\s*$|::\w+|->\w+/,
    /<\/?[a-z][^>]*>|<\w+\s+.*>/i,
    /\b(import|#include|require\(|from\s+[\w'"./]+)/,
    /\/\/.*$|\/\*[\s\S]*?\*\/|#.*$|<!--[\s\S]*?-->/,
    /.*\{.*\{.*\}.*\}|.*\[.*\[.*\].*\]/,
    /\w+\s*[+\-*/]?=\s*[\w[(]/,
    /\w+\.\w+\s*\(/,
  ];

  let matchCount = 0;
  for (const pattern of codePatterns) {
    if (pattern.test(text)) {
      matchCount++;
    }
  }

  const lines = text.split('\n');
  let structureScore = 0;

  const indentedLines = lines.filter((line) => /^\s{2,}/.test(line));
  if (indentedLines.length > 0) structureScore++;

  const semicolonLines = lines.filter((line) => /;\s*$/.test(line.trim()));
  if (semicolonLines.length > 1) structureScore++;

  const bracketCount = (text.match(/[{}()[\]]/g) || []).length;
  if (bracketCount > 4) structureScore++;

  const assignmentCount = (text.match(/\w+\s*[=+\-*/]=/g) || []).length;
  if (assignmentCount > 1) structureScore++;

  return matchCount >= 2 || (matchCount >= 1 && structureScore >= 2);
};

export const detectCodeBlocks = (text) => {
  const codeBlockRegex = /```(\w+)?\s*\n?([\s\S]*?)\n?```/g;
  const inlineCodeRegex = /`([^`\n]+)`/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = codeBlockRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const beforeText = text.slice(lastIndex, match.index);
      if (beforeText.trim()) {
        parts.push({ type: 'text', content: beforeText });
      }
    }

    const language = match[1] || 'text';
    let code = match[2];

    if (code) {
      code = code.replace(/^\n+/, '').replace(/\n+$/, '');
    }

    parts.push({ type: 'codeblock', content: code || '', language, isAutoDetected: false });
    lastIndex = match.index + match[0].length;
  }

  codeBlockRegex.lastIndex = 0;

  if (parts.length === 0) {
    if (isLikelyCode(text)) {
      const detectedLanguage = detectLanguage(text);
      parts.push({ type: 'codeblock', content: text.trim(), language: detectedLanguage, isAutoDetected: true });
      return parts;
    }

    let tempLastIndex = 0;

    while ((match = inlineCodeRegex.exec(text)) !== null) {
      if (match.index > tempLastIndex) {
        const beforeText = text.slice(tempLastIndex, match.index);
        if (beforeText.trim()) {
          parts.push({ type: 'text', content: beforeText });
        }
      }

      parts.push({ type: 'inlinecode', content: match[1] });
      tempLastIndex = match.index + match[0].length;
    }

    if (tempLastIndex < text.length) {
      const remainingText = text.slice(tempLastIndex);
      if (remainingText.trim()) {
        parts.push({ type: 'text', content: remainingText });
      }
    }

    if (parts.length === 0) {
      parts.push({ type: 'text', content: text });
    }
  } else if (lastIndex < text.length) {
    const remainingText = text.slice(lastIndex);
    if (remainingText.trim()) {
      parts.push({ type: 'text', content: remainingText });
    }
  }

  return parts;
};