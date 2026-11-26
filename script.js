const copyLabel = 'Copy command';
const installCommands = {
  npm: 'npm install -g moah-ai',
  pnpm: 'pnpm add -g moah-ai',
  bun: 'bun add -g moah-ai',
  powershell: 'irm https://francescoopiccolo.github.io/moah-website/install.ps1 | iex',
  curl: 'curl -fsSL https://francescoopiccolo.github.io/moah-website/install.sh | sh',
};

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.className = 'clipboard-fallback';
    document.body.append(field);
    try {
      field.select();
      if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }
}

for (const block of document.querySelectorAll('[data-install]')) {
  const code = block.querySelector('[data-install-code]');
  const copyButton = block.querySelector('[data-copy-button]');
  const label = copyButton.querySelector('span');
  const status = block.querySelector('[data-copy-status]');
  const options = block.querySelector('[data-install-options]');
  let resetTimer;
  let copyRequest = 0;

  function clearFeedback() {
    window.clearTimeout(resetTimer);
    label.textContent = copyLabel;
    copyButton.classList.remove('is-copied');
    status.textContent = '';
    status.classList.remove('is-error');
  }

  copyButton.hidden = false;
  const methods = options.querySelectorAll('[data-method]');
  options.hidden = false;
  options.addEventListener('click', event => {
    const selected = event.target.closest('[data-method]');
    if (!selected) return;

    copyRequest += 1;
    clearFeedback();
    for (const method of methods) {
      method.setAttribute('aria-pressed', String(method === selected));
    }
    code.textContent = installCommands[selected.dataset.method];
    status.textContent = selected.textContent + ' command selected.';
  });

  copyButton.addEventListener('click', async () => {
    const request = ++copyRequest;
    clearFeedback();

    try {
      await copyText(code.textContent);
    } catch {
      if (request !== copyRequest) return;
      status.textContent = 'Could not copy. Select the command and copy it manually.';
      status.classList.add('is-error');
      return;
    }

    if (request !== copyRequest) return;
    label.textContent = 'Copied!';
    copyButton.classList.add('is-copied');
    status.textContent = 'Install command copied.';
    resetTimer = window.setTimeout(clearFeedback, 2000);
  });
}
