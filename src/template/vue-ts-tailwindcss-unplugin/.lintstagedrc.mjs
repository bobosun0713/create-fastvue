function mapFiles(filenames, { lint = true, ts = false } = {}) {
  const commands = [];
  const lintCheck = "pnpm run lint";
  const typeCheck = "pnpm run type-check";

  if (filenames.length) {
    commands.push("pnpm run format --write");
    if (lint) commands.unshift(lintCheck);
    if (ts) commands.unshift(typeCheck);
  }

  return commands.map(cmd => (cmd.endsWith("type-check") ? cmd : `${cmd} ${filenames.join(" ")}`));
}

export default {
  "*.{js,mjs,cjs}": filenames => mapFiles(filenames),
  "*.{ts,mts,vue}": filenames => mapFiles(filenames, { ts: true }),
  "*.{json,md}": filenames => mapFiles(filenames, { lint: false })
};
