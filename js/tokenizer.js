// js/tokenizer.js
const Tokenizer = {
    BOS: 26,  // 序列开始标记
    uchars: [],
    charToId: {},
    idToChar: {},
    
    init: function() {
        // 初始化中文字符集
        const chineseChars = '的一是不了人我在有他这为之大来以个中上们到说国和地也子时道出会三要于下得可你年生';
        this.uchars = chineseChars.split('');
        
        // 创建映射
        this.uchars.forEach((char, index) => {
            this.charToId[char] = index;
            this.idToChar[index] = char;
        });
        
        // 添加BOS标记
        this.charToId['BOS'] = this.BOS;
        this.idToChar[this.BOS] = 'BOS';
        
        this.setupEventListeners();
        this.updateVocabInfo();
    },
    
    tokenize: function(text) {
        const tokens = [this.BOS];
        for (let char of text) {
            if (this.charToId[char] !== undefined) {
                tokens.push(this.charToId[char]);
            }
        }
        tokens.push(this.BOS);
        return tokens;
    },
    
    detokenize: function(tokens) {
        return tokens
            .filter(id => id !== this.BOS)
            .map(id => this.idToChar[id] || '?')
            .join('');
    },
    
    displayResult: function(text) {
        const tokens = this.tokenize(text);
        const resultContainer = document.getElementById('tokenize-result');
        
        let html = '<div class="token-sequence">';
        tokens.forEach((token, index) => {
            const char = this.idToChar[token] || '?';
            html += `
                <div class="token-item">
                    <div class="token-char">${char}</div>
                    <div class="token-id">${token}</div>
                </div>
                ${index < tokens.length - 1 ? '<div class="token-arrow">→</div>' : ''}
            `;
        });
        html += '</div>';
        
        resultContainer.innerHTML = html;
        
        // 更新信息
        document.getElementById('seq-length').textContent = tokens.length;
    },
    
    updateVocabInfo: function() {
        document.getElementById('vocab-size').textContent = this.uchars.length + 1; // +1 for BOS
        document.getElementById('unique-chars').textContent = this.uchars.slice(0, 20).join(', ') + '...';
    },
    
    setupEventListeners: function() {
        const input = document.getElementById('tokenize-input');
        const btn = document.getElementById('tokenize-btn');
        
        if (btn) {
            btn.addEventListener('click', () => {
                const text = input.value.trim();
                if (text) {
                    this.displayResult(text);
                }
            });
        }
        
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const text = input.value.trim();
                    if (text) {
                        this.displayResult(text);
                    }
                }
            });
        }
    }
};
