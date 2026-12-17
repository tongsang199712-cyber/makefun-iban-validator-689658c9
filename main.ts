// Bulk IBAN checksum validator (make.fun bounty).
// Graded mode: read the single /input/<id>.in file, write /output/<id>.out.
// Local fallback (no .in file in /input): read stdin, write stdout.

const fs = require("fs");

// Reusable buffer for the first 35 normalized char codes of a line.
// Validation only ever needs codes 0..33 plus the total count, so the
// scan can stop as soon as the count proves the line invalid.
const buf = new Int32Array(35);

function answerLine(line) {
  // Single scan: skip spaces (U+0020 only), fold ASCII a-z to A-Z,
  // store codes, and exit early once the answer is decided.
  let n = 0;
  for (let i = 0; i < line.length; i++) {
    let c = line.charCodeAt(i);
    if (c === 32) continue;
    if (c >= 97 && c <= 122) c -= 32;
    if (n === 0) {
      if (c < 65 || c > 90) return "XX INVALID";
    } else if (n === 1) {
      if (c < 65 || c > 90) return "XX INVALID";
    } else if (n === 34) {
      // 35th cleaned char: length > 34 with a valid CC.
      return String.fromCharCode(buf[0], buf[1]) + " INVALID";
    }
    buf[n++] = c;
  }
  if (n < 2) return "XX INVALID";
  const cc = String.fromCharCode(buf[0], buf[1]);
  if (n < 15) return cc + " INVALID";
  // Check-digit positions must be digits.
  if (buf[2] < 48 || buf[2] > 57 || buf[3] < 48 || buf[3] > 57) {
    return cc + " INVALID";
  }
  // Charset check merged into the mod-97 pass over rearranged order
  // (indices 4..n-1, then 0..3): digit d -> r*10+d, letter -> r*100+(c-55).
  let r = 0;
  for (let k = 0; k < n; k++) {
    const c = buf[k < n - 4 ? k + 4 : k - (n - 4)];
    if (c >= 48 && c <= 57) {
      r = (r * 10 + (c - 48)) % 97;
    } else if (c >= 65 && c <= 90) {
      r = (r * 100 + (c - 55)) % 97;
    } else {
      return cc + " INVALID";
    }
  }
  return cc + (r === 1 ? " VALID" : " INVALID");
}

function processText(text) {
  if (text.length === 0) return "";
  const lines = text.split("\n");
  // A trailing LF starts no further line.
  if (text.charCodeAt(text.length - 1) === 10) lines.pop();
  const out = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) out[i] = answerLine(lines[i]);
  return out.join("\n") + "\n";
}

function main() {
  let inFiles = [];
  try {
    inFiles = fs.readdirSync("/input").filter((f) => f.endsWith(".in"));
  } catch (e) {
    inFiles = [];
  }
  if (inFiles.length > 0) {
    fs.mkdirSync("/output", { recursive: true });
    for (const f of inFiles) {
      const text = fs.readFileSync("/input/" + f, "utf8");
      const outName = f.slice(0, -3) + ".out";
      fs.writeFileSync("/output/" + outName, processText(text));
    }
  } else {
    const text = fs.readFileSync(0, "utf8");
    process.stdout.write(processText(text));
  }
}

main();
