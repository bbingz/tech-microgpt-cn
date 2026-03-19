// js/gpt.js
const GPT = {
    currentStep: 0,
    totalSteps: 11,
    
    steps: [
        { name: '输入标记', desc: '输入标记ID（如"e"）', vector: 'token_id' },
        { name: '标记嵌入', desc: '从wte表中查找标记嵌入向量', vector: 'tok_emb' },
        { name: '位置嵌入', desc: '从wpe表中查找位置嵌入向量', vector: 'pos_emb' },
        { name: '组合嵌入', desc: '将标记和位置嵌入相加', vector: 'combined' },
        { name: 'RMSNorm', desc: '归一化：将向量缩放到单位均方根', vector: 'normalized' },
        { name: '注意力', desc: '多头注意力：Q·K → 权重 → 加权V', vector: 'attention' },
        { name: '残差连接', desc: '将注意力输出加回输入', vector: 'residual1' },
        { name: 'MLP-线性', desc: '投影到64维隐藏层', vector: 'mlp_hidden' },
        { name: 'ReLU', desc: '将所有负值置零', vector: 'relu' },
        { name: 'MLP-输出', desc: '投影回16维', vector: 'mlp_out' },
        { name: '输出logits', desc: '投影到27维（词汇表大小）', vector: 'logits' }
    ],
    
    // 模拟的向量数据
    vectors: {
        token_id: { dim: 1, values: [4], label: '标记ID' },
        tok_emb: { dim: 8, values: [0.1, -0.2, 0.3, -0.1, 0.2, -0.3, 0.1, -0.2], label: '16维' },
        pos_emb: { dim: 8, values: [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1], label: '16维' },
        combined: { dim: 8, values: [0.2, -0.1, 0.4, 0.0, 0.3, -0.2, 0.2, -0.1], label: '16维' },
        normalized: { dim: 8, values: [0.15, -0.08, 0.31, 0.0, 0.23, -0.15, 0.15, -0.08], label: '16维' },
        attention: { dim: 8, values: [0.18, -0.05, 0.35, 0.02, 0.28, -0.12, 0.18, -0.05], label: '16维' },
        residual1: { dim: 8, values: [0.38, -0.13, 0.75, 0.02, 0.58, -0.27, 0.38, -0.13], label: '16维' },
        mlp_hidden: { dim: 8, values: [0.45, 0.0, 0.82, 0.12, 0.65, 0.0, 0.45, 0.0], label: '64维（显示8维）' },
        relu: { dim: 8, values: [0.45, 0.0, 0.82, 0.12, 0.65, 0.0, 0.45, 0.0], label: '64维' },
        mlp_out: { dim: 8, values: [0.22, -0.08, 0.41, 0.05, 0.32, -0.15, 0.22, -0.08], label: '16维' },
        logits: { dim: 8, values: [1.2, -0.5, 2.8, 0.3, 1.5, -0.8, 2.1, 0.1], label: '27维（显示8维）' }
    },
    
    init: function() {
        this.setupEventListeners();
        this.displayPipeline();
        this.updateStep();
    },
    
    setupEventListeners: function() {
        document.getElementById('gpt-prev')?.addEventListener('click', () => this.prevStep());
        document.getElementById('gpt-next')?.addEventListener('click', () => this.nextStep());
    },
    
    prevStep: function() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.updateStep();
        }
    },
    
    nextStep: function() {
        if (this.currentStep < this.totalSteps - 1) {
            this.currentStep++;
            this.updateStep();
        }
    },
    
    displayPipeline: function() {
        const container = document.getElementById('pipeline-steps');
        if (!container) return;
        
        let html = '';
        this.steps.forEach((step, index) => {
            const activeClass = index === this.currentStep ? 'active' : '';
            const completedClass = index < this.currentStep ? 'completed' : '';
            html += `
                <div class="pipeline-step ${activeClass} ${completedClass}" data-step="${index}">
                    <div class="step-number">${index + 1}</div>
                    <div class="step-name">${step.name}</div>
                </div>
            `;
        });
        container.innerHTML = html;
    },
    
    updateStep: function() {
        // 更新步骤显示
        document.getElementById('gpt-step').textContent = `步骤 ${this.currentStep + 1} / ${this.totalSteps}`;
        
        // 更新管道可视化
        this.displayPipeline();
        
        // 更新步骤描述
        const step = this.steps[this.currentStep];
        document.getElementById('step-description').innerHTML = `
            <p><strong>${step.name}</strong></p>
            <p>${step.desc}</p>
        `;
        
        // 更新向量可视化
        this.displayVector(step.vector);
    },
    
    displayVector: function(vectorKey) {
        const container = document.getElementById('vector-display');
        if (!container) return;
        
        const vector = this.vectors[vectorKey];
        if (!vector) {
            container.innerHTML = '<p>无向量数据</p>';
            return;
        }
        
        let html = `
            <div class="vector-info">
                <span class="vector-label">${vector.label}</span>
                <span class="vector-dim">维度：${vector.dim}</span>
            </div>
            <div class="vector-values">
        `;
        
        vector.values.forEach((val, i) => {
            const color = val > 0 ? 'positive' : (val < 0 ? 'negative' : 'zero');
            html += `<div class="vector-cell ${color}" title="维度${i}: ${val.toFixed(3)}">${val.toFixed(2)}</div>`;
        });
        
        html += '</div>';
        container.innerHTML = html;
    }
};
