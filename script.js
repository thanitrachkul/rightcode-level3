// Drag and drop functionality for the burger game
const blocks = document.querySelectorAll('.block');
const slots = document.querySelectorAll('.slot');
const checkBtn = document.getElementById('check-answer');
const resetBtn = document.getElementById('reset');
const modal = document.getElementById('modal');
const playAgainBtn = document.getElementById('play-again');

// Correct order of burger ingredients
const correctOrder = ['top-bun', 'lettuce', 'cheese', 'meat', 'bottom-bun'];

// Attach dragstart to each block so we can transfer its type and HTML
blocks.forEach(block => {
  block.addEventListener('dragstart', e => {
    e.dataTransfer.setData('type', block.dataset.type);
    e.dataTransfer.setData('html', block.innerHTML);
  });
});

// Set up dragover and drop for each slot
slots.forEach(slot => {
  slot.addEventListener('dragover', e => {
    e.preventDefault();
  });
  slot.addEventListener('drop', e => {
    e.preventDefault();
    // Prevent dropping if a block already exists in this slot
    if (slot.querySelector('.block')) return;
    const type = e.dataTransfer.getData('type');
    const html = e.dataTransfer.getData('html');
    if (!type) return;
    // Create a clone of the dragged block for the slot
    const clone = document.createElement('div');
    clone.className = 'block';
    clone.setAttribute('data-type', type);
    clone.setAttribute('draggable', 'false');
    clone.innerHTML = html;
    slot.appendChild(clone);
    // Hide the placeholder text once a block is placed
    const placeholder = slot.querySelector('.placeholder');
    if (placeholder) {
      placeholder.style.display = 'none';
    }
  });
});

/**
 * Check the current order of placed blocks against the correct order.
 * If the sequence matches, show success modal; otherwise alert user.
 */
function checkOrder() {
  let correct = true;
  for (let i = 0; i < slots.length; i++) {
    const placed = slots[i].querySelector('.block');
    if (!placed || placed.dataset.type !== correctOrder[i]) {
      correct = false;
      break;
    }
  }
  if (correct) {
    modal.classList.remove('hidden');
  } else {
    alert('ยังไม่ถูกต้อง ลองใหม่อีกครั้ง!');
  }
}

/**
 * Reset the game: remove all placed blocks, show placeholders, and hide modal.
 */
function resetGame() {
  slots.forEach(slot => {
    const placed = slot.querySelector('.block');
    if (placed) {
      placed.remove();
    }
    const placeholder = slot.querySelector('.placeholder');
    if (placeholder) {
      placeholder.style.display = '';
    }
  });
  modal.classList.add('hidden');
}

// Event listeners for buttons
checkBtn.addEventListener('click', checkOrder);
resetBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', resetGame);
