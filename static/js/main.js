/**
 * CipherVault Frontend Engine
 * Handles State Management, Async API requests, Animations, and Web Storage Persistence.
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const passwordDisplay = document.getElementById('password-display');
    const copyBtn = document.getElementById('copy-btn');
    const generateBtn = document.getElementById('generate-btn');
    
    // Sliders & Configuration Toggles
    const lengthSlider = document.getElementById('length-slider');
    const lengthVal = document.getElementById('length-val');
    const chkUppercase = document.getElementById('chk-uppercase');
    const chkLowercase = document.getElementById('chk-lowercase');
    const chkNumbers = document.getElementById('chk-numbers');
    const chkSymbols = document.getElementById('chk-symbols');
    const chkExcludeSimilar = document.getElementById('chk-exclude-similar');
    
    // Strength Meter Indicators
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');
    const strengthFeedback = document.getElementById('strength-feedback');
    
    // History Tracking System
    const historyList = document.getElementById('history-list');
    const clearHistoryBtn = document.getElementById('clear-history-btn');

    // --- Core State Variables ---
    let passwordHistory = JSON.parse(localStorage.getItem('cipherVaultHistory')) || [];

    // Initialize UI Component States
    updateSliderBackground();
    renderHistory();

    // --- Event Listeners ---
    lengthSlider.addEventListener('input', (e) => {
        lengthVal.textContent = e.target.value;
        updateSliderBackground();
    });

    generateBtn.addEventListener('click', generatePassword);
    copyBtn.addEventListener('click', () => copyToClipboard(passwordDisplay.value, copyBtn));
    clearHistoryBtn.addEventListener('click', clearHistory);

    // Dynamic Tracking for Range Slider Fill Effect
    function updateSliderBackground() {
        const min = lengthSlider.min || 6;
        const max = lengthSlider.max || 64;
        const val = lengthSlider.value;
        const percentage = ((val - min) / (max - min)) * 100;
        lengthSlider.style.background = `linear-gradient(to right, var(--accent) 0%, var(--accent) ${percentage}%, var(--bg-input) ${percentage}%, var(--bg-input) 100%)`;
    }

    // --- Core Operations ---
    async function generatePassword() {
        // Build payload matching backend expectation variables
        const payload = {
            length: parseInt(lengthSlider.value, 10),
            uppercase: chkUppercase.checked,
            lowercase: chkLowercase.checked,
            numbers: chkNumbers.checked,
            symbols: chkSymbols.checked,
            exclude_similar: chkExcludeSimilar.checked
        };

        // Add transient loading effect to button state
        generateBtn.disabled = true;
        generateBtn.innerHTML = `<span>Generating...</span><i class="fa-solid fa-spinner fa-spin"></i>`;

        try {
            const response = await fetch('/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || 'An unexpected runtime error occurred.');
                return;
            }

            // Populate text interface fields
            passwordDisplay.value = data.password;
            copyBtn.disabled = false;

            // Apply strength metrics visually
            updateStrengthMeter(data.strength, data.feedback);

            // Update persistent logging metrics arrays
            pushToHistory(data.password);

        } catch (error) {
            console.error('API Handshake Failure:', error);
            alert('Failed to connect to the backend generation engine.');
        } finally {
            // Restore visual layout interactions button states
            generateBtn.disabled = false;
            generateBtn.innerHTML = `<span>Generate Password</span><i class="fa-solid fa-arrow-right-long"></i>`;
        }
    }

    function updateStrengthMeter(score, feedback) {
        // Standardize design color schemes configurations mapping variables arrays
        const configurations = {
            0: { width: '15%', color: 'var(--danger)', text: 'Very Weak' },
            1: { width: '30%', color: 'var(--danger)', text: 'Weak' },
            2: { width: '50%', color: 'var(--warning)', text: 'Medium' },
            3: { width: '75%', color: 'var(--accent)', text: 'Strong' },
            4: { width: '100%', color: 'var(--success)', text: 'Excellent' }
        };

        const config = configurations[score] || configurations[0];
        
        strengthBar.style.width = config.width;
        strengthBar.style.backgroundColor = config.color;
        strengthText.textContent = config.text;
        strengthText.style.color = config.color;
        strengthFeedback.textContent = feedback;
    }

    // --- Clipboard Controller Native Systems ---
    async function copyToClipboard(text, trackingBtn) {
        if (!text) return;

        try {
            await navigator.clipboard.writeText(text);
            trackingBtn.classList.add('copied');
            
            // Revert back out from visual transformation after delay window bounds
            setTimeout(() => {
                trackingBtn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Native Copy Operation Aborted:', err);
            // Fallback for secure context restriction failure scenarios
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed'; // Avoid page scrolling
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                trackingBtn.classList.add('copied');
                setTimeout(() => trackingBtn.classList.remove('copied'), 2000);
            } catch (fallbackErr) {
                alert('Unable to securely copy text to clipboard.');
            }
            document.body.removeChild(textarea);
        }
    }

    // --- State Storage Tracking Logic Array Controllers ---
    function pushToHistory(password) {
        // Dedup if matching sequential output directly
        if (passwordHistory.length > 0 && passwordHistory[0] === password) return;

        passwordHistory.unshift(password);
        
        // Enforce configuration limit structure boundaries constraint rules
        if (passwordHistory.length > 5) {
            passwordHistory.pop();
        }

        localStorage.setItem('cipherVaultHistory', JSON.stringify(passwordHistory));
        renderHistory();
    }

    function renderHistory() {
        if (passwordHistory.length === 0) {
            historyList.innerHTML = `<li class="empty-history-msg">No passwords generated yet.</li>`;
            return;
        }

        historyList.innerHTML = '';
        passwordHistory.forEach((pwd, idx) => {
            const li = document.createElement('li');
            li.className = 'history-item';
            
            // Truncation safeguard handling done gracefully via template variables
            li.innerHTML = `
                <span class="history-pwd" title="${pwd}">${escapeHtml(pwd)}</span>
                <button class="icon-btn history-copy-btn" title="Copy password">
                    <i class="fa-regular fa-copy"></i>
                    <span class="tooltip">Copied!</span>
                </button>
            `;

            // Attach dynamic execution events to individual list elements programmatically
            const historicalCopyBtn = li.querySelector('.history-copy-btn');
            historicalCopyBtn.addEventListener('click', () => copyToClipboard(pwd, historicalCopyBtn));

            historyList.appendChild(li);
        });
    }

    function clearHistory() {
        if (passwordHistory.length === 0) return;
        
        if (confirm('Are you sure you want to clear your local generation history?')) {
            passwordHistory = [];
            localStorage.removeItem('cipherVaultHistory');
            renderHistory();
        }
    }

    // Security sanitization utility layer
    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")
                  .replace(/"/g, "&quot;")
                  .replace(/'/g, "&#039;");
    }
});