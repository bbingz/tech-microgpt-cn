// js/inference.js
const Inference = {
    temperature: 1.0,
    tokens: ['BOS', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'],
    
    init: function() {
        this.setupEventListeners();
        this.updateDistribution();
    },
    
    setupEventListeners: function() {
        const tempSlider = document.getElementById('temperature-slider');
        if (tempSlider) {
            tempSlider.addEventListener('input', (e) => {
                this.temperature = parseFloat(e.target.value);
                document.getElementById('temperature-value').textContent = this.temperature.toFixed(1);
                this.updateDistribution();
            });
        }
        
        document.getElementById('generate-btn')?.addEventListener('click', () => this.generateName());
        document.getElementById('step-generate')?.addEventListener('click', () => this.stepGenerate());
    },
    
    generateLogits: function() {
        const logits = [];
        for (let i = 0; i < this.tokens.length; i++) {
            logits.push(Math.random() * 4 - 2);
        }
        logits[4] = 2.8;
        logits[0] = 1.2;
        logits[12] = 1.8;
        logits[13] = 0.5;
        return logits;
    },
    
    softmax: function(logits) {
        const maxLogit = Math.max(...logits);
        const exps = logits.map(x => Math.exp(x - maxLogit));
        const sumExps = exps.reduce((a, b) => a + b, 0);
        return exps.map(x => x / sumExps);
    },
    
    applyTemperature: function(logits) {
        return logits.map(l => l / this.temperature);
    },
    
    updateDistribution: function() {
        const logits = this.generateLogits();
        const tempLogits = this.applyTemperature(logits);
        const probs = this.softmax(tempLogits);
        
        this.displayProbabilities(probs);
        this.updateEntropy(probs);
    },
    
    displayProbabilities: function(probs) {
        const container = document.getElementById('prob-bars');
        if (!container) return;
        
        let html = '';
        const maxProb = Math.max(...probs);
        
        for (let i = 0; i < Math.min(10, probs.length); i++) {
            const prob = probs[i];
            const percentage = (prob * 100).toFixed(1);
            const isTop = prob === maxProb;
            
            html += `<div class="prob-bar ${isTop ? 'top' : ''}"><span class="prob-label">${this.tokens[i]}</span><div class="prob-fill-container"><div class="prob-fill" style="width: ${percentage}%"></div></div><span class="prob-value">${percentage}%</span></div>`;
        }
        
        html += `<div class="prob-bar"><span class="prob-label">其他</span><div class="prob-fill-container"><div class="prob-fill" style="width: ${(probs.slice(10).reduce((a, b) => a + b, 0) * 100).toFixed(1)}%"></div></div><span class="prob-value">${(probs.slice(10).reduce((a, b) => a + b, 0) * 100).toFixed(1)}%</span></div>`;
        
        container.innerHTML = html;
        
        const topIndex = probs.indexOf(maxProb);
        document.getElementById('top-token').textContent = this.tokens[topIndex];
    },
    
    updateEntropy: function(probs) {
        const entropy = -probs.reduce((sum, p) => sum + (p > 0 ? p * Math.log(p) : 0), 0);
        document.getElementById('entropy-value').textContent = entropy.toFixed(2);
    },
    
    generateName: function() {
        const container = document.getElementById('generated-output');
        const stepsContainer = document.getElementById('generation-steps');
        if (!container) return;
        
        let name = '';
        let steps = [];
        
        for (let pos = 0; pos < 10; pos++) {
            const logits = this.generateLogits();
            const tempLogits = this.applyTemperature(logits);
            const probs = this.softmax(tempLogits);
            
            const rand = Math.random();
            let cumProb = 0;
            let sampledId = 0;
            for (let i = 0; i < probs.length; i++) {
                cumProb += probs[i];
                if (rand < cumProb) {
                    sampledId = i;
                    break;
                }
            }
            
            if (sampledId === 0) break;
            
            name += this.tokens[sampledId];
            steps.push({ position: pos, input: pos === 0 ? 'BOS' : name.slice(-1), output: this.tokens[sampledId], probability: (probs[sampledId] * 100).toFixed(1) });
        }
        
        container.innerHTML = `<div class="name-result">生成的人名：<strong>${name || '(空)'}</strong></div>`;
        
        let stepsHtml = '<h5>生成步骤</h5>';
        steps.forEach(step => {
            stepsHtml += `<div class="step-item">位置${step.position}：输入"${step.input}" → 输出"${step.output}" (${step.probability}%)</div>`;
        });
        stepsContainer.innerHTML = stepsHtml;
    },
    
    stepGenerate: function() {
        const container = document.getElementById('generation-steps');
        if (!container) return;
        
        const demoSteps = [
            { position: 0, input: 'BOS', output: 'k', probability: '28%' },
            { position: 1, input: 'k', output: 'a', probability: '35%' },
            { position: 2, input: 'a', output: 'r', probability: '22%' },
            { position: 3, input: 'r', output: 'a', probability: '30%' },
            { position: 4, input: 'a', output: 'i', probability: '18%' },
            { position: 5, input: 'i', output: 'BOS', probability: '45%' }
        ];
        
        let html = '<h5>逐步生成演示："karai"</h5>';
        demoSteps.forEach(step => {
            html += `<div class="step-item">位置${step.position}：给定"${step.input}" → 采样"${step.output}" (${step.probability})</div>`;
        });
        
        container.innerHTML = html;
        document.getElementById('generated-output').innerHTML = '<div class="name-result">生成的人名：<strong>karai</strong></div>';
    }
};