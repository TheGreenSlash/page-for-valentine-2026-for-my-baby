document.addEventListener("DOMContentLoaded", function () {
  const yesButton = document.getElementById("yesButton");
  const noButton = document.getElementById("noButton");
  const mainWrapper = document.getElementById("main-wrapper");
  const preContainer = document.getElementById("pre-container");

  yesButton.addEventListener("click", yesButtonClick);
  noButton.addEventListener("click", noButtonClick);
  function yesButtonClick() {
    if (preContainer) {
      preContainer.remove();
    }

    if (mainWrapper) {
      mainWrapper.innerHTML = `<div class="post-container">
      <div class="image-container"><img src="couple.gif" /></div>
      <div class="message-container">
        <h3>
          Heyy betuuuu, I wanted to do something special for valentines and
          our monthly anniversay this year too but patani sab kaam abhi hi
          kyu hai. This is all I could muster up for now baby T-T. I want you to
          know that you are really special for me and mean the world to me.
          I love youuuuuu soooo muchhhh bubuuu.
        </h3>
      </div>
    </div>`;
      console.log("HTML added");
    }
  }

  let hasMovedOnce = false;
  let noButtonScale = 1;
  let yesButtonScale = 1;
  yesButton.style.transition = "all 0.2s ease";

  mainWrapper.addEventListener("mousemove", (event) => {
    const wrapperRect = mainWrapper.getBoundingClientRect();
    const noButtonRect = noButton.getBoundingClientRect();

    // Get cursor position relative to wrapper
    const cursorX = event.clientX - wrapperRect.left;
    const cursorY = event.clientY - wrapperRect.top;

    // Get no button center position relative to wrapper
    const buttonCenterX =
      noButtonRect.left - wrapperRect.left + noButtonRect.width / 2;
    const buttonCenterY =
      noButtonRect.top - wrapperRect.top + noButtonRect.height / 2;

    // Calculate distance
    const dx = cursorX - buttonCenterX;
    const dy = cursorY - buttonCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // If cursor is within 100px of the button
    if (distance < 100 && distance > 0) {
      // On first move, set position absolute and record initial position

      if (!hasMovedOnce) {
        noButton.style.position = "absolute";
        noButton.style.left = noButtonRect.left - wrapperRect.left + "px";
        noButton.style.top = noButtonRect.top - wrapperRect.top + "px";
        noButton.style.transition = "all 0.1s ease";
        noButton.style.zIndex = "10";
        hasMovedOnce = true;
      }
      //shrinks the button on every move
      noButtonScale = Math.max(0.2, noButtonScale * 0.98); // Minimum scale of 0.2 (20%)
      noButton.style.transform = `scale(${noButtonScale})`;
      if (noButtonScale < 0.5) {
        noButton.remove();
      }

      // Grow the yes button (increase scale by 3% each time)
      yesButtonScale = Math.min(2.5, yesButtonScale * 1.03); // Maximum scale of 2.5 (250%)
      yesButton.style.transform = `scale(${yesButtonScale})`;

      // Calculate direction away from cursor
      const directionX = -dx / distance;
      const directionY = -dy / distance;

      // Calculate new position (move 150px away)
      const moveDistance = 150;
      let newX = buttonCenterX + directionX * moveDistance;
      let newY = buttonCenterY + directionY * moveDistance;

      // Get wrapper dimensions (entire wrapper, not just button container)
      const wrapperWidth = wrapperRect.width;
      const wrapperHeight = wrapperRect.height;

      // Keep button within wrapper boundaries (entire wrapper)
      newX = Math.max(
        noButtonRect.width / 2,
        Math.min(wrapperWidth - noButtonRect.width / 2, newX),
      );
      newY = Math.max(
        noButtonRect.height / 2,
        Math.min(wrapperHeight - noButtonRect.height / 2, newY),
      );

      // Apply new position
      noButton.style.left = newX - noButtonRect.width / 2 + "px";
      noButton.style.top = newY - noButtonRect.height / 2 + "px";
    }
  });

  function noButtonClick() {
    window.refresh;
  }
});
