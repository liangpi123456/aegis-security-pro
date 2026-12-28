const fs = require("node:fs");
const crypto = require("node:crypto");
const path = require("node:path");

// MVP scanner: computes SHA-256 and flags the standard EICAR antivirus test
// string. This is a safe test signature, not a general malware detector.
const EICAR = Buffer.from(
  "X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*",
  "ascii"
);

async function scanFile(filePath) {
  const stat = await fs.promises.stat(filePath);
  if (!stat.isFile()) throw new Error("目前只支持扫描单个普通文件");
  const MAX_FILE_SIZE = 100 * 1024 * 1024;
  if (stat.size > MAX_FILE_SIZE) {
    throw new Error("MVP 暂时限制单个文件不超过 100 MB");
  }

  const data = await fs.promises.readFile(filePath);
  const sha256 = crypto.createHash("sha256").update(data).digest("hex");
  const detected = data.includes(EICAR);

  return {
    fileName: path.basename(filePath),
    size: stat.size,
    sha256,
    status: detected ? "检测到 EICAR 测试文件" : "未命中内置测试特征",
    detected,
    scannedAt: new Date().toISOString(),
    note: "这只是早期演示扫描器；未命中不代表文件安全。"
  };
}

module.exports = { scanFile };
