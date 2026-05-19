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
        const maxWordLength = data.howManyLetters || 1;
        const skipClass = 'skip-nbsp-fix';

        const getTargetElements = (selector) => {
          const allElements = document.querySelectorAll(`${selector} *`);

          return Array.from(allElements).filter((element) => {
            const hasDirectText = Array.from(element.childNodes).some(
              (node) =>
                node.nodeType === Node.TEXT_NODE &&
                node.textContent.trim().length > 0,
            );

            const isNotSkipped =
              !element.classList.contains(skipClass) &&
              !element.closest(`.${skipClass}`);

            return hasDirectText && isNotSkipped;
          });
        };

        const applyHardSpaces = (elements, length) => {
          const pattern = new RegExp(`(\\s[a-zA-Z]{1,${length}})\\s+`, 'gi');

          elements.forEach((element) => {
            const originalHtml = element.innerHTML;

            const isPureText = element.children.length === 0;

            if (isPureText) {
              const fixedText = element.textContent.replace(
                pattern,
                '$1&nbsp;',
              );
              if (element.textContent !== fixedText) {
                element.innerHTML = fixedText;
              }
            } else {
              const walker = document.createTreeWalker(
                element,
                NodeFilter.SHOW_TEXT,
                null,
                false,
              );
              let node;
              while ((node = walker.nextNode())) {
                const replaced = node.textContent.replace(pattern, '$1\u00A0');
                node.textContent = replaced;
              }
            }
          });
        };

        const elementsToProcess = getTargetElements(containerSelector);
        applyHardSpaces(elementsToProcess, maxWordLength);
      };

      nbspFix({
        containerSelector: '.landing-page',
        howManyLetters: 1,
      });
