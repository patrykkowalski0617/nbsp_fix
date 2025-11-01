/*
>>> Call nbspFix function to inject &nbsp;<<<
>>> In order to skip element add class "skip-nbsp-fix" <<<
Parametrs:
    containerSelector   - css selector
    howManyLetters      - optional, default: 1

Example of usage:
    nbspFix({
        containerSelector: "#landing-page",
        howManyLetters: 1
    });
*/

const nbspFix = function (data) {
  const containerSelector = data.containerSelector;
  const howManyLetters = data.howManyLetters || 1;

  const findElementsWithText = function (containerSelector) {
    const elements = document.querySelectorAll(containerSelector + " *");
    const elementsWithText = [];
    let el;
    for (let i = 0; i < elements.length; i++) {
      el = elements[i];
      if (
        el.firstChild &&
        el.firstChild.textContent.trim().length &&
        !el.firstChild.innerHTML &&
        !el.classList.contains("skip-nbsp-fix") &&
        !el.parentElement.classList.contains("skip-nbsp-fix")
      ) {
        elementsWithText.push(el);
      }
    }

    return elementsWithText;
  };
  const elementsWithText = findElementsWithText(containerSelector);

  const injectNbsp = function (howManyLetters, elementsWithText) {
    for (let i = 0; i < elementsWithText.length; i++) {
      const el = elementsWithText[i];
      const text = el.innerHTML.trim().replace(/\r?\n|\r/g, "");
      const textArr = text.split(" ").filter(function (item) {
        return item.length > 0;
      });
      const textReduced = textArr.reduce((t, i, a) => {
        if (textArr[a - 1].length <= howManyLetters) {
          return t + "&nbsp;" + i;
        }
        return t + " " + i;
      });

      el.innerHTML = textReduced;
    }
  };

  injectNbsp(howManyLetters, elementsWithText);
};

    nbspFix({
      containerSelector: ".landing-page",
      howManyLetters: 1,
    });