#!/usr/bin/env node
/**
 * 一键提交并推送博客到 GitHub，触发 GitHub Actions 自动上线。
 * 用法：npm run deploy  或  npm run deploy -- "新文章：标题"
 */
const { execFileSync, spawnSync } = require('child_process');
const path = require('path');

const root = path.join(__dirname, '..');

function runGit(args, extraArgs = []) {
  return spawnSync('git', [...extraArgs, ...args], {
    cwd: root,
    encoding: 'utf8',
  });
}

function defaultMessage() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `更新博客 ${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const msg = process.argv.slice(2).join(' ').trim() || defaultMessage();
const status = execFileSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' }).trim();

if (status) {
  execFileSync('git', ['add', '-A'], { cwd: root, stdio: 'inherit' });
  execFileSync('git', ['commit', '-m', msg], { cwd: root, stdio: 'inherit' });
}

const ahead = execFileSync('git', ['rev-list', '--count', '@{u}..HEAD'], { cwd: root, encoding: 'utf8' }).trim();
if (ahead === '0') {
  console.log('\n没有新改动需要推送，线上已是最新状态。');
  process.exit(0);
}

console.log(`\n正在推送 ${ahead} 个提交到 GitHub...`);
let res = runGit(['push']);
if (res.status !== 0 && /CRYPT_E_NO_REVOCATION_CHECK/i.test(res.stderr || '')) {
  console.log('检测到 Windows 证书吊销检查失败，改用跳过 CRL 检查重试推送...');
  res = runGit(['push'], ['-c', 'http.schannelCheckRevoke=false']);
}

if (res.stdout) process.stdout.write(res.stdout);
if (res.stderr) process.stderr.write(res.stderr);
if (res.status !== 0) process.exit(res.status || 1);

console.log('\n推送成功！等待 1-2 分钟自动构建后即可访问：');
console.log('  博客地址：https://erchafenan929.github.io/b-log/');
console.log('  构建进度：https://github.com/erchafenan929/b-log/actions\n');
