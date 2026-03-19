// js/attention.js
const Attention = {
    tokens: ['BOS', '张', '伟', '芳', '娜'],
    currentHead: 0,
    currentQuery: 2,  // 当前查询位置
    
    // 预定义的注意力权重（模拟4个头）
    attentionWeights: [
        // 头1：关注最近的标记
        [
            [1.0, 0, 0, 0, 0],
            [0.3, 0.7, 0, 0, 0],
            [0.1, 0.2, 0.7, 0, 0],
            [0.1, 0.1, 0.3, 0.5, 0],
            [0.1, 0.1, 0.1, 0.2, 0.5]
        ],
        // 头2：关注BOS
        [
            [1.0, 0, 0, 0, 0],
            [0.8, 0.2, 0, 0, 0],
            [0.6, 0.1, 0.3, 0, 0],
            [0.5, 0.1, 0.1, 0.3, 0],
            [0.4, 0.1, 0.1, 0.1, 0.3]
        ],
        // 头3：均匀分布
        [
            [1.0, 0, 0, 0, 0],
            [0.5, 0.5, 0, 0, 0],
            [0.33, 0.33, 0.34, 0, 0],
            [0.25, 0.25, 0.25, 0.25, 0],
            [0.2, 0.2, 0.2, 0.2, 0.2]
        ],
        // 头4：关注元音（模拟）
        [
            [1.0, 0, 0, 0, 0],
            [0.2, 0.8, 0, 0, 0],
            [0.1, 0.6, 0.3, 0, 0],
            [0.1, 0.4, 0.2, 0.3, 0],
            [0.1, 0.3, 0.2, 0.2, 0.2]
        ]
    ],
    
    init: function() {
        this.setupEventListeners();
        this.displayAttentionMatrix();
    },
    
    setupEventListeners: function() {
        // 注意力头选择
        document.getElementById('head-buttons')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('head-btn')) {
                this.currentHead = parseInt(e.target.dataset.head);
                this.updateHeadButtons();
                this.displayAttentionMatrix();
            }
        });
    },
    
    updateHeadButtons: function() {
        const buttons = document.querySelectorAll('.head-btn');
        buttons.forEach((btn, index) => {
            btn.classList.toggle('active', index === this.currentHead);
        });
    },
    
    displayAttentionMatrix: function() {
        const container = document.getElementById('attention-heatmap');
        if (!container) return;
        
        const weights = this.attentionWeights[this.currentHead];
        
        let html = '<div class="matrix-container">';
        
        // 列标题
        html += '<div class="matrix-row header">';
        html += '<div class="matrix-cell corner"></div>';
        this.tokens.forEach(token => {
            html += `<div class="matrix-cell col-header">${token}</div>`;
        });
        html += '</div>';
        
        // 数据行
        weights.forEach((row, i) => {
            html += '<div class="matrix-row">';
            html += `<div class="matrix-cell row-header">${this.tokens[i]}</div>`;
            row.forEach((weight, j) => {
                const intensity = Math.round(weight * 255);
                const bgColor = `rgba(26, 115, 232, ${weight})`;
                const textColor = weight > 0.5 ? 'white' : '#202124';
                html += `<div class="matrix-cell data" 
                            style="background: ${bgColor}; color: ${textColor}"
                            data-query="${i}" data-key="${j}" data-weight="${weight.toFixed(3)}"
                            title="查询: ${this.tokens[i]}, 键: ${this.tokens[j]}, 权重: ${weight.toFixed(3)}">
                            ${weight.toFixed(2)}
                        </div>`;
            });
            html += '</div>';
        });
        
        html += '</div>';
        
        // 添加因果掩码说明
        html += '<div class="mask-info">灰色区域是因果掩码：位置2不能看到位置4，因为位置4还没有发生。</div>';
        
        container.innerHTML = html;
        
        // 添加点击事件
        container.querySelectorAll('.matrix-cell.data').forEach(cell => {
            cell.addEventListener('click', (e) => {
                const query = parseInt(e.target.dataset.query);
                const key = parseInt(e.target.dataset.key);
                const weight = parseFloat(e.target.dataset.weight);
                this.showAttentionExplanation(query, key, weight);
            });
        });
        
        // 更新统计信息
        this.updateStats();
    },
    
    showAttentionExplanation: function(query, key, weight) {
        const container = document.getElementById('attention-explain');
        if (!container) return;
        
        const queryToken = this.tokens[query];
        const keyToken = this.tokens[key];
        
        let explanation = '';
        if (key > query) {
            explanation = `<strong>因果掩码：</strong>位置${query}（${queryToken}）不能看到位置${key}（${keyToken}），因为位置${key}还没有发生。`;
        } else if (weight > 0.5) {
            explanation = `<strong>高注意力：</strong>位置${query}（${queryToken}）强烈关注位置${key}（${keyToken}），权重为${weight.toFixed(3)}。这表示${queryToken}从${keyToken}获取了大量信息。`;
        } else if (weight > 0.2) {
            explanation = `<strong>中等注意力：</strong>位置${query}（${queryToken}）适度关注位置${key}（${keyToken}），权重为${weight.toFixed(3)}。`;
        } else {
            explanation = `<strong>低注意力：</strong>位置${query}（${queryToken}）很少关注位置${key}（${keyToken}），权重仅为${weight.toFixed(3)}。`;
        }
        
        container.innerHTML = `<p>${explanation}</p>`;
        
        // 更新查询位置显示
        document.getElementById('query-pos').textContent = `${query} (${queryToken})`;
    },
    
    updateStats: function() {
        const weights = this.attentionWeights[this.currentHead];
        const currentRow = weights[this.currentQuery];
        
        // 找到最高注意力
        let maxWeight = 0;
        let maxIndex = 0;
        currentRow.forEach((w, i) => {
            if (w > maxWeight && i <= this.currentQuery) {
                maxWeight = w;
                maxIndex = i;
            }
        });
        
        document.getElementById('max-attention').textContent = 
            `${this.tokens[maxIndex]} (${maxWeight.toFixed(3)})`;
        
        // 注意力分布
        const validWeights = currentRow.slice(0, this.currentQuery + 1);
        document.getElementById('attention-dist').textContent = 
            validWeights.map((w, i) => `${this.tokens[i]}:${w.toFixed(2)}`).join(', ');
    }
};