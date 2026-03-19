// js/utils.js
const Utils = {
    // 生成指定范围内的随机数
    random: (min, max) => Math.random() * (max - min) + min,
    
    // 生成指定范围内的随机整数
    randomInt: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    
    // 数组求和
    sum: (arr) => arr.reduce((a, b) => a + b, 0),
    
    // 数组平均值
    mean: (arr) => Utils.sum(arr) / arr.length,
    
    // Softmax函数
    softmax: (logits) => {
        const maxLogit = Math.max(...logits);
        const exps = logits.map(x => Math.exp(x - maxLogit));
        const sumExps = Utils.sum(exps);
        return exps.map(x => x / sumExps);
    },
    
    // 交叉熵损失
    crossEntropyLoss: (probs, targetIndex) => {
        return -Math.log(probs[targetIndex] + 1e-10);
    },
    
    // 创建DOM元素
    createElement: (tag, className, innerHTML) => {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (innerHTML) el.innerHTML = innerHTML;
        return el;
    },
    
    // 显示代码高亮
    highlightCode: (code, language = 'python') => {
        return hljs.highlight(code, { language }).value;
    }
};
