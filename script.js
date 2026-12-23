const checklist = document.querySelector('#checklist');
const checkboxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
const progressCount = document.querySelector('#progress-count');
const progressBar = document.querySelector('#progress-bar');
const progressFill = document.querySelector('#progress-fill');
const completeMessage = document.querySelector('#complete-message');
const titleInput = document.querySelector('#pr-title');
const copyButton = document.querySelector('#copy-button');
const copyFeedback = document.querySelector('#copy-feedback');

function updateProgress() {
  const complete = checkboxes.filter((checkbox) => checkbox.checked).length;
  const total = checkboxes.length;
  const percentage = (complete / total) * 100;

  progressCount.textContent = `${complete} of ${total} complete`;
  progressBar.setAttribute('aria-valuenow', String(complete));
  progressFill.style.width = `${percentage}%`;
  completeMessage.hidden = complete !== total;
}

function makeChecklistText() {
  const title = titleInput.value.trim() || 'Untitled pull request';
  const items = checkboxes.map((checkbox) => {
    const marker = checkbox.checked ? 'x' : ' ';
    return `- [${marker}] ${checkbox.dataset.item}`;
  });

  return `## ${title}\n\n${items.join('\n')}`;
}

async function copyChecklist() {
  try {
    await navigator.clipboard.writeText(makeChecklistText());
    copyFeedback.textContent = 'Checklist copied to clipboard.';
  } catch {
    const temporaryField = document.createElement('textarea');
    temporaryField.value = makeChecklistText();
    temporaryField.setAttribute('readonly', '');
    temporaryField.style.position = 'fixed';
    temporaryField.style.opacity = '0';
    document.body.append(temporaryField);
    temporaryField.select();
    const copied = document.execCommand('copy');
    temporaryField.remove();
    copyFeedback.textContent = copied
      ? 'Checklist copied to clipboard.'
      : 'Copy was unavailable. Please select and copy the checklist manually.';
  }
}

checkboxes.forEach((checkbox) => checkbox.addEventListener('change', updateProgress));
copyButton.addEventListener('click', copyChecklist);
updateProgress();
