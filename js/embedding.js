// js/embedding.js
const Embedding = {
    tokens: ['BOS', '张', '伟', '芳', '娜'],
    tokenIds: [0, 1, 2, 3, 4],
    currentToken: 1,
    currentPosition: 0,
    embeddingDim: 8,

    tokenEmbeddings: [
        [0.1, -0.2, 0.3, -0.1, 0.2, -0.3, 0.1, -0.2],
        [-0.1, 0.2, -0.3, 0.1, -0.2, 0.3, -0.1, 0.2],
        [0.2, -0.1, 0.4, -0.2, 0.3, -0.1, 0.2, -0.3],
        [-0.2, 0.3, -0.1, 0.2, -0.3, 0.1, -0.2, 0.3],
        [0.3, -0.2, 0.1, -0.3, 0.2, -0.2, 0.3, -0.1],
    ],

    positionEmbeddings: [
        [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1],
        [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2],
        [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
        [0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4],
        [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
    ],

    init: function() {
        this.createTokenButtons();
        this.setupEventListeners();
        this.updateDisplay();
    },

    createTokenButtons: function() {
        const container = document.getElementById('token-buttons');
        if (!container) return;

        let html = '';
        this.tokens.forEach((token, index) => {
            const activeClass = index === this.currentToken ? 'active' : '';
            html += `<button class="token-btn ${activeClass}" data-index="${index}">${token}</button>`;
        });
        container.innerHTML = html;
    },

    setupEventListeners: function() {
        document.getElementById('token-buttons')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('token-btn')) {
                this.currentToken = parseInt(e.target.dataset.index);
                this.updateDisplay();
                this.updateTokenButtons();
            }
        });

        document.getElementById('pos-select')?.addEventListener('change', (e) => {
            this.currentPosition = parseInt(e.target.value);
            this.updateDisplay();
        });
    },

    updateTokenButtons: function() {
        const buttons = document.querySelectorAll('.token-btn');
        buttons.forEach((btn, index) => {
            btn.classList.toggle('active', index === this.currentToken);
        });
    },

    updateDisplay: function() {
        const tokenEmb = this.tokenEmbeddings[this.currentToken];
        const posEmb = this.positionEmbeddings[this.currentPosition];
        const combined = tokenEmb.map((t, i) => t + posEmb[i]);

        this.displayVector('token-embedding', tokenEmb, this.tokens[this.currentToken]);
        this.displayVector('pos-embedding', posEmb, `位置${this.currentPosition}`);
        this.displayVector('combined-embedding', combined, '组合');
    },

    displayVector: function(containerId, vector, label) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = '<div class="vector-values">';
        vector.forEach((val, i) => {
            html += `<div class="vector-cell" title="维度${i}: ${val.toFixed(3)}">${val.toFixed(2)}</div>`;
        });
        html += '</div>';
        html += `<div class="vector-label">显示 ${this.embeddingDim} 维中的 ${vector.length} 维</div>`;

        container.innerHTML = html;
    }
};
