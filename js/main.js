// js/main.js
document.addEventListener('DOMContentLoaded', () => {
    // 初始化代码高亮
    hljs.highlightAll();

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 导航栏高亮
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('#navbar a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 初始化数据集
    Dataset.init();

    // 初始化分词器
    Tokenizer.init();

    // 初始化预测游戏
    Prediction.init();

    // 初始化Softmax
    Softmax.init();

    // 初始化交叉熵损失
    Loss.init();

    // 初始化反向传播
    Backprop.init();

    // 初始化嵌入向量
    Embedding.init();

    // 初始化注意力机制
    Attention.init();

    // 初始化GPT前向传播
    GPT.init();

    // 初始化训练过程
    Training.init();

    // 初始化推理过程
    Inference.init();

    console.log('中文微型GPT交互式解释已加载');
});
