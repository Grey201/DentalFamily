//@ Изменение контента по нажатии кнопки в секции differences
const sectionDifferences = document.querySelector('.section--differences');
const buttons = sectionDifferences.querySelectorAll('.button');
const lists = sectionDifferences.querySelectorAll('.differences');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    removeActiveClasses(buttons);
    button.classList.add('active');
    removeActiveClasses(lists);
    document.getElementById(button.dataset.target).classList.add('active');
  });
});

const removeActiveClasses = (elements) => {
  elements.forEach((el) => {
    el.classList.remove('active');
  });
};
//
