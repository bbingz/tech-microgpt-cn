// js/backprop.js
const Backprop = {
    step: 0,
    values: {
        a: { data: 2.0, grad: 0 },
        b: { data: 3.0, grad: 0 },
        c: { data: 0, grad: 0 },
        L: { data: 0, grad: 0 }
    },
    
    init: function() {
        this.setupEventListeners();
        this.displayGraph();
        this.displayValues();
        this.updateExplanation('点击"前向传播"开始计算');
    },
    
    setupEventListeners: function() {
        document.getElementById('bp-forward')?.addEventListener('click', () => this.forward());
        document.getElementById('bp-backward')?.addEventListener('click', () => this.backward());
        document.getElementById('bp-reset')?.addEventListener('click', () => this.reset());
    },
    
    forward: function() {
        if (this.step === 0) {
            this.values.c.data = this.values.a.data * this.values.b.data;
            this.step = 1;
            this.updateExplanation('计算 c = a * b = ' + this.values.c.data);
        } else if (this.step === 1) {
            this.values.L.data = this.values.c.data + this.values.a.data;
            this.step = 2;
            this.updateExplanation('计算 L = c + a = ' + this.values.L.data);
        }
        this.displayGraph();
        this.displayValues();
    },
    
    backward: function() {
        if (this.step === 2) {
            this.values.L.grad = 1.0;
            this.step = 3;
            this.updateExplanation('起始：dL/dL = 1.0');
        } else if (this.step === 3) {
            this.values.c.grad = 1.0 * this.values.L.grad;
            this.values.a.grad += 1.0 * this.values.L.grad;
            this.step = 4;
            this.updateExplanation('L的梯度传递：dL/dc = 1.0, dL/da += 1.0');
        } else if (this.step === 4) {
            this.values.a.grad += this.values.b.data * this.values.c.grad;
            this.values.b.grad = this.values.a.data * this.values.c.grad;
            this.step = 5;
            this.updateExplanation('c的梯度传递：dL/da += b*dL/dc = 3.0, dL/db = a*dL/dc = 2.0');
        }
        this.displayGraph();
        this.displayValues();
    },
    
    reset: function() {
        this.step = 0;
        this.values = {
            a: { data: 2.0, grad: 0 },
            b: { data: 3.0, grad: 0 },
            c: { data: 0, grad: 0 },
            L: { data: 0, grad: 0 }
        };
        this.updateExplanation('点击"前向传播"开始计算');
        this.displayGraph();
        this.displayValues();
    },
    
    displayGraph: function() {
        const container = document.getElementById('computation-graph');
        if (!container) return;
        
        const nodes = [
            { id: 'a', x: 100, y: 100, label: `a = ${this.values.a.data}` },
            { id: 'b', x: 300, y: 100, label: `b = ${this.values.b.data}` },
            { id: 'mul', x: 200, y: 200, label: '\u00d7', isOp: true },
            { id: 'c', x: 200, y: 300, label: `c = ${this.values.c.data || '?'}` },
            { id: 'add', x: 300, y: 400, label: '+', isOp: true },
            { id: 'L', x: 300, y: 500, label: `L = ${this.values.L.data || '?'}` }
        ];
        
        const edges = [
            { from: 'a', to: 'mul' },
            { from: 'b', to: 'mul' },
            { from: 'mul', to: 'c' },
            { from: 'c', to: 'add' },
            { from: 'a', to: 'add' },
            { from: 'add', to: 'L' }
        ];
        
        let svg = '<svg width="400" height="600" viewBox="0 0 400 600">';
        
        // 绘制边
        edges.forEach(edge => {
            const from = nodes.find(n => n.id === edge.from);
            const to = nodes.find(n => n.id === edge.to);
            svg += `<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" stroke="#ccc" stroke-width="2"/>`;
        });
        
        // 绘制节点
        nodes.forEach(node => {
            const color = node.isOp ? '#e8f0fe' : '#1a73e8';
            const textColor = node.isOp ? '#1a73e8' : 'white';
            svg += `
                <circle cx="${node.x}" cy="${node.y}" r="30" fill="${color}" stroke="#1a73e8" stroke-width="2"/>
                <text x="${node.x}" y="${node.y + 5}" text-anchor="middle" fill="${textColor}" font-size="12" font-weight="bold">${node.label}</text>
            `;
        });
        
        svg += '</svg>';
        container.innerHTML = svg;
    },
    
    displayValues: function() {
        const tbody = document.querySelector('#value-table tbody');
        if (!tbody) return;
        
        let html = '';
        ['a', 'b', 'c', 'L'].forEach(name => {
            const val = this.values[name];
            html += `
                <tr>
                    <td>${name}</td>
                    <td>${val.data || '-'}</td>
                    <td>${val.grad}</td>
                </tr>
            `;
        });
        tbody.innerHTML = html;
    },
    
    updateExplanation: function(text) {
        const container = document.getElementById('backprop-explanation');
        if (container) {
            container.innerHTML = `<p><strong>${text}</strong></p>`;
        }
    }
};