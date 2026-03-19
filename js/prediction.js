// js/prediction.js
const Prediction = {
    currentStep: 0,
    tokens: [26, 10, 15, 26],  // BOS, 张, 伟, BOS
    chars: ['BOS', '张', '伟', 'BOS'],
    
    init: function() {
        this.setupEventListeners();
        this.displayStep();
    },
    
    displayStep: function() {
        const vizContainer = document.getElementById('prediction-visualization');
        const explainContainer = document.getElementById('prediction-explanation');
        const stepDisplay = document.getElementById('pred-step');
        
        // 更新步骤显示
        stepDisplay.textContent = `${this.currentStep + 1} / ${this.tokens.length}`;
        
        // 创建可视化
        let html = '<div class="sequence-display">';
        
        // 输入序列
        html += '<div class="input-sequence">';
        html += '<h4>输入序列</h4>';
        html += '<div class="token-row">';
        for (let i = 0; i <= this.currentStep; i++) {
            html += `<div class="token-box input">${this.chars[i]}</div>`;
            if (i < this.currentStep) {
                html += '<div class="arrow">→</div>';
            }
        }
        html += '</div></div>';
        
        // 目标标记
        html += '<div class="target-sequence">';
        html += '<h4>目标标记</h4>';
        html += '<div class="token-row">';
        if (this.currentStep < this.tokens.length - 1) {
            html += `<div class="token-box target">${this.chars[this.currentStep + 1]}</div>`;
        } else {
            html += '<div class="token-box target">完成</div>';
        }
        html += '</div></div>';
        
        html += '</div>';
        
        vizContainer.innerHTML = html;
        
        // 更新解释
        const inputChars = this.chars.slice(0, this.currentStep + 1).join(', ');
        const targetChar = this.currentStep < this.tokens.length - 1 ? 
            this.chars[this.currentStep + 1] : '序列结束';
        
        explainContainer.innerHTML = `
            <p><strong>给定 [${inputChars}] → 预测 "${targetChar}"</strong></p>
            <p>这是第 ${this.currentStep + 1} 个训练示例。模型需要学习在看到 "${inputChars}" 后预测下一个字符。</p>
        `;
    },
    
    nextStep: function() {
        if (this.currentStep < this.tokens.length - 1) {
            this.currentStep++;
            this.displayStep();
        }
    },
    
    prevStep: function() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.displayStep();
        }
    },
    
    setupEventListeners: function() {
        const prevBtn = document.getElementById('pred-prev');
        const nextBtn = document.getElementById('pred-next');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevStep());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextStep());
        }
    }
};
