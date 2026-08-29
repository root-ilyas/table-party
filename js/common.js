// Shared helpers used by every game page.

/**
 * Non-repeating picker: shuffles a pool and hands out items one at a time,
 * reshuffling only once the pool is exhausted, so nothing repeats until
 * every item has been seen.
 */
function createDeck(items, storageKey){
  let queue = [];

  function shuffle(arr){
    const a = [...arr];
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function refill(){
    queue = shuffle(items);
  }

  refill();

  return {
    next(){
      if(queue.length === 0) refill();
      return queue.pop();
    },
    reset(){
      refill();
    }
  };
}

/** Simple countdown timer bound to display + bar elements. */
function createTimer({ seconds, displayEl, barEl, onTick, onDone }){
  let remaining = seconds;
  let interval = null;

  function render(){
    if(displayEl) displayEl.textContent = remaining;
    if(barEl) barEl.style.width = `${(remaining / seconds) * 100}%`;
    if(displayEl){
      displayEl.classList.toggle('low', remaining <= Math.ceil(seconds * 0.2));
    }
    if(onTick) onTick(remaining);
  }

  return {
    start(){
      this.stop();
      remaining = seconds;
      render();
      interval = setInterval(() => {
        remaining--;
        render();
        if(remaining <= 0){
          this.stop();
          if(onDone) onDone();
        }
      }, 1000);
    },
    // Restart from full duration, running immediately (used on "New Word")
    restart(){
      this.stop();
      remaining = seconds;
      render();
      interval = setInterval(() => {
        remaining--;
        render();
        if(remaining <= 0){
          this.stop();
          if(onDone) onDone();
        }
      }, 1000);
    },
    stop(){
      if(interval) clearInterval(interval);
      interval = null;
    },
    reset(){
      this.stop();
      remaining = seconds;
      render();
    },
    isRunning(){
      return interval !== null;
    }
  };
}

/** Wire up a difficulty pillbar; calls onChange(value) and marks active state. */
function wirePillbar(containerEl, dataAttr, onChange, defaultValue){
  const pills = containerEl.querySelectorAll('.pill');
  pills.forEach(p => {
    if(p.dataset[dataAttr] === defaultValue) p.classList.add('active');
    p.addEventListener('click', () => {
      pills.forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      onChange(p.dataset[dataAttr]);
    });
  });
}
