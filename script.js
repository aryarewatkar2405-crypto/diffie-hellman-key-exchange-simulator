/**
 * ============================================================================
 * Diffie-Hellman Key Exchange Simulator
 * Pure Vanilla JavaScript implementation of modular arithmetic, step-by-step
 * simulation flow, interactive animations, and responsive state management.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  // Input fields
  const inputP = document.getElementById('input-p');
  const inputG = document.getElementById('input-g');
  const inputA = document.getElementById('input-a');
  const inputB = document.getElementById('input-b');

  // Badges & Feedbacks
  const pStatusBadge = document.getElementById('p-status-badge');
  const pFeedback = document.getElementById('p-feedback');
  const gFeedback = document.getElementById('g-feedback');
  const aFeedback = document.getElementById('a-feedback');
  const bFeedback = document.getElementById('b-feedback');

  // Navigation, Steps & Flowchart
  const stepProgressBar = document.getElementById('step-progress-bar');
  const stepNodes = document.querySelectorAll('.step-node');
  const flowSteps = document.querySelectorAll('.flow-step');
  const sectionStep1 = document.getElementById('section-step-1');
  const sectionStep2 = document.getElementById('section-step-2');
  const sectionStep3 = document.getElementById('section-step-3');

  // Action Buttons
  const resetBtn = document.getElementById('reset-btn');
  const loadDemoBtn = document.getElementById('load-demo-btn');
  const exampleBtn = document.getElementById('example-btn');
  const presetsMenu = document.getElementById('presets-menu');
  const presetItems = document.querySelectorAll('.preset-item:not(#random-preset-btn)');
  const randomPresetBtn = document.getElementById('random-preset-btn');
  
  const step1ContinueBtn = document.getElementById('step1-continue-btn');
  const calcPublicKeysBtn = document.getElementById('calc-public-keys-btn');
  const triggerExchangeBtn = document.getElementById('trigger-exchange-btn');
  const continueToSecretBtn = document.getElementById('continue-to-secret-btn');
  const calcSharedSecretBtn = document.getElementById('calc-shared-secret-btn');

  // Display Spans & Output Elements
  const valADisplay = document.getElementById('val-A');
  const valBDisplay = document.getElementById('val-B');
  const valKADisplay = document.getElementById('val-KA');
  const valKBDisplay = document.getElementById('val-KB');
  const chipKa = document.getElementById('chip-ka');
  const chipKb = document.getElementById('chip-kb');
  const valSharedSecretDisplay = document.getElementById('val-shared-secret');
  const sharedResultBanner = document.getElementById('shared-result-banner');

  // Exchange Bridge Nodes & Packet Tokens
  const bridgeA = document.getElementById('bridge-a');
  const bridgeB = document.getElementById('bridge-b');
  const bridgePubA = document.getElementById('bridge-A');
  const bridgePubB = document.getElementById('bridge-B');
  const packetA = document.getElementById('packet-a');
  const packetB = document.getElementById('packet-b');

  // State Management
  let currentStep = 1;
  let maxUnlockedStep = 1;
  let publicKeysGenerated = false;
  let sharedSecretGenerated = false;

  // Curated Safe Primes for Educational Demo Picker
  const SAFE_PRIMES = [23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127];

  // ==========================================================================
  // MATHEMATICAL FUNCTIONS
  // ==========================================================================

  /**
   * 1. Modular Exponentiation (Binary Exponentiation Algorithm):
   * Calculates (base^exp) % mod efficiently in O(log exp) time.
   * Uses JavaScript BigInt to completely avoid floating-point 64-bit precision overflow.
   */
  function modularExponentiation(base, exp, mod) {
    try {
      base = BigInt(base);
      exp = BigInt(exp);
      mod = BigInt(mod);

      if (mod <= 0n) return 0n;
      if (mod === 1n) return 0n;

      let result = 1n;
      base = base % mod;

      while (exp > 0n) {
        // If exp is odd, multiply base with result
        if (exp % 2n === 1n) {
          result = (result * base) % mod;
        }
        // exp must be even now
        exp = exp / 2n;
        base = (base * base) % mod;
      }
      return result;
    } catch (e) {
      console.error('Modular exponentiation error:', e);
      return 0n;
    }
  }

  /**
   * Primality Test:
   * Deterministic trial division up to sqrt(n) with 6k ± 1 optimization.
   */
  function isPrime(n) {
    n = Number(n);
    if (isNaN(n) || n < 2 || !Number.isInteger(n)) return false;
    if (n === 2 || n === 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
      if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
  }

  // ==========================================================================
  // INPUT VALIDATION & INLINE FEEDBACK
  // ==========================================================================

  /**
   * Validate Public Parameters (Step 1: p and g)
   */
  function validateStep1() {
    let isValid = true;
    const pRaw = inputP.value.trim();
    const gRaw = inputG.value.trim();
    const pVal = parseInt(pRaw, 10);
    const gVal = parseInt(gRaw, 10);

    // Validate Prime Modulus p
    if (pRaw === '' || isNaN(pVal)) {
      pFeedback.textContent = 'Please enter a valid prime integer for p.';
      pFeedback.className = 'input-feedback error';
      pStatusBadge.textContent = 'Required';
      pStatusBadge.className = 'label-info badge-error';
      isValid = false;
    } else if (pVal < 3) {
      pFeedback.textContent = 'Modulus (p) must be an integer ≥ 3.';
      pFeedback.className = 'input-feedback error';
      pStatusBadge.textContent = 'Invalid';
      pStatusBadge.className = 'label-info badge-error';
      isValid = false;
    } else if (!isPrime(pVal)) {
      pFeedback.textContent = `Warning: ${pVal} is not a prime number. Diffie-Hellman requires a prime modulus for security.`;
      pFeedback.className = 'input-feedback warn';
      pStatusBadge.textContent = 'Non-Prime';
      pStatusBadge.className = 'label-info badge-warn';
      // In educational simulator, allow non-prime with warning
    } else {
      pFeedback.textContent = `✓ ${pVal} is a valid prime number.`;
      pFeedback.className = 'input-feedback success';
      pStatusBadge.textContent = 'Prime ✓';
      pStatusBadge.className = 'label-info badge-valid';
    }

    // Validate Generator Base g
    if (gRaw === '' || isNaN(gVal)) {
      gFeedback.textContent = 'Please enter a positive integer for generator g.';
      gFeedback.className = 'input-feedback error';
      isValid = false;
    } else if (gVal < 2) {
      gFeedback.textContent = 'Generator (g) must be an integer ≥ 2.';
      gFeedback.className = 'input-feedback error';
      isValid = false;
    } else if (!isNaN(pVal) && gVal >= pVal) {
      gFeedback.textContent = `Generator (g) should normally be less than p (${pVal}).`;
      gFeedback.className = 'input-feedback warn';
    } else {
      gFeedback.textContent = `✓ Generator base g = ${gVal}`;
      gFeedback.className = 'input-feedback success';
    }

    updateDynamicMathLabels();
    return isValid;
  }

  /**
   * Validate Private Keys (Step 2: a and b)
   */
  function validateStep2() {
    let isValid = true;
    const pVal = parseInt(inputP.value.trim(), 10);
    const aRaw = inputA.value.trim();
    const bRaw = inputB.value.trim();
    const aVal = parseInt(aRaw, 10);
    const bVal = parseInt(bRaw, 10);

    // Validate Alice Private Key a
    if (aRaw === '' || isNaN(aVal)) {
      aFeedback.textContent = 'Alice private key cannot be empty.';
      aFeedback.className = 'input-feedback error';
      isValid = false;
    } else if (aVal < 1) {
      aFeedback.textContent = 'Alice private key must be a positive integer ≥ 1.';
      aFeedback.className = 'input-feedback error';
      isValid = false;
    } else if (!isNaN(pVal) && aVal >= pVal) {
      aFeedback.textContent = `Private key a must be a positive integer smaller than p (${pVal}).`;
      aFeedback.className = 'input-feedback warn';
    } else {
      aFeedback.textContent = '✓ Valid secret key.';
      aFeedback.className = 'input-feedback success';
    }

    // Validate Bob Private Key b
    if (bRaw === '' || isNaN(bVal)) {
      bFeedback.textContent = 'Bob private key cannot be empty.';
      bFeedback.className = 'input-feedback error';
      isValid = false;
    } else if (bVal < 1) {
      bFeedback.textContent = 'Bob private key must be a positive integer ≥ 1.';
      bFeedback.className = 'input-feedback error';
      isValid = false;
    } else if (!isNaN(pVal) && bVal >= pVal) {
      bFeedback.textContent = `Private key b must be a positive integer smaller than p (${pVal}).`;
      bFeedback.className = 'input-feedback warn';
    } else {
      bFeedback.textContent = '✓ Valid secret key.';
      bFeedback.className = 'input-feedback success';
    }

    updateDynamicMathLabels();
    return isValid;
  }

  /**
   * Invalidate downstream calculation states when user edits inputs
   * to ensure no stale results are displayed.
   */
  function invalidateCalculations() {
    publicKeysGenerated = false;
    sharedSecretGenerated = false;

    // Reset visual outputs to pending state
    valADisplay.textContent = '?';
    valBDisplay.textContent = '?';
    valKADisplay.textContent = '?';
    valKBDisplay.textContent = '?';
    if (chipKa) chipKa.textContent = '?';
    if (chipKb) chipKb.textContent = '?';
    valSharedSecretDisplay.textContent = '?';
    sharedResultBanner.style.display = 'none';

    if (bridgePubA) bridgePubA.textContent = '?';
    if (bridgePubB) bridgePubB.textContent = '?';
    if (packetA) packetA.textContent = 'Public Key A = ?';
    if (packetB) packetB.textContent = 'Public Key B = ?';

    document.querySelectorAll('.val-A').forEach(el => el.textContent = '?');
    document.querySelectorAll('.val-B').forEach(el => el.textContent = '?');
    document.querySelectorAll('.track-val-A').forEach(el => el.textContent = '?');
    document.querySelectorAll('.track-val-B').forEach(el => el.textContent = '?');
    document.querySelectorAll('.val-shared-secret').forEach(el => el.textContent = '?');
  }

  /**
   * Dynamically update all equation tokens across the page
   */
  function updateDynamicMathLabels() {
    const p = inputP.value.trim() || '23';
    const g = inputG.value.trim() || '5';
    const a = inputA.value.trim() || '6';
    const b = inputB.value.trim() || '15';

    document.querySelectorAll('.val-p').forEach(el => el.textContent = p);
    document.querySelectorAll('.val-g').forEach(el => el.textContent = g);
    document.querySelectorAll('.val-a').forEach(el => el.textContent = a);
    document.querySelectorAll('.val-b').forEach(el => el.textContent = b);

    if (bridgeA) bridgeA.textContent = a;
    if (bridgeB) bridgeB.textContent = b;
  }

  // ==========================================================================
  // SIMULATION STEP CONTROLLER
  // ==========================================================================

  function setStep(stepNumber, scroll = true) {
    currentStep = stepNumber;
    if (stepNumber > maxUnlockedStep) {
      maxUnlockedStep = stepNumber;
    }

    // Update Progress Bar (0%, 50%, 100%)
    const progressPercent = ((stepNumber - 1) / 2) * 100;
    stepProgressBar.style.width = `${progressPercent}%`;

    // Update Step Nodes
    stepNodes.forEach((node) => {
      const nodeStep = parseInt(node.getAttribute('data-step'), 10);
      node.classList.remove('active', 'completed');

      if (nodeStep < stepNumber) {
        node.classList.add('completed');
      } else if (nodeStep === stepNumber) {
        node.classList.add('active');
      }
    });

    // Update Flowchart Highlight
    updateFlowchartIndicator(stepNumber);

    // Update Step Cards Highlighting
    const sections = [sectionStep1, sectionStep2, sectionStep3];
    sections.forEach((sec, idx) => {
      if (sec) {
        if (idx + 1 === stepNumber) {
          sec.classList.add('active-step');
        } else {
          sec.classList.remove('active-step');
        }
      }
    });

    // Smooth Scroll to Current Section
    if (scroll) {
      const targetSec = sections[stepNumber - 1];
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  function updateFlowchartIndicator(stepNumber) {
    flowSteps.forEach((el, idx) => {
      el.classList.remove('active');
      if (stepNumber === 1 && idx === 0) el.classList.add('active');
      if (stepNumber === 2) {
        if (idx === 1 || (publicKeysGenerated && (idx === 2 || idx === 3))) {
          el.classList.add('active');
        }
      }
      if (stepNumber === 3) {
        if (idx >= 3) el.classList.add('active');
      }
    });
  }

  // ==========================================================================
  // CORE PROTOCOL CALCULATIONS
  // ==========================================================================

  /**
   * 2. Public Key Generation:
   * Alice calculates: A = (g^a) mod p
   * Bob calculates:   B = (g^b) mod p
   */
  function calculatePublicKeys() {
    if (!validateStep1() || !validateStep2()) {
      return false;
    }

    const p = BigInt(inputP.value.trim());
    const g = BigInt(inputG.value.trim());
    const a = BigInt(inputA.value.trim());
    const b = BigInt(inputB.value.trim());

    // Compute public keys dynamically
    const pubA = modularExponentiation(g, a, p);
    const pubB = modularExponentiation(g, b, p);

    const pubAStr = pubA.toString();
    const pubBStr = pubB.toString();

    // Update display values
    valADisplay.textContent = pubAStr;
    valBDisplay.textContent = pubBStr;

    // Update Communication Bridge & Transmission Tokens
    if (bridgePubA) bridgePubA.textContent = pubAStr;
    if (bridgePubB) bridgePubB.textContent = pubBStr;
    if (packetA) packetA.textContent = `Public Key A = ${pubAStr}`;
    if (packetB) packetB.textContent = `Public Key B = ${pubBStr}`;

    document.querySelectorAll('.val-A').forEach(el => el.textContent = pubAStr);
    document.querySelectorAll('.val-B').forEach(el => el.textContent = pubBStr);
    document.querySelectorAll('.track-val-A').forEach(el => el.textContent = pubAStr);
    document.querySelectorAll('.track-val-B').forEach(el => el.textContent = pubBStr);

    publicKeysGenerated = true;
    restartPacketAnimation();
    updateFlowchartIndicator(2);

    // Scroll to communication diagram smoothly
    const commWrapper = document.getElementById('comm-diagram-wrapper');
    if (commWrapper) {
      commWrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    return true;
  }

  /**
   * 3. Shared Secret Generation:
   * Alice calculates: K_A = (B^a) mod p
   * Bob calculates:   K_B = (A^b) mod p
   * Mathematical Equality: (g^b)^a = (g^a)^b = g^(ab) mod p
   */
  function calculateSharedSecret() {
    if (!publicKeysGenerated) {
      calculatePublicKeys();
    }

    const p = BigInt(inputP.value.trim());
    const a = BigInt(inputA.value.trim());
    const b = BigInt(inputB.value.trim());

    const pubA = BigInt(valADisplay.textContent);
    const pubB = BigInt(valBDisplay.textContent);

    // Alice computes K_A = B^a mod p
    const secretAlice = modularExponentiation(pubB, a, p);
    // Bob computes K_B = A^b mod p
    const secretBob = modularExponentiation(pubA, b, p);

    const secretAliceStr = secretAlice.toString();
    const secretBobStr = secretBob.toString();

    valKADisplay.textContent = secretAliceStr;
    valKBDisplay.textContent = secretBobStr;
    if (chipKa) chipKa.textContent = secretAliceStr;
    if (chipKb) chipKb.textContent = secretBobStr;

    valSharedSecretDisplay.textContent = secretAliceStr;
    document.querySelectorAll('.val-shared-secret').forEach(el => {
      el.textContent = secretAliceStr;
    });

    sharedSecretGenerated = true;
    sharedResultBanner.style.display = 'flex';

    setStep(3);
  }

  /**
   * Replay transmission token animations on the network bridge
   */
  function restartPacketAnimation() {
    if (packetA && packetB) {
      packetA.style.animation = 'none';
      packetB.style.animation = 'none';
      void packetA.offsetWidth; // Trigger DOM reflow
      void packetB.offsetWidth;
      packetA.style.animation = 'transmitRight 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite';
      packetB.style.animation = 'transmitLeft 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite';
    }
  }

  // ==========================================================================
  // PRESETS & RESET FUNCTIONALITY
  // ==========================================================================

  function loadValues(p, g, a, b) {
    inputP.value = p;
    inputG.value = g;
    inputA.value = a;
    inputB.value = b;

    validateStep1();
    validateStep2();
    invalidateCalculations();

    // Default calculations for seamless initial preview
    valADisplay.textContent = '8';
    valBDisplay.textContent = '19';
    valKADisplay.textContent = '2';
    valKBDisplay.textContent = '2';
    if (chipKa) chipKa.textContent = '2';
    if (chipKb) chipKb.textContent = '2';
    valSharedSecretDisplay.textContent = '2';

    if (bridgeA) bridgeA.textContent = a;
    if (bridgeB) bridgeB.textContent = b;
    if (bridgePubA) bridgePubA.textContent = '8';
    if (bridgePubB) bridgePubB.textContent = '19';
    if (packetA) packetA.textContent = 'Public Key A = 8';
    if (packetB) packetB.textContent = 'Public Key B = 19';

    document.querySelectorAll('.val-A').forEach(el => el.textContent = '8');
    document.querySelectorAll('.val-B').forEach(el => el.textContent = '19');
    document.querySelectorAll('.track-val-A').forEach(el => el.textContent = '8');
    document.querySelectorAll('.track-val-B').forEach(el => el.textContent = '19');
    document.querySelectorAll('.val-shared-secret').forEach(el => el.textContent = '2');

    updateDynamicMathLabels();
    maxUnlockedStep = 1;
    setStep(1, true);
    presetsMenu.parentElement.classList.remove('open');
  }

  function resetSimulator() {
    loadValues(23, 5, 6, 15);
  }

  function generateRandomSafeParameters() {
    const randomPrime = SAFE_PRIMES[Math.floor(Math.random() * SAFE_PRIMES.length)];
    const generators = [2, 3, 5].filter(x => x < randomPrime);
    const randomG = generators[Math.floor(Math.random() * generators.length)] || 2;

    const randomA = Math.floor(Math.random() * (randomPrime - 4)) + 3;
    let randomB = Math.floor(Math.random() * (randomPrime - 4)) + 3;
    if (randomB === randomA) randomB = (randomA % (randomPrime - 3)) + 2;

    inputP.value = randomPrime;
    inputG.value = randomG;
    inputA.value = randomA;
    inputB.value = randomB;

    validateStep1();
    validateStep2();
    invalidateCalculations();
    updateDynamicMathLabels();

    maxUnlockedStep = 1;
    setStep(1, true);
    presetsMenu.parentElement.classList.remove('open');
  }

  // ==========================================================================
  // EVENT LISTENERS
  // ==========================================================================

  // Live input changes
  [inputP, inputG].forEach(inp => {
    inp.addEventListener('input', () => {
      validateStep1();
      invalidateCalculations();
    });
  });

  [inputA, inputB].forEach(inp => {
    inp.addEventListener('input', () => {
      validateStep2();
      invalidateCalculations();
    });
  });

  // Step 1: Continue Button
  step1ContinueBtn.addEventListener('click', () => {
    if (validateStep1()) {
      setStep(2);
    }
  });

  // Step 2: Generate Public Keys
  calcPublicKeysBtn.addEventListener('click', () => {
    calculatePublicKeys();
  });

  // Exchange Animation Replay
  triggerExchangeBtn.addEventListener('click', () => {
    restartPacketAnimation();
  });

  // Proceed to Step 3 Button
  continueToSecretBtn.addEventListener('click', () => {
    setStep(3);
  });

  // Step 3: Generate Shared Secret
  calcSharedSecretBtn.addEventListener('click', () => {
    calculateSharedSecret();
  });

  // Step Navigation Bar Click
  stepNodes.forEach(node => {
    node.addEventListener('click', () => {
      const targetStep = parseInt(node.getAttribute('data-step'), 10);
      if (targetStep <= maxUnlockedStep || targetStep === 1) {
        setStep(targetStep);
      }
    });
  });

  // Reset & Demo Action Buttons
  resetBtn.addEventListener('click', resetSimulator);
  if (loadDemoBtn) loadDemoBtn.addEventListener('click', resetSimulator);

  // Preset Dropdown Toggle
  exampleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    presetsMenu.parentElement.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!presetsMenu.contains(e.target) && !exampleBtn.contains(e.target)) {
      presetsMenu.parentElement.classList.remove('open');
    }
  });

  // Preset Items
  presetItems.forEach(item => {
    item.addEventListener('click', () => {
      const p = parseInt(item.getAttribute('data-p'), 10);
      const g = parseInt(item.getAttribute('data-g'), 10);
      const a = parseInt(item.getAttribute('data-a'), 10);
      const b = parseInt(item.getAttribute('data-b'), 10);

      inputP.value = p;
      inputG.value = g;
      inputA.value = a;
      inputB.value = b;

      validateStep1();
      validateStep2();
      invalidateCalculations();
      updateDynamicMathLabels();
      maxUnlockedStep = 1;
      setStep(1, true);
      presetsMenu.parentElement.classList.remove('open');
    });
  });

  // Random Preset Button
  randomPresetBtn.addEventListener('click', generateRandomSafeParameters);

  // ==========================================================================
  // INITIALIZATION ON PAGE LOAD
  // ==========================================================================
  validateStep1();
  validateStep2();
  updateDynamicMathLabels();
  setStep(1, false);
});
