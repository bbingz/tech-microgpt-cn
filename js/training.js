// js/training.js
const Training = {
    currentStep: 0,
    totalSteps: 100,
    lossHistory: [],
    generatedNames: [],
    sampleNames: ['xqbzjf', 'mwplkt', 'gvrcnx', 'kamon', 'karai', 'anna', 'anton', '张伟', '王芳', '李娜'],
    
    init: function() {
        this.generateTrainingData();
        this.setupEventListeners();
        this.updateDisplay();
    },
    
    generateTrainingData: function() {
        this.lossHistory = [];
        for (let i = 0; i <= this.totalSteps; i++) {
            const progress = i / this.totalSteps;
            const baseLoss = 3.37;
            const decay = Math.exp(-progress * 3);
            const noise = (Math.random() - 0.5) * 0.1;
            this.lossHistory.push(baseLoss * decay + 0.5 + noise);
        }
        
        this.generatedNames = [];
        for (let i = 0; i <= this.totalSteps; i += 10) {
            const nameIndex = Math.min(Math.floor(i / 10), this.sampleNames.length - 1);
            this.generatedNames.push({
                step: i,
                name: this.sampleNames[nameIndex]
            });
        }
    },
    
    setupEventListeners: function() {
        const slider = document.getElementById('step-slider');
        if (slider) {
            slider.addEventListener('input', (e) => {
                this.currentStep = parseInt(e.target.value);
                this.updateDisplay();
            });
        }
    },
    
    updateDisplay: function() {
        document.getElementById('step-value').textContent = `${this.currentStep} / ${this.totalSteps}`;
        this.drawLossChart();
        const currentLoss = this.lossHistory[this.currentStep];
        document.getElementById('current-loss-value').textContent = currentLoss.toFixed(2);
        this.updateGeneratedNames();
        this.updateStepDetails();
    },
    
    drawLossChart: function() {
        const svg = document.getElementById('training-chart');
        if (!svg) return;
        
        const width = 500;
        const height = 200;
        const padding = 40;
        
        let svgContent = '';
        svgContent += `<line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#ccc" stroke-width="1"/>`;
        svgContent += `<line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="#ccc" stroke-width="1"/>`;
        
        const randomY = height - padding - ((3.37 - 0.5) / 3) * (height - 2 * padding);
        svgContent += `<line x1="${padding}" y1="${randomY}" x2="${width - padding}" y2="${randomY}" stroke="#ff6b6b" stroke-width="1" stroke-dasharray="5,5"/>`;
        svgContent += `<text x="${width - padding + 5}" y="${randomY + 4}" font-size="10" fill="#ff6b6b">随机猜测</text>`;
        
        let points = [];
        for (let i = 0; i <= this.currentStep; i++) {
            const x = padding + (i / this.totalSteps) * (width - 2 * padding);
            const y = height - padding - ((this.lossHistory[i] - 0.5) / 3) * (height - 2 * padding);
            points.push(`${x},${y}`);
        }
        
        if (points.length > 1) {
            svgContent += `<polyline points="${points.join(' ')}" fill="none" stroke="#1a73e8" stroke-width="2"/>`;
        }
        
        if (this.currentStep < this.lossHistory.length) {
            const currentX = padding + (this.currentStep / this.totalSteps) * (width - 2 * padding);
            const currentY = height - padding - ((this.lossHistory[this.currentStep] - 0.5) / 3) * (height - 2 * padding);
            svgContent += `<circle cx="${currentX}" cy="${currentY}" r="6" fill="#1a73e8"/>`;
        }
        
        svgContent += `<text x="${width / 2}" y="${height - 10}" text-anchor="middle" font-size="12">训练步骤</text>`;
        svgContent += `<text x="15" y="${height / 2}" text-anchor="middle" font-size="12" transform="rotate(-90, 15, ${height / 2})">损失值</text>`;
        
        svg.innerHTML = svgContent;
    },
    
    updateGeneratedNames: function() {
        const container = document.getElementById('name-evolution');
        if (!container) return;
        
        const relevantNames = this.generatedNames.filter(n => n.step <= this.currentStep);
        let html = '';
        relevantNames.forEach((item, index) => {
            const isLast = index === relevantNames.length - 1;
            html += `<div class="name-item ${isLast ? 'current' : ''}"><span class="name-step">步骤 ${item.step}</span><span class="name-text">${item.name}</span></div>`;
        });
        container.innerHTML = html || '<p>尚未生成任何人名</p>';
    },
    
    updateStepDetails: function() {
        const container = document.getElementById('step-details');
        if (!container) return;
        
        const currentLoss = this.lossHistory[this.currentStep];
        const docIndex = this.currentStep % 10;
        const docNames = ['张伟', '王芳', '李娜', '刘洋', '陈静', '杨光', '赵敏', '黄磊', '周杰', '吴艳'];
        
        container.innerHTML = `<div class="detail-grid"><div class="detail-item"><strong>选择文档</strong><p>"${docNames[docIndex]}"</p></div><div class="detail-item"><strong>标记化</strong><p>[BOS, ${docNames[docIndex].split('').join(', ')}, BOS]</p></div><div class="detail-item"><strong>计算损失</strong><p>平均交叉熵：${currentLoss.toFixed(3)}</p></div><div class="detail-item"><strong>Adam更新</strong><p>使用动量和自适应学习率更新参数</p></div></div>`;
    }
};