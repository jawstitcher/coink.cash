// Subscription database with alternatives
const subscriptions = [
    {
        name: 'Netflix',
        price: 15.49,
        alternatives: [
            { name: 'Tubi', savings: 15.49, description: '100% free with ads - thousands of movies & TV shows' },
            { name: 'Pluto TV', savings: 15.49, description: 'Free live TV and on-demand content' },
            { name: 'Library streaming', savings: 15.49, description: 'Free with library card - Hoopla, Kanopy' }
        ]
    },
    {
        name: 'Spotify Premium',
        price: 10.99,
        alternatives: [
            { name: 'Spotify Free', savings: 10.99, description: 'Use free tier with ads' },
            { name: 'YouTube Music Free', savings: 10.99, description: 'Free music with ads' },
            { name: 'Pandora Free', savings: 10.99, description: 'Free radio stations' }
        ]
    },
    {
        name: 'Disney+',
        price: 13.99,
        alternatives: [
            { name: 'ABC.com', savings: 13.99, description: 'Watch ABC shows free next day' },
            { name: 'Rotate subscriptions', savings: 10.00, description: 'Only subscribe when new shows drop' }
        ]
    },
    {
        name: 'Hulu',
        price: 17.99,
        alternatives: [
            { name: 'Network apps', savings: 17.99, description: 'NBC, ABC, Fox apps are free' },
            { name: 'Tubi', savings: 17.99, description: 'Free streaming alternative' }
        ]
    },
    {
        name: 'HBO Max',
        price: 15.99,
        alternatives: [
            { name: 'Subscribe seasonally', savings: 12.00, description: 'Only pay when shows you want air' },
            { name: 'Library', savings: 15.99, description: 'Many HBO shows available free at library' }
        ]
    },
    {
        name: 'Apple Music',
        price: 10.99,
        alternatives: [
            { name: 'YouTube Music Free', savings: 10.99, description: 'Free tier with ads' },
            { name: 'Spotify Free', savings: 10.99, description: 'Free music streaming' }
        ]
    },
    {
        name: 'YouTube Premium',
        price: 13.99,
        alternatives: [
            { name: 'YouTube Free', savings: 13.99, description: 'Use free version with adblocker' },
            { name: 'Brave Browser', savings: 13.99, description: 'Built-in ad blocking for YouTube' }
        ]
    },
    {
        name: 'Amazon Prime',
        price: 14.99,
        alternatives: [
            { name: 'Free shipping threshold', savings: 14.99, description: 'Get free shipping on $35+ orders without Prime' },
            { name: 'Tubi + Library', savings: 14.99, description: 'Free streaming alternatives' }
        ]
    },
    {
        name: 'Gym Membership',
        price: 50.00,
        alternatives: [
            { name: 'YouTube Fitness', savings: 50.00, description: 'Free workouts - Fitness Blender, Yoga with Adriene' },
            { name: 'Planet Fitness', savings: 40.00, description: 'Just $10/month basic membership' },
            { name: 'Outdoor exercise', savings: 50.00, description: 'Running, parks, calisthenics - totally free' }
        ]
    },
    {
        name: 'Adobe Creative Cloud',
        price: 54.99,
        alternatives: [
            { name: 'Canva Free', savings: 54.99, description: 'Free design tool for most needs' },
            { name: 'GIMP', savings: 54.99, description: 'Free Photoshop alternative' },
            { name: 'DaVinci Resolve', savings: 54.99, description: 'Free professional video editing' }
        ]
    },
    {
        name: 'Canva Pro',
        price: 12.99,
        alternatives: [
            { name: 'Canva Free', savings: 12.99, description: 'Free tier has most features' },
            { name: 'Figma Free', savings: 12.99, description: 'Free design tool' }
        ]
    },
    {
        name: 'ChatGPT Plus',
        price: 20.00,
        alternatives: [
            { name: 'ChatGPT Free', savings: 20.00, description: 'Free tier still very capable' },
            { name: 'Claude Free', savings: 20.00, description: 'Free AI assistant' },
            { name: 'Perplexity Free', savings: 20.00, description: 'Free AI search' }
        ]
    },
    {
        name: 'Audible',
        price: 14.95,
        alternatives: [
            { name: 'Libby', savings: 14.95, description: 'Free audiobooks with library card' },
            { name: 'YouTube', savings: 14.95, description: 'Many audiobooks free on YouTube' }
        ]
    },
    {
        name: 'Paramount+',
        price: 11.99,
        alternatives: [
            { name: 'Pluto TV', savings: 11.99, description: 'Free Paramount content' },
            { name: 'CBS.com', savings: 11.99, description: 'Free CBS shows' }
        ]
    },
    {
        name: 'Peacock',
        price: 7.99,
        alternatives: [
            { name: 'NBC.com', savings: 7.99, description: 'Free NBC shows next day' },
            { name: 'Peacock Free', savings: 7.99, description: 'Limited free tier available' }
        ]
    },
    {
        name: 'LinkedIn Premium',
        price: 29.99,
        alternatives: [
            { name: 'LinkedIn Free', savings: 29.99, description: 'Most features free for networking' },
            { name: 'Free trials', savings: 25.00, description: 'Use 1-month trial when job searching' }
        ]
    }
];

let selectedSubs = [];
let customSubs = [];

// Initialize subscription grid
function initSubscriptions() {
    const grid = document.getElementById('subscription-grid');
    
    subscriptions.forEach((sub, index) => {
        const div = document.createElement('div');
        div.className = 'sub-option';
        div.innerHTML = `
            <input type="checkbox" id="sub-${index}" value="${index}">
            <label for="sub-${index}">${sub.name} ($${sub.price})</label>
        `;
        
        div.onclick = function(e) {
            if (e.target.tagName !== 'INPUT') {
                const checkbox = this.querySelector('input');
                checkbox.checked = !checkbox.checked;
            }
            this.classList.toggle('selected');
        };
        
        grid.appendChild(div);
    });
}

// Calculate savings
function calculateSavings() {
    selectedSubs = [];
    customSubs = [];
    
    // Get selected subscriptions
    const checkboxes = document.querySelectorAll('#subscription-grid input[type="checkbox"]:checked');
    checkboxes.forEach(cb => {
        selectedSubs.push(subscriptions[parseInt(cb.value)]);
    });
    
    // Get custom subscription if added
    const customName = document.getElementById('custom-sub').value.trim();
    const customPrice = parseFloat(document.getElementById('custom-price').value);
    
    if (customName && customPrice > 0) {
        customSubs.push({
            name: customName,
            price: customPrice,
            alternatives: [
                { name: 'Free alternative', savings: customPrice, description: 'Search for free alternatives online' }
            ]
        });
    }
    
    if (selectedSubs.length === 0 && customSubs.length === 0) {
        alert('Please select at least one subscription!');
        return;
    }
    
    // Calculate totals
    let totalSpending = selectedSubs.reduce((sum, sub) => sum + sub.price, 0);
    totalSpending += customSubs.reduce((sum, sub) => sum + sub.price, 0);
    
    let totalSavings = 0;
    const allSubs = [...selectedSubs, ...customSubs];
    
    // Display results
    document.getElementById('total-spending').textContent = `$${totalSpending.toFixed(2)}`;
    
    // Show alternatives
    const alternativesList = document.getElementById('alternatives-list');
    alternativesList.innerHTML = '<h2>Free alternatives you can use instead:</h2>';
    
    allSubs.forEach(sub => {
        if (sub.alternatives && sub.alternatives.length > 0) {
            const alt = sub.alternatives[0]; // Show first alternative
            totalSavings += alt.savings;
            
            const altDiv = document.createElement('div');
            altDiv.className = 'alternative';
            altDiv.innerHTML = `
                <h3>Instead of ${sub.name} → Try ${alt.name}</h3>
                <p>${alt.description}</p>
                <p style="margin-top: 8px; font-weight: 600;">💰 Save $${alt.savings.toFixed(2)}/month</p>
            `;
            alternativesList.appendChild(altDiv);
        }
    });
    
    document.getElementById('savings-amount').textContent = `You could save $${totalSavings.toFixed(2)}/month = $${(totalSavings * 12).toFixed(2)}/year!`;
    
    // Add HYSA recommendation
    const hysaSection = document.createElement('div');
    hysaSection.className = 'hysa-recommendation';
    hysaSection.innerHTML = `
        <h2 style="margin-top: 40px;">💰 Make Your Savings Work For You</h2>
        <div class="hysa-card">
            <div class="hysa-comparison">
                <div class="bank-option">
                    <h3>❌ Your Bank (0.01% APY)</h3>
                    <p class="bank-earnings">$${((totalSavings * 12) * 0.0001).toFixed(2)}/year in interest</p>
                </div>
                <div class="vs-arrow">→</div>
                <div class="bank-option highlight">
                    <h3>✅ High-Yield Savings (4.5% APY)</h3>
                    <p class="bank-earnings hysa-earnings">$${((totalSavings * 12) * 0.045).toFixed(2)}/year in interest</p>
                </div>
            </div>
            <p style="margin-top: 20px; font-size: 0.95rem; color: #047857;">
                <strong>You'd earn $${(((totalSavings * 12) * 0.045) - ((totalSavings * 12) * 0.0001)).toFixed(2)} more per year</strong> just by moving your savings to a high-yield account.
            </p>
            <div class="hysa-options">
                <h3 style="margin-top: 25px; margin-bottom: 15px; color: #333;">Top High-Yield Savings Accounts:</h3>
                <div class="hysa-provider">
                    <strong>💎 Marcus by Goldman Sachs</strong> - 4.50% APY
                    <p style="font-size: 0.9rem; color: #666;">No fees, no minimum balance</p>
                </div>
                <div class="hysa-provider">
                    <strong>🏦 Ally Bank</strong> - 4.35% APY
                    <p style="font-size: 0.9rem; color: #666;">Easy online banking, 24/7 support</p>
                </div>
                <div class="hysa-provider">
                    <strong>🌟 American Express Personal Savings</strong> - 4.25% APY
                    <p style="font-size: 0.9rem; color: #666;">No minimum deposit to open</p>
                </div>
                <div class="hysa-provider">
                    <strong>🚀 SoFi</strong> - 4.60% APY
                    <p style="font-size: 0.9rem; color: #666;">Plus up to $300 signup bonus</p>
                </div>
            </div>
        </div>
    `;
    alternativesList.appendChild(hysaSection);
    
    // Show results, hide input
    document.getElementById('input-section').classList.add('hidden');
    document.getElementById('results-section').classList.add('show');
    
    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
}

// Share results
function shareResults() {
    const spending = document.getElementById('total-spending').textContent;
    const savings = document.getElementById('savings-amount').textContent;
    
    const text = `I was wasting ${spending} per month on subscriptions! 💸\n\nCoink.cash showed me how to save money with free alternatives.\n\nCheck it out: coink.cash`;
    
    // Try to use native share if available
    if (navigator.share) {
        navigator.share({
            title: 'My Coink.cash Savings',
            text: text
        }).catch(() => {
            copyToClipboard(text);
        });
    } else {
        copyToClipboard(text);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('✅ Copied to clipboard! Paste it on TikTok/Instagram!');
    }).catch(() => {
        alert('Share this:\n\n' + text);
    });
}

// Reset
function reset() {
    document.getElementById('input-section').classList.remove('hidden');
    document.getElementById('results-section').classList.remove('show');
    
    // Uncheck all
    document.querySelectorAll('#subscription-grid input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
    });
    document.querySelectorAll('.sub-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Clear custom inputs
    document.getElementById('custom-sub').value = '';
    document.getElementById('custom-price').value = '';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initSubscriptions);
