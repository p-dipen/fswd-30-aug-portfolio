const techStack = [
  'Software Developer.',
  'Frontend Engineer.',
  'React & Node Dev.',
];

const textTarget = document.querySelector('.dynamic-stack');
let stackIndex = 0; // Current Word in the list
let typingSpeed = 150;
let charIndex = techStack[stackIndex].length;
let isDeleting = true;

// 4 cases
// 1. We are going to remove the character
// 2. We are changing the techStack
// 3. We are adding the character
// 4. Reset the length of techStack
function typeEffect() {
  const currentStackText = techStack[stackIndex];
  console.log(currentStackText);
  if (isDeleting) {
    textTarget.textContent = currentStackText.substring(0, charIndex - 1);
    charIndex = charIndex - 1;
    typingSpeed = 100;
  } else {
    textTarget.textContent = currentStackText.substring(0, charIndex + 1);
    charIndex = charIndex + 1;
    typingSpeed = 150;
  }

  if (!isDeleting && charIndex === currentStackText.length) {
    isDeleting = true;
    typingSpeed = 1500;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    stackIndex = (stackIndex + 1) % techStack.length;
    typingSpeed = 500;
  }
  console.log(textTarget);
  setTimeout(typeEffect, typingSpeed);
}

document.addEventListener('DOMContentLoaded', setTimeout(typeEffect, 3000));
