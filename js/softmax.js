// js/softmax.js
const Softmax = {
    logits: [2.0, 1.0, 0.5, -0.5, 3.0],
    labels: ['a', 'b', 'c', 'd', 'e'],
    
    init: function() {
        this.createSliders();
        this.updateDisplay();
    },
    
    createSliders: function() {
        const container = document.getElementById('logit-sliders');
        if (!container) return;
        
        let html = '';
        this.labels.forEach((label, index) => {
            html += `
                <div class="logit-slider">
                    <label>${label}:</label>
                    <input type="range" id="logit-${index}" min="-5" max="5" step="0.1" value="${this.logits[index]}">
                    <span id="logit-value-${index}">${this.logits[index]}</span>
                </div>
            `;
        });
        container.innerHTML = html;
        
        // 添加事件监听器
        this.labels.forEach((label, index) => {
            const slider = document.getElementById(`logit-${index}`);
            if (slider) {
                slider.addEventListener('input', (e) => {
                    this.logits[index] = parseFloat(e.target.value);
                    document.getElementById(`logit-value-${index}`).textContent = this.logits[index].toFixed(1);
                    this.updateDisplay();
                });
            }
        });
    },
    
    calculateSoftmax: function() {
        const maxLogit = Math.max(...this.logits);
        const exps = this.logits.map(x => Math.exp(x - maxLogit));
        const sumExps = exps.reduce((a, b) => a + b, 0);
        return exps.map(x => x / sumExps);
    },
    
    updateDisplay: function() {
        const probs = this.calculateSoftmax();
        this.displayProbabilities(probs);
        this.displayCalculation(probs);
    },
    
    displayProbabilities: function(probs) {
        const container = document.getElementById('probability-bars');
        if (!container) return;
        
        let html = '';
        this.labels.forEach((label, index) => {
            const prob = probs[index];
            const percentage = (prob * 100).toFixed(1);
            html += `
                <div class="probability-bar">
                    <div class="bar-label">${label}</div>
                    <div class="bar-container">
                        <div class="bar-fill" style="width: ${percentage}%"></div>
                    </div>
                    <div class="bar-value">${percentage}%</div>
                </div>
            `;
        });
        container.innerHTML = html;
    },
    
    displayCalculation: function(probs) {
        const container = document.getElementById('softmax-calculation');
        if (!container) return;
        
        const maxLogit = Math.max(...this.logits);
        const exps = this.logits.map(x => Math.exp(x - maxLogit));
        const sumExps = exps.reduce((a, b) => a + b, 0);
        
        let html = `
            <div class="calc-step">
                <strong>步骤1：找到最大值</strong>
                <p>max_val = ${maxLogit.toFixed(2)}</p>
            </div>
            <div class="calc-step">
                <strong>步骤2：计算指数（减去最大值）</strong>
                <p>exps = [${exps.map(x => x.toFixed(3)).join(', ')}]</p>
            </div>
            <div class="calc-step">
                <strong>步骤3：求和</strong>
                <p>total = ${sumExps.toFixed(3)}</p>
            </div>
            <div class="calc-step">
                <strong>步骤4：归一化</strong>
                <p>probs = [${probs.map(x => x.toFixed(3)).join(', ')}]</p>
            </div>
        `;
        container.innerHTML = html;
    }
};
