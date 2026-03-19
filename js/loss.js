// js/loss.js
const Loss = {
    currentProb: 0.3,
    
    init: function() {
        this.setupEventListeners();
        this.drawLossChart();
        this.updateLossDisplay();
    },
    
    setupEventListeners: function() {
        const slider = document.getElementById('prob-slider');
        if (slider) {
            slider.addEventListener('input', (e) => {
                this.currentProb = parseFloat(e.target.value);
                document.getElementById('prob-value').textContent = this.currentProb.toFixed(2);
                this.updateLossDisplay();
            });
        }
    },
    
    calculateLoss: function(prob) {
        return -Math.log(prob + 1e-10);
    },
    
    drawLossChart: function() {
        const svg = document.getElementById('loss-chart');
        if (!svg) return;
        
        const width = 400;
        const height = 200;
        const padding = 40;
        
        // 创建SVG内容
        let svgContent = `
            <defs>
                <linearGradient id="lossGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#1a73e8;stop-opacity:0.3" />
                    <stop offset="100%" style="stop-color:#1a73e8;stop-opacity:0" />
                </linearGradient>
            </defs>
        `;
        
        // 绘制坐标轴
        svgContent += `
            <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#ccc" stroke-width="1"/>
            <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="#ccc" stroke-width="1"/>
        `;
        
        // 绘制损失曲线
        const points = [];
        for (let i = 0; i <= 100; i++) {
            const prob = 0.01 + (i / 100) * 0.99;
            const loss = this.calculateLoss(prob);
            const x = padding + (prob * (width - 2 * padding));
            const y = height - padding - (loss / 5) * (height - 2 * padding);
            points.push(`${x},${y}`);
        }
        
        // 绘制填充区域
        svgContent += `
            <polygon points="${points.join(' ')} ${width - padding},${height - padding} ${padding},${height - padding}" fill="url(#lossGradient)"/>
        `;
        
        // 绘制曲线
        svgContent += `
            <polyline points="${points.join(' ')}" fill="none" stroke="#1a73e8" stroke-width="2"/>
        `;
        
        // 绘制当前点
        const currentX = padding + (this.currentProb * (width - 2 * padding));
        const currentY = height - padding - (this.calculateLoss(this.currentProb) / 5) * (height - 2 * padding);
        svgContent += `
            <circle cx="${currentX}" cy="${currentY}" r="6" fill="#1a73e8"/>
        `;
        
        // 添加标签
        svgContent += `
            <text x="${width / 2}" y="${height - 10}" text-anchor="middle" font-size="12">正确标记的概率</text>
            <text x="15" y="${height / 2}" text-anchor="middle" font-size="12" transform="rotate(-90, 15, ${height / 2})">损失值</text>
        `;
        
        svg.innerHTML = svgContent;
    },
    
    updateLossDisplay: function() {
        const loss = this.calculateLoss(this.currentProb);
        const lossNumber = document.getElementById('loss-number');
        const lossExplanation = document.getElementById('loss-explanation');
        
        if (lossNumber) {
            lossNumber.textContent = loss.toFixed(2);
        }
        
        if (lossExplanation) {
            const percentage = (this.currentProb * 100).toFixed(0);
            lossExplanation.textContent = `当模型对正确答案只有${percentage}%的信心时，损失为${loss.toFixed(2)}`;
        }
        
        // 更新图表上的点
        this.drawLossChart();
    }
};