/**
 * WEDE5020 POE Part 3 - System Automation & Dynamic UI Engine
 * Business Target: Bloem Bakery Operational Portal
 * Language: Pure Vanilla ECMAScript 6 (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- LANDMARK SELECTION INITIALIZATION ---
    const enquiryForm = document.querySelector('.form-container');
    const productSelect = document.getElementById('target-classification');
    
    // Inject dynamic interactive calculator UI directly into the DOM if on the enquiry page
    if (enquiryForm) {
        initializeOrderCalculator();
        
        // Form submission event binding for structural validation
        enquiryForm.addEventListener('submit', handleFormValidation);
    }
});

/* ==========================================================================
   SECTION 1: VANILLA JAVASCRIPT LIVE FORM VALIDATION ENGINE
   ========================================================================== */
function handleFormValidation(event) {
    let systemPass = true;

    // 1. Element Node Selections
    const clientName = document.getElementById('client-name');
    const clientEmail = document.getElementById('client-email');
    const specificationPayload = document.getElementById('specification-payload');

    // 2. Clear out any preexisting validation error nodes
    document.querySelectorAll('.error-feedback-msg').forEach(msg => msg.remove());
    document.querySelectorAll('.input-group input, .input-group textarea').forEach(input => {
        input.style.borderColor = 'var(--clr-border)';
    });

    // 3. Name Validation Rule (Cannot be blank, minimum 3 structural characters)
    if (clientName.value.trim().length < 3) {
        injectErrorField(clientName, 'Full name must be at least 3 characters long and contain text.');
        systemPass = false;
    }

    // 4. Email Validation Rule (Strict structural RegExp analysis pattern)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(clientEmail.value.trim())) {
        injectErrorField(clientEmail, 'Please enter a valid electronic mailing address (e.g., name@domain.co.za).');
        systemPass = false;
    }

    // 5. Production Specifications Brief Rule (Minimum 15 characters for detailed logging)
    if (specificationPayload.value.trim().length < 15) {
        injectErrorField(specificationPayload, 'Your production specifications brief must be at least 15 characters long.');
        systemPass = false;
    }

    // If any validation rule fails, block presentation transmittal to server
    if (!systemPass) {
        event.preventDefault();
    } else {
        alert('Transmission Successful! Your specifications have been forwarded to our baking pipeline.');
    }
}

/**
 * Helper function to create clean error tracking messages below inputs
 */
function injectErrorField(targetElement, messageString) {
    targetElement.style.borderColor = 'var(--clr-accent)';
    
    const errorContainer = document.createElement('span');
    errorContainer.className = 'error-feedback-msg';
    errorContainer.textContent = messageString;
    errorContainer.style.color = 'var(--clr-accent)';
    errorContainer.style.fontSize = 'var(--fs-small)';
    errorContainer.style.fontWeight = '600';
    errorContainer.style.display = 'block';
    errorContainer.style.marginTop = '0.35rem';
    
    targetElement.parentNode.appendChild(errorContainer);
}

/* ==========================================================================
   SECTION 2: INTERACTIVE FEATURE - LIVE ORDER COST & VAT CALCULATOR
   ========================================================================== */
function initializeOrderCalculator() {
    const formElement = document.querySelector('.form-container');
    
    // Define base commercial rates for calculation metrics
    const pricingMatrix = {
        'wholesale-sourdough': 45.00,
        'bespoke-confectionery': 380.00,
        'catering-logistics': 28.00
    };

    // Structural generation of interactive DOM UI layout components
    const calculatorWrapper = document.createElement('div');
    calculatorWrapper.style.marginTop = '2.5rem';
    calculatorWrapper.style.paddingTop = '2rem';
    calculatorWrapper.style.borderTop = '2px dashed var(--clr-border)';

    calculatorWrapper.innerHTML = `
        <h3 style="margin-bottom: 1rem; font-size: var(--fs-h3);">🧮 Live Production Cost Estimator</h3>
        
        <div class="input-group">
            <label for="calc-quantity">Batch Production Target Quantity</label>
            <input type="number" id="calc-quantity" min="1" max="1000" value="1" style="width: 100%;">
        </div>

        <div style="background-color: var(--clr-bg-light); padding: 1.25rem; border-radius: 4px; border: 1px solid var(--clr-border);">
            <p style="margin-bottom: 0.5rem; display: flex; justify-content: space-between;">
                <span>Base Unit Price:</span> <strong id='calc-base-val'>R 0.00</strong>
            </p>
            <p style="margin-bottom: 0.5rem; display: flex; justify-content: space-between;">
                <span>Subtotal (Excl. VAT):</span> <strong id='calc-subtotal-val'>R 0.00</strong>
            </p>
            <p style="margin-bottom: 0.5rem; display: flex; justify-content: space-between;">
                <span>SA National VAT (15%):</span> <strong id='calc-vat-val'>R 0.00</strong>
            </p>
            <hr style="border: none; border-top: 1px solid var(--clr-border); margin: 0.75rem 0;">
            <p style="margin-bottom: 0; display: flex; justify-content: space-between; font-size: 1.15rem;">
                <span style="color: var(--clr-primary); font-weight: 700;">Total Estimated Cost:</span> 
                <strong id='calc-total-val' style="color: var(--clr-accent);">R 0.00</strong>
            </p>
        </div>
    `;

    // Inject calculator markup container directly before the submission button element
    const submitBtn = formElement.querySelector('button[type="submit"]');
    formElement.insertBefore(calculatorWrapper, submitBtn.parentNode === formElement ? submitBtn : submitBtn.parentNode);

    const qtyInput = document.getElementById('calc-quantity');
    const productSelect = document.getElementById('target-classification');

    // Register active listener arrays to recalculate costs on user interaction
    qtyInput.addEventListener('input', runCalculations);
    productSelect.addEventListener('change', runCalculations);

    // Initial load execution loop
    runCalculations();

    function runCalculations() {
        const selectedTier = productSelect.value;
        const currentUnitPrice = pricingMatrix[selectedTier] || 0;
        let quantityVal = parseInt(qtyInput.value);

        // Fail-safe default logic step
        if (isNaN(quantityVal) || quantityVal < 1) {
            quantityVal = 1;
        }

        // Calculations execution block
        const totalRawSubtotal = currentUnitPrice * quantityVal;
        const processedVatAmount = totalRawSubtotal * 0.15;
        const absoluteFinalTotal = totalRawSubtotal + processedVatAmount;

        // Render calculated strings out cleanly to DOM interface variables
        document.getElementById('calc-base-val').textContent = `R ${currentUnitPrice.toFixed(2)}`;
        document.getElementById('calc-subtotal-val').textContent = `R ${totalRawSubtotal.toFixed(2)}`;
        document.getElementById('calc-vat-val').textContent = `R ${processedVatAmount.toFixed(2)}`;
        document.getElementById('calc-total-val').textContent = `R ${absoluteFinalTotal.toFixed(2)}`;
    }
}