// Subscription database with monetized alternatives
const subscriptions = [
    {
        name: 'Netflix',
        price: 15.49,
        domain: 'netflix.com',
        alternatives: [
            {
                name: 'Tubi (Free)',
                savings: 15.49,
                description: '100% free legal streaming with fewer ads than cable.',
                link: 'https://tubitv.com',
                affiliate: false
            },
            {
                name: 'ExpressVPN (Unlock Global)',
                savings: 8.49, // Cost of VPN vs Netflix
                description: 'Unlock 10x more Netflix content by changing your region.',
                link: 'https://expressvpn.com/bubujee',
                affiliate: true,
                badge: '🔓 UNLOCK MORE'
            }
        ]
    },
    {
        name: 'Spotify Premium',
        price: 10.99,
        domain: 'spotify.com',
        alternatives: [
            {
                name: 'Tidal (Trial)',
                savings: 10.99,
                description: 'High-fidelity sound. 30-day free trial then cheaper annual plans.',
                link: 'https://tidal.com/partners/bubujee',
                affiliate: true,
                badge: '🎵 BETTER QUALITY'
            },
            {
                name: 'YouTube Music (Free)',
                savings: 10.99,
                description: 'Free music if you don\'t mind ads.',
                link: 'https://music.youtube.com',
                affiliate: false
            }
        ]
    },
    {
        name: 'Adobe Creative Cloud',
        price: 54.99,
        domain: 'adobe.com',
        alternatives: [
            {
                name: 'Canva Pro',
                savings: 42.00,
                description: 'Easier to use and 80% cheaper. Great for social media.',
                link: 'https://canva.com/join/bubujee',
                affiliate: true,
                badge: '✨ EASIER'
            },
            {
                name: 'Photopea',
                savings: 54.99,
                description: 'Free browser-based Photoshop clone.',
                link: 'https://photopea.com',
                affiliate: false
            }
        ]
    },
    {
        name: 'Gym Membership',
        price: 50.00,
        domain: 'planetfitness.com', // Generic fallback
        alternatives: [
            {
                name: 'ClassPass (Trial)',
                savings: 50.00,
                description: 'Get free credits to try top studios near you.',
                link: 'https://classpass.com/refer/bubujee',
                affiliate: true,
                badge: '🔥 FREE CREDITS'
            },
            {
                name: 'Nike Training Club',
                savings: 50.00,
                description: '100% free professional workouts.',
                link: 'https://nike.com/ntc',
                affiliate: false
            }
        ]
    },
    // ... Keeping other simple ones for now, can expand later
    {
        name: 'Hulu',
        price: 17.99,
        domain: 'hulu.com',
        alternatives: [
            { name: 'Tubi', savings: 17.99, description: 'Free streaming alternative', link: '#', affiliate: false }
        ]
    },
    {
        name: 'Microsoft Excel',
        price: 9.99, // Avg standalone/365 monthly
        domain: 'microsoft.com',
        alternatives: [
            {
                name: 'Google Sheets',
                savings: 9.99,
                description: 'Cloud-based, collaborative, and 100% free for personal use.',
                link: 'https://sheets.google.com',
                affiliate: false
            },
            {
                name: 'LibreOffice Calc',
                savings: 9.99,
                description: 'Powerful desktop-based open source alternative. Offline & private.',
                link: 'https://www.libreoffice.org',
                affiliate: false
            },
            {
                name: 'Zoho Sheet',
                savings: 9.99,
                description: 'Feature-rich cloud spreadsheet with AI capabilities.',
                link: 'https://www.zoho.com/sheet',
                affiliate: false
            }
        ]
    },
    // --- Business Software (Value Scan Results) ---
    {
        name: 'Salesforce',
        price: 80.00, // Avg per user cost
        domain: 'salesforce.com',
        alternatives: [
            {
                name: 'HubSpot CRM Free',
                savings: 80.00,
                description: 'Unlimited users, free forever. Perfect for small biz.',
                link: 'https://hubspot.com/products/crm',
                affiliate: true,
                badge: '🏆 BEST CRM'
            },
            {
                name: 'Twenty (Open Source)',
                savings: 80.00,
                description: 'The modern open-source alternative to Salesforce.',
                link: 'https://twenty.com',
                affiliate: false
            }
        ]
    },
    {
        name: 'QuickBooks Online',
        price: 30.00,
        domain: 'quickbooks.intuit.com',
        alternatives: [
            {
                name: 'Wave Accounting',
                savings: 30.00,
                description: '100% free invoicing and accounting for small businesses.',
                link: 'https://www.waveapps.com',
                affiliate: false
            },
            {
                name: 'Zoho Books Free',
                savings: 30.00,
                description: 'Free for businesses with <$50k revenue.',
                link: 'https://www.zoho.com/books',
                affiliate: false
            }
        ]
    },
    {
        name: 'AutoCAD',
        price: 245.00,
        domain: 'autodesk.com',
        alternatives: [
            {
                name: 'FreeCAD',
                savings: 245.00,
                description: 'Powerful open-source 3D parametric modeler.',
                link: 'https://www.freecad.org',
                affiliate: false
            },
            {
                name: 'LibreCAD',
                savings: 245.00,
                description: 'Free open source 2D CAD application.',
                link: 'https://librecad.org',
                affiliate: false
            }
        ]
    },
    {
        name: 'HubSpot (Paid Tiers)',
        price: 50.00,
        domain: 'hubspot.com',
        alternatives: [
            {
                name: 'EngageBay',
                savings: 50.00,
                description: 'All-in-one marketing & CRM free for 15 users.',
                link: 'https://www.engagebay.com',
                affiliate: true,
                badge: '🔥 HIGH VALUE'
            },
            {
                name: 'Bitrix24',
                savings: 50.00,
                description: 'Collaboration platform with free CRM & project management.',
                link: 'https://www.bitrix24.com',
                affiliate: false
            }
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

        // Google Favicon API
        const logoUrl = `https://www.google.com/s2/favicons?domain=${sub.domain}&sz=64`;

        div.innerHTML = `
            <input type="checkbox" id="sub-${index}" value="${index}">
            <div style="display:flex; align-items:center; width:100%;">
                <img src="${logoUrl}" style="width:32px; height:32px; border-radius:8px; margin-right:12px; object-fit:contain;" onerror="this.style.display='none'">
                <label for="sub-${index}" style="margin-left:0;">${sub.name} ($${sub.price})</label>
            </div>
        `;

        div.onclick = function (e) {
            if (e.target.tagName !== 'INPUT') {
                const checkbox = this.querySelector('input');
                checkbox.checked = !checkbox.checked;
            }
            this.classList.toggle('selected');
        };

        grid.appendChild(div);
    });
}

// Calculate savings with Agent Simulation (Live Hunter Experience)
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
        // Initialize simulated "NotDiamond" routing for custom inputs
        console.log(`[Agent] Initializing NotDiamond routing for: ${customName}`);

        customSubs.push({
            name: customName,
            price: customPrice,
            alternatives: [
                { name: 'Finding Best Alternative...', savings: customPrice, description: 'Agent is scanning open-source repositories...' }
            ],
            isCustom: true // Flag for simulation
        });
    }

    if (selectedSubs.length === 0 && customSubs.length === 0) {
        alert('Please select at least one subscription!');
        return;
    }

    // --- AGENT SIMULATION: Live Hunter Experience ---
    // UI: Switching to "Hunting" mode
    const btn = document.querySelector('.btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '🤖 Agent Searching...';
    btn.style.opacity = '0.9';
    btn.disabled = true;

    console.log("[Agent Runtime] Initializing NotDiamond routing...");
    console.log("[Agent Runtime] Connecting to backend...");

    // Simulate Network Latency + Scan (1.5s delay)
    setTimeout(() => {
        // Reset button
        btn.innerHTML = originalText;
        btn.style.opacity = '1';
        btn.disabled = false;

        // If we had a custom sub, simulate an update after "finding" it
        if (customSubs.length > 0) {
            console.log(`[Agent] Scraped alternatives for custom input: ${customSubs[0].name}`);
            // Mocking a successful discovery
            customSubs[0].alternatives[0].name = "Open Source Alternative";
            customSubs[0].alternatives[0].description = `Our agents found a free community version of ${customSubs[0].name} on GitHub.`;
        }

        showResults(selectedSubs, customSubs);
    }, 1500);
}

function showResults(selectedSubs, customSubs) {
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

    allSubs.forEach((sub, index) => {
        if (sub.alternatives && sub.alternatives.length > 0) {
            const alt = sub.alternatives[0]; // Show first alternative
            totalSavings += alt.savings;

            const altDiv = document.createElement('div');
            altDiv.className = 'alternative';
            altDiv.id = `alt-card-${index}`; // ID for animation

            // Logic to highlight affiliate links
            const badgeHtml = alt.badge ? `<span style="background:#10b981; color:white; padding:2px 6px; border-radius:4px; font-size:0.7rem; margin-left:8px; vertical-align:middle;">${alt.badge}</span>` : '';
            const ctaHtml = alt.affiliate ? `<a href="${alt.link}" target="_blank" style="display:inline-block; margin-top:10px; padding:8px 16px; background:#10b981; color:white; text-decoration:none; border-radius:6px; font-weight:bold; font-size:0.9rem;">Get Deal &rarr;</a>` : '';

            altDiv.innerHTML = `
                <h3>Instead of ${sub.name} → Try <span class="alt-name">${alt.name}</span> ${badgeHtml}</h3>
                <p class="alt-desc">${alt.description}</p>
                <div style="display:flex; align-items:center; justify-content:space-between; margin-top:8px;">
                    <p style="font-weight: 600; color:#059669;">💰 Save $${alt.savings.toFixed(2)}/month</p>
                    ${ctaHtml}
                </div>
            `;
            alternativesList.appendChild(altDiv);
        }
    });

    document.getElementById('savings-amount').textContent = `You could save $${totalSavings.toFixed(2)}/month = $${(totalSavings * 12).toFixed(2)}/year!`;

    // Add HYSA recommendation
    renderHYSA(alternativesList, totalSavings);

    // Show results, hide input
    document.getElementById('input-section').classList.add('hidden');
    document.getElementById('results-section').classList.add('show');

    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
}

function renderHYSA(container, totalSavings) {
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
    container.appendChild(hysaSection);
}

// Share results
function shareResults() {
    const spending = document.getElementById('total-spending').textContent;
    const savings = document.getElementById('savings-amount').textContent;

    const text = `I was wasting ${spending} per month on subscriptions! 💸\n\nBubujee.com showed me how to save money with free alternatives.\n\nCheck it out: bubujee.com`;

    // Try to use native share if available
    if (navigator.share) {
        navigator.share({
            title: 'My Bubujee.com Savings',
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

// High-Urgency Waste Counter Logic
function startWasteCounter() {
    const counterElement = document.getElementById('global-waste-counter');
    // Start at a realistic large number (e.g. daily waste)
    let currentWaste = 842931042.00;

    setInterval(() => {
        // Increase by random amounts to simulate real-time global waste
        // Approx k/sec global subscription waste calculation
        const increment = Math.random() * (450 - 150) + 150;
        currentWaste += increment;

        // Format with commas and 2 decimals
        counterElement.textContent = '$' + currentWaste.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }, 50); // Fast tick rate for urgency
}

// Start counter on load
document.addEventListener('DOMContentLoaded', startWasteCounter);
