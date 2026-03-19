// js/dataset.js
const Dataset = {
    names: [],
    currentIndex: 0,
    batchSize: 20,

    init: async function() {
        try {
            const response = await fetch('data/names.txt');
            const text = await response.text();
            this.names = text.split('\n').filter(name => name.trim() !== '');
            this.displayNames();
            this.setupEventListeners();
        } catch (error) {
            console.error('加载数据集失败:', error);
            this.names = ['张伟', '王芳', '李娜', '刘洋', '陈静'];
            this.displayNames();
        }
    },

    displayNames: function() {
        const container = document.getElementById('name-list');
        if (!container) return;

        const namesToShow = this.names.slice(0, this.currentIndex + this.batchSize);
        container.innerHTML = namesToShow.map(name =>
            `<div class="name-item">${name}</div>`
        ).join('');

        this.currentIndex = namesToShow.length;
    },

    loadMore: function() {
        this.displayNames();
    },

    setupEventListeners: function() {
        const loadMoreBtn = document.getElementById('load-more-names');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => this.loadMore());
        }
    }
};
