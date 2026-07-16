// State Management
const appState = {
    user: null,
    walletBalance: 0,
    operatorBalances: {
        mtn: 0,
        airtel: 0,
        orange: 0,
        vodafone: 0
    },
    transactions: [],
    beneficiaries: [],
    rates: {
        USD: 1,
        EUR: 0.92,
        XOF: 655.957,
        ZAR: 18.5
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadAppState();
    setupEventListeners();
    updateUI();
});

// Event Listeners
function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('transferForm').addEventListener('submit', handleTransfer);
}

// Authentication
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Simulate login (in production, this would call an API)
    if (email && password) {
        appState.user = {
            email: email,
            name: 'User ' + email.split('@')[0],
            phone: '+1234567890'
        };
        showDashboard();
        showSuccessModal('Connexion réussie!');
    }
}

function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;

    if (name && email && phone && password.length >= 6) {
        appState.user = {
            email: email,
            name: name,
            phone: phone
        };
        showDashboard();
        showSuccessModal('Compte créé avec succès!');
    } else {
        showErrorModal('Veuillez remplir tous les champs correctement.');
    }
}

function logout() {
    appState.user = null;
    showAuthSection();
    document.getElementById('loginForm').reset();
}

// Dashboard Navigation
function showDashboard() {
    document.getElementById('loginSection').classList.remove('active');
    document.getElementById('registerSection').classList.remove('active');
    document.getElementById('dashboardSection').classList.add('active');
    updateUserInfo();
    updateWalletBalances();
    loadTransactionHistory();
    loadBeneficiaries();
}

function showAuthSection() {
    document.getElementById('dashboardSection').classList.remove('active');
    document.getElementById('loginSection').classList.add('active');
}

function toggleAuth() {
    document.getElementById('loginSection').classList.toggle('active');
    document.getElementById('registerSection').classList.toggle('active');
}

function showDashboardTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Mark nav item as active
    event.target.closest('.nav-item').classList.add('active');
}

// UI Updates
function updateUserInfo() {
    if (appState.user) {
        document.getElementById('userName').textContent = appState.user.name;
        document.getElementById('settingName').textContent = appState.user.name;
        document.getElementById('settingEmail').textContent = appState.user.email;
        document.getElementById('settingPhone').textContent = appState.user.phone;
    }
}

function updateWalletBalances() {
    // Generate random balances for demo
    appState.operatorBalances = {
        mtn: Math.random() * 1000,
        airtel: Math.random() * 1000,
        orange: Math.random() * 1000,
        vodafone: Math.random() * 1000
    };

    appState.walletBalance = Object.values(appState.operatorBalances).reduce((a, b) => a + b, 0);

    // Update display
    document.getElementById('totalBalance').textContent = '$' + appState.walletBalance.toFixed(2);

    const balancesHTML = `
        <div class="operator-card">
            <h3>MTN</h3>
            <p class="balance-amount">$${appState.operatorBalances.mtn.toFixed(2)}</p>
        </div>
        <div class="operator-card" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);">
            <h3>Airtel</h3>
            <p class="balance-amount">$${appState.operatorBalances.airtel.toFixed(2)}</p>
        </div>
        <div class="operator-card" style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);">
            <h3>Orange</h3>
            <p class="balance-amount">$${appState.operatorBalances.orange.toFixed(2)}</p>
        </div>
        <div class="operator-card" style="background: linear-gradient(135deg, #ec4899 0%, #be185d 100%);">
            <h3>Vodafone</h3>
            <p class="balance-amount">$${appState.operatorBalances.vodafone.toFixed(2)}</p>
        </div>
    `;

    document.getElementById('operatorBalances').innerHTML = balancesHTML;
}

function updateOperatorBalances() {
    const operatorFrom = document.getElementById('operatorFrom').value;
    const amount = parseFloat(document.getElementById('transferAmount').value) || 0;
    const fee = amount * 0.02; // 2% fee
    document.getElementById('transferFee').textContent = '$' + fee.toFixed(2);
}

function loadTransactionHistory() {
    // Generate sample transactions
    appState.transactions = [
        {
            id: '1',
            recipient: 'Jean Dupont',
            phone: '+1234567890',
            operator: 'mtn',
            amount: 50,
            date: new Date(Date.now() - 86400000),
            status: 'completed',
            description: 'Transfert personnel'
        },
        {
            id: '2',
            recipient: 'Marie Martin',
            phone: '+0987654321',
            operator: 'airtel',
            amount: 100,
            date: new Date(Date.now() - 172800000),
            status: 'completed',
            description: 'Paiement services'
        },
        {
            id: '3',
            recipient: 'Pierre Bernard',
            phone: '+1122334455',
            operator: 'orange',
            amount: 25,
            date: new Date(Date.now() - 259200000),
            status: 'pending',
            description: 'Remboursement'
        }
    ];

    displayTransactionHistory();
}

function displayTransactionHistory() {
    const historyContainer = document.getElementById('transactionHistory');
    historyContainer.innerHTML = '';

    appState.transactions.forEach(transaction => {
        const transactionElement = document.createElement('div');
        transactionElement.className = `transaction-item ${transaction.status}`;
        transactionElement.innerHTML = `
            <div class="transaction-info">
                <h4>${transaction.recipient}</h4>
                <p>${transaction.phone} • ${transaction.operator.toUpperCase()}</p>
                <p>${transaction.description}</p>
            </div>
            <div style="text-align: right;">
                <p class="transaction-amount">-$${transaction.amount.toFixed(2)}</p>
                <p style="font-size: 0.875rem; color: #6b7280;">${formatDate(transaction.date)}</p>
                <span class="transaction-status status-${transaction.status}">${transaction.status}</span>
            </div>
        `;
        historyContainer.appendChild(transactionElement);
    });
}

function filterHistory() {
    const filterDate = document.getElementById('filterDate').value;
    const filterOperator = document.getElementById('filterOperator').value;

    let filtered = appState.transactions;

    if (filterDate) {
        const selectedDate = new Date(filterDate);
        filtered = filtered.filter(t => {
            const tDate = new Date(t.date);
            return tDate.toDateString() === selectedDate.toDateString();
        });
    }

    if (filterOperator) {
        filtered = filtered.filter(t => t.operator === filterOperator);
    }

    // Display filtered results
    const historyContainer = document.getElementById('transactionHistory');
    historyContainer.innerHTML = '';
    filtered.forEach(transaction => {
        const transactionElement = document.createElement('div');
        transactionElement.className = `transaction-item ${transaction.status}`;
        transactionElement.innerHTML = `
            <div class="transaction-info">
                <h4>${transaction.recipient}</h4>
                <p>${transaction.phone} • ${transaction.operator.toUpperCase()}</p>
            </div>
            <div>
                <p class="transaction-amount">-$${transaction.amount.toFixed(2)}</p>
                <span class="transaction-status status-${transaction.status}">${transaction.status}</span>
            </div>
        `;
        historyContainer.appendChild(transactionElement);
    });
}

function loadBeneficiaries() {
    appState.beneficiaries = [
        { id: '1', name: 'Jean Dupont', phone: '+1234567890', operator: 'mtn' },
        { id: '2', name: 'Marie Martin', phone: '+0987654321', operator: 'airtel' },
        { id: '3', name: 'Pierre Bernard', phone: '+1122334455', operator: 'orange' }
    ];

    displayBeneficiaries();
}

function displayBeneficiaries() {
    const beneficiariesContainer = document.getElementById('beneficiariesList');
    beneficiariesContainer.innerHTML = '';

    appState.beneficiaries.forEach(beneficiary => {
        const beneficiaryElement = document.createElement('div');
        beneficiaryElement.className = 'beneficiary-card';
        beneficiaryElement.innerHTML = `
            <div class="beneficiary-avatar">${beneficiary.name.charAt(0)}</div>
            <h4>${beneficiary.name}</h4>
            <p>${beneficiary.phone}</p>
            <p style="font-size: 0.75rem; color: #6b7280;">${beneficiary.operator.toUpperCase()}</p>
            <div class="beneficiary-actions">
                <button class="btn btn-secondary" onclick="transferToBeneficiary('${beneficiary.id}')">Envoyer</button>
                <button class="btn btn-secondary" onclick="removeBeneficiary('${beneficiary.id}')">Supprimer</button>
            </div>
        `;
        beneficiariesContainer.appendChild(beneficiaryElement);
    });
}

// Transfer Handling
function handleTransfer(event) {
    event.preventDefault();

    const operatorFrom = document.getElementById('operatorFrom').value;
    const operatorTo = document.getElementById('operatorTo').value;
    const recipientPhone = document.getElementById('recipientPhone').value;
    const recipientName = document.getElementById('recipientName').value;
    const amount = parseFloat(document.getElementById('transferAmount').value);
    const description = document.getElementById('transferDescription').value;

    // Validate
    if (!operatorFrom || !operatorTo || !recipientPhone || !recipientName || !amount) {
        showErrorModal('Veuillez remplir tous les champs obligatoires.');
        return;
    }

    // Check balance
    if (appState.operatorBalances[operatorFrom] < amount) {
        showErrorModal('Solde insuffisant pour ce transfert.');
        return;
    }

    // Process transfer
    const fee = amount * 0.02;
    const totalAmount = amount + fee;

    appState.operatorBalances[operatorFrom] -= totalAmount;
    appState.walletBalance -= totalAmount;

    // Add to transaction history
    appState.transactions.unshift({
        id: Date.now().toString(),
        recipient: recipientName,
        phone: recipientPhone,
        operator: operatorTo,
        amount: amount,
        date: new Date(),
        status: 'completed',
        description: description || 'Transfert inter-opérateur'
    });

    // Reset form
    document.getElementById('transferForm').reset();

    // Update UI
    updateWalletBalances();
    displayTransactionHistory();

    showSuccessModal(`Transfert de $${amount.toFixed(2)} effectué avec succès!\nFrais: $${fee.toFixed(2)}`);
}

function transferToBeneficiary(beneficiaryId) {
    const beneficiary = appState.beneficiaries.find(b => b.id === beneficiaryId);
    if (beneficiary) {
        document.getElementById('recipientPhone').value = beneficiary.phone;
        document.getElementById('recipientName').value = beneficiary.name;
        document.getElementById('operatorTo').value = beneficiary.operator;
        showDashboardTab('transfer');
    }
}

// Modals
function showRechargeModal() {
    document.getElementById('rechargeModal').classList.add('show');
}

function showWithdrawModal() {
    alert('Fonction de retrait à venir!');
}

function showAddBeneficiaryModal() {
    const phone = prompt('Numéro de téléphone du bénéficiaire:');
    if (!phone) return;
    
    const name = prompt('Nom du bénéficiaire:');
    if (!name) return;
    
    const operators = ['mtn', 'airtel', 'orange', 'vodafone'];
    const operatorIndex = operators.findIndex(op => phone.includes(op)) || 0;

    appState.beneficiaries.push({
        id: Date.now().toString(),
        name: name,
        phone: phone,
        operator: operators[operatorIndex]
    });

    displayBeneficiaries();
    showSuccessModal('Bénéficiaire ajouté avec succès!');
}

function showChangePasswordModal() {
    const oldPassword = prompt('Ancien mot de passe:');
    if (!oldPassword) return;
    
    const newPassword = prompt('Nouveau mot de passe:');
    if (!newPassword || newPassword.length < 6) {
        showErrorModal('Le mot de passe doit contenir au moins 6 caractères.');
        return;
    }
    
    const confirmPassword = prompt('Confirmer le nouveau mot de passe:');
    if (newPassword === confirmPassword) {
        showSuccessModal('Mot de passe changé avec succès!');
    } else {
        showErrorModal('Les mots de passe ne correspondent pas.');
    }
}

function handleRecharge(event) {
    event.preventDefault();
    const amount = parseFloat(document.getElementById('rechargeAmount').value);
    const method = document.getElementById('rechargeMethod').value;

    appState.walletBalance += amount;
    Object.keys(appState.operatorBalances).forEach(op => {
        appState.operatorBalances[op] += amount / 4;
    });

    updateWalletBalances();
    closeModal('rechargeModal');
    showSuccessModal(`Recharge de $${amount.toFixed(2)} effectuée via ${method}!`);
}

function removeBeneficiary(beneficiaryId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce bénéficiaire?')) {
        appState.beneficiaries = appState.beneficiaries.filter(b => b.id !== beneficiaryId);
        displayBeneficiaries();
        showSuccessModal('Bénéficiaire supprimé.');
    }
}

function enableTwoFactor() {
    showSuccessModal('L\'authentification à deux facteurs a été activée. Vérifiez votre email.');
}

function showSuccessModal(message) {
    document.getElementById('successMessage').textContent = message;
    document.getElementById('successModal').classList.add('show');
}

function showErrorModal(message) {
    document.getElementById('errorMessage').textContent = message;
    document.getElementById('errorModal').classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Click outside modal to close
document.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
});

// Utility Functions
function formatDate(date) {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return date.toLocaleDateString('fr-FR', options);
}

function updateUI() {
    if (appState.user) {
        showDashboard();
    } else {
        showAuthSection();
    }
}

// Local Storage
function saveAppState() {
    localStorage.setItem('payconnectState', JSON.stringify(appState));
}

function loadAppState() {
    const saved = localStorage.getItem('payconnectState');
    if (saved) {
        Object.assign(appState, JSON.parse(saved));
    }
}

// Save state on changes
window.addEventListener('beforeunload', saveAppState);