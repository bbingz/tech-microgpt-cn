// js/tokenizer.js
const Tokenizer = {
    BOS: 0,  // 序列开始标记，初始值，将在加载后更新
    uchars: [],
    charToId: {},
    idToChar: {},
    
    init: async function() {
        try {
            // 从数据集加载所有名字
            const response = await fetch('data/names.txt');
            const text = await response.text();
            const names = text.split('\n').filter(name => name.trim() !== '');
            
            // 提取所有唯一字符
            const charSet = new Set();
            names.forEach(name => {
                for (let char of name) {
                    if (char.trim() !== '') {
                        charSet.add(char);
                    }
                }
            });
            
            // 转换为数组并排序
            this.uchars = Array.from(charSet).sort();
            
            // 创建映射
            this.uchars.forEach((char, index) => {
                this.charToId[char] = index;
                this.idToChar[index] = char;
            });
            
            // 设置BOS标记为词汇表大小
            this.BOS = this.uchars.length;
            this.charToId['BOS'] = this.BOS;
            this.idToChar[this.BOS] = 'BOS';
            
        } catch (error) {
            console.error('加载数据集失败:', error);
            // 回退到默认字符集
            const chineseChars = '的一是不了人我在有他这为之大来以个中上们到说国和地也子时道出会三要于下得可你年生';
            this.uchars = chineseChars.split('');
            
            this.uchars.forEach((char, index) => {
                this.charToId[char] = index;
                this.idToChar[index] = char;
            });
            
            this.BOS = this.uchars.length;
            this.charToId['BOS'] = this.BOS;
            this.idToChar[this.BOS] = 'BOS';
        }
        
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
        
        // 更新示例代码
        const exampleCode = document.querySelector('#tokenizer pre code');
        if (exampleCode) {
            // 生成动态示例
            const exampleTokens = this.tokenize("张伟");
            const exampleCodeText = `def tokenize(text):
    # 为每个字符分配ID
    BOS = ${this.BOS}  # 序列开始标记
    tokens = [BOS]
    for char in text:
        if char in uchars:
            tokens.append(uchars.index(char))
    tokens.append(BOS)
    return tokens

# 示例
tokenize("张伟")  # 返回 [${exampleTokens.join(', ')}]`;
            
            exampleCode.textContent = exampleCodeText;
            hljs.highlightElement(exampleCode);
        }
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
