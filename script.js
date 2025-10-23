// Drag and drop behaviour for burger building game
const blocks = document.querySelectorAll('.block');
const slots = document.querySelectorAll('.slot');
const modal = document.getElementById('modal');
const playAgainBtn = document.getElementById('play-again');

// Data order for correct burger
const correctOrder = ['top-bun', 'lettuce', 'cheese', 'meat', 'bottom-bun'];

// Attach dragstart listener on source blocks
blocks.forEach(block => {
  block.addEventListener('dragstart', e => {
    // Transfer the type and the innerHTML so we can recreate the element
    e.dataTransfer.setData('type', block.dataset.type);
    e.dataTransfer.setData('html', block.innerHTML);
  });
});

// Dragover allows drop
slots.forEach(slot => {
  slot.addEventListener('dragover', e => {
    e.preventDefault();
  });
  slot.addEventListener('drop', e => {
    e.preventDefault();
    // Do nothing if this slot already has a placed block (beyond the label)
    if (slot.querySelector('.block')) return;
    const type = e.dataTransfer.getData('type');
    const html = e.dataTransfer.getData('html');
    if (!type) return;
    // Create a clone to place inside slot
    const clone = document.createElement('div');
    clone.className = 'block';
    clone.setAttribute('data-type', type);
    clone.innerHTML = html;
    clone.setAttribute('draggable', 'false');
    slot.appendChild(clone);
    checkOrder();
  });
});

/**
 * Check if the placed blocks match the correct burger order.
 * If all slots are filled in the proper sequence, show success modal.
 */
function checkOrder() {
  let filled = true;
  for (let i = 0; i < slots.length; i++) {
    const slot = slots[i];
    const placed = slot.querySelector('.block');
    if (!placed || placed.dataset.type !== correctOrder[i]) {
      filled = false;
      break;
    }
  }
  if (filled) {
    modal.classList.remove('hidden');
  }
}

// Reset game when user clicks play again
playAgainBtn.addEventListener('click', () => {
  slots.forEach(slot => {
    const placed = slot.querySelector('.block');
    if (placed) {
      placed.remove();
    }
  });
  modal.classList.add('hidden');
});