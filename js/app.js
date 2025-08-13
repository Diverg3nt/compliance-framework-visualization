// Main application logic for the compliance framework visualization

// View management
function showView(view) {
    // Update active tab
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Hide all views
    document.getElementById('overviewView').style.display = 'none';
    document.getElementById('matrixView').classList.remove('active');
    document.getElementById('processView').classList.remove('active');
    document.querySelector('.compliance-grid').style.display = 'none';
    document.getElementById('infoPanel').classList.remove('active');
    
    // Show selected view
    switch(view) {
        case 'overview':
            document.getElementById('overviewView').style.display = 'flex';
            document.querySelector('.compliance-grid').style.display = 'grid';
            drawConnections();
            break;
        case 'matrix':
            document.getElementById('matrixView').classList.add('active');
            break;
        case 'process':
            document.getElementById('processView').classList.add('active');
            break;
        case 'standards':
            document.querySelector('.compliance-grid').style.display = 'grid';
            showAllStandardsInfo();
            break;
    }
}

function showExecInfo(exec) {
    const data = executiveData[exec];
    const panel = document.getElementById('infoPanel');
    const title = document.getElementById('infoPanelTitle');
    const content = document.getElementById('infoPanelContent');
    
    // Clear previous selections
    document.querySelectorAll('.exec-node').forEach(node => node.classList.remove('active'));
    document.querySelector(`[data-exec="${exec}"]`).classList.add('active');
    
    title.textContent = data.title;
    
    content.innerHTML = `
        <div class="info-grid">
            <div class="info-card">
                <h4>Core Responsibilities</h4>
                <ul>
                    ${data.responsibilities.map(r => `<li>${r}</li>`).join('')}
                </ul>
            </div>
            <div class="info-card">
                <h4>Compliance Impact</h4>
                ${Object.entries(data.complianceImpact).map(([std, impact]) => 
                    `<p><strong>${std}:</strong> ${impact}</p>`
                ).join('')}
            </div>
            <div class="info-card">
                <h4>Key Questions to Address</h4>
                <ul>
                    ${data.keyQuestions.map(q => `<li>${q}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    
    panel.classList.add('active');
    highlightExecConnections(exec);
}

function showComplianceInfo(standard) {
    const data = complianceData[standard];
    if (!data) return;
    
    const panel = document.getElementById('infoPanel');
    const title = document.getElementById('infoPanelTitle');
    const content = document.getElementById('infoPanelContent');
    
    // Clear previous selections
    document.querySelectorAll('.compliance-card').forEach(card => card.classList.remove('active'));
    document.querySelector(`.compliance-card.${standard.replace('_', '-')}`).classList.add('active');
    
    title.textContent = data.title;
    
    content.innerHTML = `
        <p style="font-size: 18px; margin-bottom: 20px;">${data.description}</p>
        <div class="info-grid">
            <div class="info-card">
                <h4>Key Requirements</h4>
                <ul>
                    ${data.keyRequirements.map(r => `<li>${r}</li>`).join('')}
                </ul>
            </div>
            <div class="info-card">
                <h4>Executive Impact</h4>
                ${Object.entries(data.executiveImpact).map(([exec, impact]) => 
                    `<p><strong>${exec}:</strong> ${impact}</p>`
                ).join('')}
            </div>
            <div class="info-card">
                <h4>Integration Points</h4>
                <ul>
                    ${data.integrationPoints.map(point => `<li>${point}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    
    panel.classList.add('active');
}

function showIntegratedView() {
    const panel = document.getElementById('infoPanel');
    const title = document.getElementById('infoPanelTitle');
    const content = document.getElementById('infoPanelContent');
    
    // Clear all selections
    document.querySelectorAll('.exec-node').forEach(node => node.classList.remove('active'));
    document.querySelectorAll('.compliance-card').forEach(card => card.classList.remove('active'));
    
    title.textContent = "Integrated Quality Assurance Program";
    
    content.innerHTML = `
        <div class="info-grid">
            <div class="info-card">
                <h4>Integration Benefits</h4>
                <ul>
                    <li>Unified risk management across all standards</li>
                    <li>Reduced audit burden through combined assessments</li>
                    <li>Consistent processes and documentation</li>
                    <li>Holistic view of organizational maturity</li>
                    <li>Cost optimization through shared controls</li>
                </ul>
            </div>
            <div class="info-card">
                <h4>Common Themes Across Standards</h4>
                <ul>
                    <li><strong>Leadership:</strong> Top management commitment</li>
                    <li><strong>Risk:</strong> Risk-based thinking and management</li>
                    <li><strong>Process:</strong> Process approach and improvement</li>
                    <li><strong>Performance:</strong> Measurement and monitoring</li>
                    <li><strong>Improvement:</strong> Continuous improvement culture</li>
                </ul>
            </div>
            <div class="info-card">
                <h4>Implementation Strategy</h4>
                <ul>
                    <li>Map overlapping requirements</li>
                    <li>Create unified documentation structure</li>
                    <li>Develop integrated training programs</li>
                    <li>Implement common tools and systems</li>
                    <li>Establish cross-functional governance</li>
                </ul>
            </div>
        </div>
    `;
    
    panel.classList.add('active');
    drawAllConnections();
}

function showAllStandardsInfo() {
    const panel = document.getElementById('infoPanel');
    panel.classList.add('active');
    document.getElementById('infoPanelTitle').textContent = "All Compliance Standards Overview";
    document.getElementById('infoPanelContent').innerHTML = `
        <p style="text-align: center; font-size: 18px;">Click on any standard card above to explore detailed requirements and executive impacts.</p>
    `;
}

function drawConnections() {
    const svg = document.getElementById('connectionsSvg');
    svg.innerHTML = '';
    
    // Get positions
    const hub = document.querySelector('.core-hub');
    const hubRect = hub.getBoundingClientRect();
    const containerRect = svg.getBoundingClientRect();
    
    const hubX = hubRect.left - containerRect.left + hubRect.width / 2;
    const hubY = hubRect.top - containerRect.top + hubRect.height / 2;
    
    // Draw connections from hub to each executive
    document.querySelectorAll('.exec-node').forEach(node => {
        const nodeRect = node.getBoundingClientRect();
        const nodeX = nodeRect.left - containerRect.left + nodeRect.width / 2;
        const nodeY = nodeRect.top - containerRect.top + nodeRect.height / 2;
        
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', hubX);
        line.setAttribute('y1', hubY);
        line.setAttribute('x2', nodeX);
        line.setAttribute('y2', nodeY);
        line.setAttribute('class', 'connection-line');
        svg.appendChild(line);
    });
}

function highlightExecConnections(exec) {
    // This would highlight specific connections based on the executive selected
    drawConnections();
}

function drawAllConnections() {
    drawConnections();
}

// Initialize
window.onload = function() {
    showIntegratedView();
    drawConnections();
};

// Redraw connections on window resize
window.addEventListener('resize', drawConnections);