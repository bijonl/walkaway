const dateField = document.getElementById("wat-date");

const today = new Date().toISOString().split("T")[0];

const sections = [...document.querySelectorAll('#dk-form > .form-section')];

  const recordId = `WAR-${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase()}`;


// =====================================================
// SHOW SECTION
// =====================================================

function showSection(section) {

    if (!section) {
        return;
    }

    sections.forEach(section => {
        section.classList.remove('active-section');
    });

    section.classList.add('active-section');

    updateSectionNavigation(section);

    window.scrollTo({
        top: document.getElementById('dk-app').offsetTop,
        behavior: 'smooth'
    });
}


// =====================================================
// CHECK IF SECTION IS COMPLETE
// =====================================================

function isSectionComplete(section) {

    const fields = section.querySelectorAll(
        'input:not([type="button"]):not([type="submit"]), textarea, select'
    );

    const radioGroups = new Set();

    for (const field of fields) {

        // Ignore disabled fields
        if (field.disabled) {
            continue;
        }

        // Ignore fields that are hidden
        if (field.offsetParent === null) {
            continue;
        }

        // Radio buttons are checked as a group below
        if (field.type === 'radio') {
            radioGroups.add(field.name);
            continue;
        }

        // Everything else needs a value
        if (!field.value.trim()) {
            return false;
        }
    }


    // Check every radio group
    for (const name of radioGroups) {

        const checked = section.querySelector(
            `input[type="radio"][name="${name}"]:checked`
        );

        if (!checked) {
            return false;
        }
    }


    return true;
}


// =====================================================
// UPDATE SECTION NAVIGATION
// =====================================================

function updateSectionNavigation(section) {

    if (!section) {
        return;
    }

    const nextButton = section.querySelector('.section-next');

    if (nextButton) {
        nextButton.disabled = !isSectionComplete(section);
    }
}


// =====================================================
// NEXT BUTTONS
// =====================================================

document.querySelectorAll('.section-next').forEach(button => {

    button.addEventListener('click', () => {

        const currentSection = button.closest('.form-section');

        if (!currentSection) {
            return;
        }


        // Don't allow navigation if the section isn't complete
        if (!isSectionComplete(currentSection)) {
            updateSectionNavigation(currentSection);
            return;
        }


        const currentIndex = sections.indexOf(currentSection);
        const nextSection = sections[currentIndex + 1];

        if (!nextSection) {
            return;
        }


        // If we're moving into the review section,
        // update the review before showing it.
        // if (nextSection.id === 'review-section') {
        //     updateReview();
        // }


        showSection(nextSection);

    });

});


// =====================================================
// PREVIOUS BUTTONS
// =====================================================

document.querySelectorAll('.section-prev').forEach(button => {

    button.addEventListener('click', () => {

        const currentSection = button.closest('.form-section');

        if (!currentSection) {
            return;
        }


        const currentIndex = sections.indexOf(currentSection);
        const previousSection = sections[currentIndex - 1];

        if (!previousSection) {
            return;
        }


        showSection(previousSection);

    });

});


// =====================================================
// UPDATE NAVIGATION WHEN FIELDS CHANGE
// =====================================================

document.querySelectorAll(
    '.form-section input, .form-section textarea, .form-section select'
).forEach(field => {

    field.addEventListener('input', () => {

        const section = field.closest('.form-section');

        if (section) {
            updateSectionNavigation(section);
        }

    });


    field.addEventListener('change', () => {

        const section = field.closest('.form-section');

        if (section) {
            updateSectionNavigation(section);
        }

    });

});


// =====================================================
// EDIT BUTTONS
// =====================================================

document.querySelectorAll('.edit-record-control').forEach(button => {

    button.addEventListener('click', () => {

        const targetId = button.dataset.target;
        const targetSection = document.getElementById(targetId);

        if (!targetSection) {
            return;
        }

        showSection(targetSection);

    });

});


// =====================================================
// INITIALIZE
// =====================================================

const activeSection = document.querySelector(
    '.form-section.active-section'
);

if (activeSection) {
    updateSectionNavigation(activeSection);
}

const radioButtons = document.querySelectorAll('input[type="radio"]');

radioButtons.forEach(radio => {
  radio.addEventListener('change', (event) => {
    let pressureDisclaimerText = document.querySelector('.material-disclaimer-text'); 
    let decisionTextAlert = document.querySelector('.decision-text-alert'); 
    let conditionFormField = document.querySelector('#conditions-ff'); 
    let whatProofFormField = document.querySelector('#what-proof-ff'); 
    let whoProofFormField = document.querySelector('#who-proof-ff'); 
    let whenProofFormField = document.querySelector('#when-proof-ff'); 
    let watDecisionQ =  document.querySelector('#decision-ff .field-label'); 

    // event.target refers to the radio button element that was just selected
    if (event.target.checked && event.target.value === 'material' && event.target.name === 'momentum') {
        pressureDisclaimerText.style.display = "block"; 
    } else if(event.target.checked && event.target.value !== 'material' && event.target.name === 'momentum') {
        pressureDisclaimerText.style.display = "none"; 
    }

     // event.target refers to the radio button element that was just selected
    if (event.target.checked && event.target.value === 'continue') {
        console.log('continue'); 

        decisionTextAlert.innerHTML = ''; 
        
        let inadequateEvidence = document.querySelector('input[value="inadequate"]'); 
        let consequenceNotUnderstood = document.querySelector('input[value="not-understood"]'); 
        let lowReversibility =  document.querySelector('input[name="undoability"][value="low"]');
        let materialMomentum =  document.querySelector('input[name="momentum"][value="material"]');

        console.log(inadequateEvidence); 
        console.log(inadequateEvidence.checked); 

        conditionFormField.style.display = 'block'; 

        if(inadequateEvidence.checked) {
            decisionTextAlert.innerHTML += 'You have said the evidence is inadequate.'; 
        }

        if(consequenceNotUnderstood.checked) {
            decisionTextAlert.innerHTML += '<br>You have said the consequence is not understood.'; 
        }

         if(lowReversibility.checked) {
            decisionTextAlert.innerHTML += '<br>You have said this step will be difficult to undo.'; 
        }

        if(materialMomentum.checked) {
            decisionTextAlert.innerHTML += '<br>You have said prior effort or pressure is materially influencing the decision. Past effort does not create future merit.'; 
        }
        decisionTextAlert.style.display = "block"; 
        watDecisionQ.innerHTML = 'Why is taking the next step justified despite the concerns listed above? Address each one in your answer.'
        
    } else {
        decisionTextAlert.style.display = "none"; 
        conditionFormField.style.display = 'none'; 
        watDecisionQ.innerHTML = 'Why is this the right decision now?'

    }

    if (event.target.checked && event.target.value === 'require-proof') {
        whatProofFormField.style.display = "block"; 
        whoProofFormField.style.display = "block"; 
        whenProofFormField.style.display = "block"; 
    } else {
        whatProofFormField.style.display = "none"; 
        whoProofFormField.style.display = "none"; 
        whenProofFormField.style.display = "none"; 
    }
  });
});

// Table Rows
const recordidAndDecision = document.querySelector('#record-identification'); 
const recordConcern = document.querySelector('#record-concern'); 
const recordEvidence = document.querySelector('#record-evidence'); 
const recordConsequence = document.querySelector('#record-consequence'); 
const recordFourChecks = document.querySelector('#record-four-checks'); 
const recordDecisionBasis = document.querySelector('#record-decision-basis'); 
const recordConditionsBasis = document.querySelector('#record-conditions-proof'); 


// Decision Record and ID
const dealReference = document.querySelector('#wat-dealReference'); 
const dealOwner = document.querySelector('#wat-name'); 
const firstName = document.querySelector('#wat-first-name'); 
const lastName = document.querySelector('#wat-last-name'); 
const dealDate = document.querySelector('#wat-date'); 
const decision = document.querySelectorAll('input[name="decision"]');

// Concern and Commitment
const concern = document.querySelector('#wat-concern'); 
const commitment = document.querySelector('#wat-commit'); 

// Evidence 
const supportingFacts = document.querySelector('#wat-supporting-facts'); 
const opposingFacts = document.querySelector('#wat-opposing-facts'); 
const missingFacts = document.querySelector('#wat-missing-facts'); 

// Consequence
const consequence = document.querySelector('#wat-consequence'); 

// Four Checks
const evidenceSufficiency = document.querySelectorAll('input[name="evidenceEnough"]');
const consequenceClarity = document.querySelectorAll('input[name="wrongConsequence"]');
const reversibilityAndMomentum = document.querySelectorAll('input[name="undoability"]');
const sunkCostPressure = document.querySelectorAll('input[name="momentum"]');

// Decision Basis
const decisionBasis = document.querySelector('#wat-decision');

// Condition or Proofs
const actionNeeded = document.querySelector('#wat-proof'); 
const whoObtains = document.querySelector('#wat-who-obtain'); 
const whenDueDate = document.querySelector('#wat-when-obtain');

const continueConditions = document.querySelector('#wat-conditions');





function updateConditions() {

    const selectedDecision = document.querySelector('input[name="decision"]:checked');

    if (!selectedDecision) {
        return;
    }

    if (selectedDecision.value === 'continue') {
        recordConditionsBasis.parentElement.style.display = 'table-row'; 

        recordConditionsBasis.innerHTML = `
            Condition : ${continueConditions.value} <br>
        `;

    } else if (selectedDecision.value === 'stop') {
        recordConditionsBasis.parentElement.style.display = 'none'; 

        recordConditionsBasis.innerHTML = `
            NA
        `;

    } else if (selectedDecision.value === 'require-proof') {
        recordConditionsBasis.parentElement.style.display = 'table-row'; 


        recordConditionsBasis.innerHTML = `
            Action Needed : ${actionNeeded.value} <br>
            Who Obtains : ${whoObtains.value} <br>
            Due Date : ${whenDueDate.value} <br>
        `;

    }
}

function updateDecisionBasis() {
    recordDecisionBasis.innerHTML = `
        ${decisionBasis.value}
    `;
}

function updateFourChecks() {
    const selectedEvidence = document.querySelector(
        'input[name="evidenceEnough"]:checked'
    );

    const selectedConsequence = document.querySelector(
        'input[name="wrongConsequence"]:checked'
    );

    const selectedReversibilityAndMomentum = document.querySelector(
        'input[name="undoability"]:checked'
    );

    const selectedSunkCostPressure = document.querySelector(
        'input[name="momentum"]:checked'
    );

    let evidenceText = 'Not selected';
    let consequenceText = 'Not selected';
    let reversibilityText = 'Not selected';
    let sunkCostText = 'Not selected';

    if (selectedEvidence && selectedEvidence.nextElementSibling) {
        evidenceText = selectedEvidence.nextElementSibling.innerText;
    }

    if (selectedConsequence && selectedConsequence.nextElementSibling) {
        consequenceText = selectedConsequence.nextElementSibling.innerText;
    }

    if (selectedReversibilityAndMomentum && selectedReversibilityAndMomentum.nextElementSibling) {
        reversibilityText = selectedReversibilityAndMomentum.nextElementSibling.innerText;
    }

    if (selectedSunkCostPressure && selectedSunkCostPressure.nextElementSibling) {
        sunkCostText = selectedSunkCostPressure.nextElementSibling.innerText;
    }

    recordFourChecks.innerHTML = `
        Evidence Sufficiency: ${evidenceText.toUpperCase} <br>
        Consequence Clarity: ${consequenceText.toUpperCase} <br>
        Reversibility and Momentum: ${reversibilityText.toUpperCase} <br>
        Sunk-Cost Pressure: ${sunkCostText.toUpperCase}
    `;
}

function updateConsequence() {
     recordConsequence.innerHTML = `
        Consequence : ${consequence.value} <br> 
    `;
}

function updateSupportingFacts() {
     recordEvidence.innerHTML = `
        Supporting Facts : ${supportingFacts.value} <br> 
        Opposing Facts : ${opposingFacts.value} <br>
        Missing Proof : ${missingFacts.value}
    `;
}

function updateConcernAndCommitment() {
     recordConcern.innerHTML = `
        Concerns : ${concern.value} <br> 
        Commitments : ${commitment.value}
    `;
}

function updateIdentification() {

    let formattedDate = '';

    if (dealDate.value) {
        const [year, month, day] = dealDate.value.split('-');
        formattedDate = `${month}/${day}/${year}`;
    }

     const selectedDecision = document.querySelector(
        'input[name="decision"]:checked'
    );

    let decisionText = '';

    if (selectedDecision) {
        decisionText = selectedDecision.nextElementSibling.innerText;
    }

    recordidAndDecision.innerHTML = `
        ${dealReference.value} / ${[firstName.value, lastName.value].filter(Boolean).join(' ')} (${dealOwner.value}) / ${formattedDate} / ${decisionText}
    `;
}

const todayDate = new Date();
const year = todayDate.getFullYear();
const month = String(todayDate.getMonth() + 1).padStart(2, '0');
const day = String(todayDate.getDate()).padStart(2, '0');
dealDate.value = `${year}-${month}-${day}`;
updateIdentification();

dealReference.addEventListener('change', updateIdentification);
dealOwner.addEventListener('change', updateIdentification);
firstName.addEventListener('change', updateIdentification);
lastName.addEventListener('change', updateIdentification);
dealDate.addEventListener('change', updateIdentification);
decision.forEach((radio) => {
    radio.addEventListener('change', () => {
        updateIdentification();
        updateConditions();
    });
});
concern.addEventListener('change', updateConcernAndCommitment);
commitment.addEventListener('change', updateConcernAndCommitment);
supportingFacts.addEventListener('change', updateSupportingFacts); 
opposingFacts.addEventListener('change', updateSupportingFacts); 
missingFacts.addEventListener('change', updateSupportingFacts); 
consequence.addEventListener('change', updateConsequence); 
evidenceSufficiency.forEach((radio) => {
    radio.addEventListener('change', updateFourChecks);
});
consequenceClarity.forEach((radio) => {
    radio.addEventListener('change', updateFourChecks);
});
reversibilityAndMomentum.forEach((radio) => {
    radio.addEventListener('change', updateFourChecks);
});
sunkCostPressure.forEach((radio) => {
    radio.addEventListener('change', updateFourChecks);
});

decisionBasis.addEventListener('change', updateDecisionBasis); 

actionNeeded.addEventListener('change', updateConditions); 
whoObtains.addEventListener('change', updateConditions); 
whenDueDate.addEventListener('change', updateConditions); 
continueConditions.addEventListener('change', updateConditions); 





const recordControl = document.querySelector('#record-control');

function updateRecordControl() {

    const now = new Date();

    const timestamp = now.toLocaleString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    recordControl.innerHTML = `
        <strong>Generation Timestamp:</strong> ${timestamp}<br>
        <strong>Record ID:</strong> ${recordId}<br><br>

        This record documents the decision owner’s selected posture and stated
        basis for one live decision. It does not authorize capital commitment
        or release, replace required professional review, or provide legal,
        tax, accounting, or investment advice.
    `;
}

updateRecordControl();


const editButtons = document.querySelectorAll('.edit-record-control')


editButtons.forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelector('.form-section.active-section')
            .classList.remove('active-section');
        const targetSection = document.getElementById(button.dataset.target);
        targetSection.classList.add('active-section');
    });
});


document.querySelector('form').addEventListener('submit', (e) => {

    e.preventDefault();

    const formData = new FormData(e.target);

    generatePDF(formData, recordId); 
    sendToSquarespaceList(
        formData.get('email'),
        formData.get('firstName'),
        formData.get('lastName')
    );

});


// =====================================================
// SQUARESPACE MAILING LIST
// Fills in a hidden native Squarespace Newsletter Block on the
// same page and submits it, so the email goes into the site's
// mailing list (Contacts / Email Campaigns). No API key needed.
// =====================================================

// CSS selector for the newsletter block's form. If the page has more
// than one newsletter block, use the block's id instead, e.g.
// '#block-yui_3_17_2_1_123456789_1234 .newsletter-form'
const SQSP_NEWSLETTER_FORM_SELECTOR = '.newsletter-form';

function getSquarespaceNewsletterForm() {
    const el = document.querySelector(SQSP_NEWSLETTER_FORM_SELECTOR);
    if (!el) return null;
    // Works whether the class is on the <form> itself or on a wrapper.
    return el.matches('form') ? el : (el.querySelector('form') || el.closest('form'));
}

function hideSquarespaceNewsletterBlock() {
    const form = getSquarespaceNewsletterForm();
    if (!form) return;
    const block = form.closest('.sqs-block') || form;
    block.style.display = 'none';
}

// Set an input's value in a way both plain JS and React-style
// handlers will notice.
function setNativeValue(input, value) {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
}

// Fills the first matching field, if the newsletter block has one.
function fillIfPresent(form, selector, value) {
    const input = form.querySelector(selector);
    if (input && value) setNativeValue(input, value);
}

function sendToSquarespaceList(email, first, last) {
    try {
        const form = getSquarespaceNewsletterForm();
        if (!form) {
            console.warn('WAT: no Squarespace newsletter block found on this page; email not added to list.');
            return;
        }

        const emailInput = form.querySelector('input[type="email"], input[name="email"]');
        if (!emailInput) {
            console.warn('WAT: newsletter block has no email field.');
            return;
        }

        setNativeValue(emailInput, email);

        // Only used if the newsletter block has its name fields turned on.
        fillIfPresent(form, 'input[name="fname"], input[name*="first" i], input[autocomplete="given-name"]', first);
        fillIfPresent(form, 'input[name="lname"], input[name*="last" i], input[autocomplete="family-name"]', last);

        const submitBtn = form.querySelector('button[type="submit"], input[type="submit"], button');
        if (typeof form.requestSubmit === 'function') {
            form.requestSubmit(submitBtn || undefined);
        } else if (submitBtn) {
            submitBtn.click();
        }

        console.log('WAT: email sent to Squarespace mailing list.');
    } catch (err) {
        // Never let list signup break the PDF.
        console.error('WAT: mailing list signup failed.', err);
    }
}

// Squarespace loads blocks with the page, but run on load too in case
// this script is placed above the block.
hideSquarespaceNewsletterBlock();
window.addEventListener('load', hideSquarespaceNewsletterBlock);

//     // =====================================================
//     // PDF STARTS HERE
//     // =====================================================







function addHeader(doc) {

    const pageWidth = doc.page.width;
    const contentWidth = pageWidth - 100;

    // -------------------------
    // Header title
    // -------------------------

    doc
        .fillColor('#000000')
        .font('Helvetica-Bold')
        .fontSize(18)
        .text('Walk-Away Test', 50, 30, {
            width: contentWidth,
            align: 'center',
            lineBreak: false
        });


    // -------------------------
    // Header line
    // -------------------------

    doc
        .moveTo(50, 55)
        .lineTo(pageWidth - 50, 55)
        .lineWidth(1)
        .strokeColor('#1470af')
        .stroke();


    // -------------------------
    // Header subtitle
    // -------------------------

    doc
        .font('Helvetica-Oblique')
        .fontSize(9)
        .fillColor('#555555')
        .text('Real Estate Tradecraft.', 50, 60, {
            width: contentWidth,
            align: 'center',
            lineBreak: false
        });


    // Reset text formatting
    doc
        .fillColor('#000000')
        .font('Helvetica')
        .fontSize(12);

    doc.y = 85;
    doc.x = 50;
}


function addFooter(doc) {

    const pageWidth = 612;
    const pageHeight = 792;


    // -------------------------
    // Footer line
    // -------------------------

    doc
        .moveTo(50, pageHeight - 55)
        .lineTo(pageWidth - 50, pageHeight - 55)
        .lineWidth(0.5)
        .strokeColor('#CCCCCC')
        .stroke();


    // -------------------------
    // Footer text
    // -------------------------

    doc
        .font('Helvetica')
        .fontSize(8)
        .fillColor('#777777')
        .text(
            'Walk-Away Test • Professional Decision-Support Tool',
            50,
            pageHeight - 45,
            {
                width: 400,
                align: 'left',
                lineBreak: false
            }
        );


    // -------------------------
    // Page number
    // -------------------------

    doc
        .text(
            `Page ${doc.page.index + 1}`,
            450,
            pageHeight - 45,
            {
                width: 110,
                align: 'right',
                lineBreak: false
            }
        );


    // Reset text color
    doc.fillColor('#000000');
}


function generatePDF(formData, recordId) {

//       // =====================================================
//     // CREATE PDF
//     // =====================================================

    const doc = new PDFDocument({
        font: 'Helvetica'
    });


//     // =====================================================
//     // HEADER / FOOTER
//     // =====================================================

    // Add header/footer to every NEW page
    doc.on('pageAdded', function () {

        addHeader(doc);
        // addFooter(doc);

    });

    // Add header/footer to first page
    addHeader(doc);
    // addFooter(doc);

    // Start content below header
    doc.y = 100;


//     // =====================================================
//     // COLLECT PDF DATA
//     // =====================================================

    const chunks = [];


    doc.on('data', function (chunk) {

        chunks.push(chunk);

    });


//     // =====================================================
//     // PDF FINISHED
//     // =====================================================

    doc.on('end', function () {

        console.log('PDF generated!');
        console.log('Chunks:', chunks.length);


        const blob = new Blob(chunks, {
            type: 'application/pdf'
        });

        const url = URL.createObjectURL(blob);

        console.log(url); 


        // View PDF button
        const viewBtn = document.getElementById('dk-view-pdf-btn');

        viewBtn.href = url;
        viewBtn.target = '_blank';
        viewBtn.style.display = 'inline-block';


        // Download PDF button
        const downloadBtn = document.getElementById('dk-download-btn');

        downloadBtn.href = url;
        downloadBtn.download = 'walk-away-results.pdf';
        downloadBtn.style.display = 'inline-block';

         // Show success screen
        const successSection = document.getElementById('success-section');

        if (successSection) {
            showSection(successSection);
        }

    });


//     // =====================================================
//     // CREATE PDF SECTIONS
//     // =====================================================

    const title = 'Walk Away Decision Record'; 


    createPDFIntro(
        doc,
        formData,
        title
    );

    PDFCreateTable(
        doc,
        formData,
        recordId
    );

    PDFCreateDecisionRecord(
        doc,
        formData,
        recordId
    );

    createPDFFourChecks(
        doc,
        formData,
        recordId
    );

    createPDFProofRequired(
        doc,
        formData,
        recordId
    );

    createPDFDisclaimer(doc);


    doc.end();

}


function createPDFIntro(doc, formData, title) {

    const decision = formData.get('decision');

    const decisionLabels = {
        'stop': 'STOP',
        'continue': 'CONTINUE',
        'require-proof': 'REQUIRE MORE PROOF'
    };

    const decisionText = decisionLabels[decision] || 'NOT SELECTED';

    const titleHeight = doc.heightOfString(title, {
        width: 512
    });

    pdfEnsureSpace(doc, titleHeight + 55);


    // Title.
    doc
        .font('Helvetica-Bold')
        .fontSize(30)
        .fillColor('#000000')
        .text(title, 50, doc.y, {
            width: 512
        });

    doc.moveDown();


    // Selected decision.
    doc
        .font('Helvetica-Bold')
        .fontSize(18)
        .text('SELECTED DECISION: ', {
            continued: true
        })
        .font('Helvetica')
        .text(decisionText, {
            width: 512
        });

    doc.moveDown(1.5);

}


function PDFCreateTable(doc, formData, recordId) {

    const dealReference = formData.get('dealReference');
    const decisionOwner = formData.get('email');
    const ownerName = [formData.get('firstName'), formData.get('lastName')]
        .map((v) => (v || '').trim())
        .filter(Boolean)
        .join(' ');
    const decisionDate = formData.get('date');


    // Generate timestamp.
    const generatedTimestamp = new Date().toLocaleString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short'
    });


    // Format decision date.
    const formattedDate = decisionDate
        ? new Date(`${decisionDate}T00:00:00`).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        })
        : '';


    const rows = [
        ['Decision / deal name', dealReference],
        ['Decision owner', ownerName],
        ['Decision owner email', decisionOwner],
        ['Decision date', formattedDate],
        ['Record ID', recordId],
        ['Generated', generatedTimestamp]
    ];


    pdfDrawTable(doc, {

        columns: [
            {
                label: 'Decision Details',
                width: 200
            },
            {
                label: 'Recorded value',
                width: 312
            }
        ],

        rows,

        headerHeight: 32,
        headerFontSize: 14,
        bodyFontSize: 12,
        minimumRowHeight: 32,
        padding: 10

    });


    doc.moveDown(1.5);

}


function PDFCreateDecisionRecord(doc, formData, recordId) {

    const concern = formData.get('concern');
    const commit = formData.get('commit');
    const supportingFacts = formData.get('supportingFacts');
    const opposingFacts = formData.get('opposingFacts');
    const missingFacts = formData.get('missingFacts');
    const consequence = formData.get('consequence');


    // Space before the first section.
    doc.y += 15;


    // Concern.
    pdfWriteSection(
        doc,
        'Concern',
        concern
    );


    // Next commitment.
    pdfWriteSection(
        doc,
        'Next commitment',
        commit
    );


    // Facts supporting the next step.
    pdfWriteSection(
        doc,
        'Facts supporting the next step',
        supportingFacts
    );


    // Facts arguing against the next step.
    pdfWriteSection(
        doc,
        'Facts arguing against the next step',
        opposingFacts
    );


    // Missing or unverified facts.
    pdfWriteSection(
        doc,
        'Missing or unverified facts',
        missingFacts
    );


    // Consequence.
    pdfWriteSection(
        doc,
        'Consequence',
        consequence
    );


    doc.moveDown(0.5);

}


function createPDFFourChecks(doc, formData, recordId) {

    const dealReference = formData.get('dealReference');
    const decision = formData.get('decision');

    const decisionLabels = {
        'stop': 'Stop',
        'continue': 'Continue',
        'require-proof': 'Require More Proof'
    };

    const decisionText = decisionLabels[decision] || 'Not selected';

    const evidenceEnough = formData.get('evidenceEnough');
    const wrongConsequence = formData.get('wrongConsequence');
    const momentum = formData.get('momentum');
    const undoability = formData.get('undoability');
    const decisionRightNow = formData.get('decision-right-now');
    const conditions = formData.get('conditions');


    // Deal reference.
    doc
        .font('Helvetica-Bold')
        .fontSize(16)
        .fillColor('#000000')
        .text(pdfValue(dealReference), 50, doc.y, {
            width: 512
        });


    // Record ID.
    doc
        .font('Helvetica-Oblique')
        .fontSize(10)
        .fillColor('#555555')
        .text(pdfValue(recordId), 50, doc.y, {
            width: 512
        });

    doc.moveDown();


    // Selected decision.
    doc
        .font('Helvetica-Bold')
        .fontSize(18)
        .fillColor('#000000')
        .text(`SELECTED DECISION: ${decisionText}`, 50, doc.y, {
            width: 512
        });

    doc.moveDown();


    // Section title.
    doc
        .font('Helvetica-Bold')
        .fontSize(24)
        .text('Four decision checks', 50, doc.y, {
            width: 512
        });

    doc.moveDown(0.5);


    // Table.
    const rows = [
        [
            'Evidence Sufficiency',
            pdfFormatAnswer(evidenceEnough)
        ],
        [
            'Consequence Clarity',
            pdfFormatAnswer(wrongConsequence)
        ],
        [
            'Reversibility',
            pdfFormatAnswer(undoability)
        ],
        [
            'Momentum / Sunk-Cost Pressure',
            pdfFormatAnswer(momentum)
        ]
    ];


    pdfDrawTable(doc, {

        columns: [
            {
                label: 'Check',
                width: 350
            },
            {
                label: 'Selected answer',
                width: 162
            }
        ],

        rows,

        headerHeight: 32,
        headerFontSize: 11,
        bodyFontSize: 11,
        minimumRowHeight: 32,
        padding: 10

    });


    doc.moveDown(1.5);


    // Decision basis.
    pdfWriteSection(
        doc,
        'Decision basis',
        decisionRightNow
    );


    // Decision tension conditions.
    if (conditions && conditions.trim()) {

        pdfWriteSection(
            doc,
            'Decision Tension Conditions',
            conditions
        );

    }


    doc.moveDown(0.5);

}


function createPDFProofRequired(doc, formData, recordId) {

    const proof = formData.get('proof');
    const whoObtain = formData.get('whoObtain');
    const whenObtain = formData.get('whenObtain');

    // Section title.
    doc
        .font('Helvetica-Bold')
        .fontSize(24)
        .fillColor('#000000')
        .text('Proof required', 50, doc.y, {
            width: 512
        });

    doc.moveDown(0.75);


    // Table.
    const rows = [
        [
            proof,
            whoObtain,
            whenObtain,
            'Open'
        ]
    ];


    pdfDrawTable(doc, {

        columns: [
            {
                label: 'Proof or action needed',
                width: 255
            },
            {
                label: 'Who will obtain it',
                width: 130
            },
            {
                label: 'By when',
                width: 75
            },
            {
                label: 'Status',
                width: 52
            }
        ],

        rows,

        headerHeight: 32,
        headerFontSize: 10,
        bodyFontSize: 10,
        minimumRowHeight: 60,
        padding: 6

    });


    doc.moveDown(1.5);


    // Disclaimer.
    const disclaimer =
        'This record documents the decision owner’s selected posture and stated basis for one live decision. It does not authorize capital commitment or release, replace required professional review, or provide legal, tax, accounting, or investment advice.';


    doc
        .font('Helvetica')
        .fontSize(10)
        .fillColor('#555555');

    const disclaimerHeight = doc.heightOfString(disclaimer, {
        width: 512,
        lineGap: 1
    });

    pdfEnsureSpace(doc, disclaimerHeight + 10);

    doc.text(disclaimer, 50, doc.y, {
        width: 512,
        lineGap: 1,
        align: 'left'
    });


    // Reset formatting.
    doc
        .fillColor('#000000')
        .font('Helvetica')
        .fontSize(12);

}

function createPDFDisclaimer(doc) {

    // Start disclaimer on a new page.
    doc.addPage();
    doc.y = 100;
    doc.x = 50;


    // Header / Brand.
    doc
        .font('Helvetica-Bold')
        .fontSize(16)
        .fillColor('#000000')
        .text('REAL ESTATE TRADECRAFT', 50, doc.y, {
            width: 512,
            align: 'center'
        });

    doc.moveDown(0.25);

    doc
        .font('Helvetica')
        .fontSize(11)
        .text('JohnWilhoit.com', 50, doc.y, {
            width: 512,
            align: 'center'
        });

    doc.moveDown(1.5);


    // Disclaimer title.
    doc
        .font('Helvetica-Bold')
        .fontSize(16)
        .text('Professional Use and Disclaimer', 50, doc.y, {
            width: 512,
            align: 'center'
        });

    doc.moveDown(1);


    // Disclaimer paragraphs.
    const paragraphs = [

        'This material is provided solely for professional reference and decision-support purposes. It is meant to assist with structured real estate screening and decision-making but does not constitute investment, legal, tax, accounting, engineering, environmental, valuation, lending, or other professional advice.',

        'Deal Filters: The 12 Deal Filters Every Property Must Pass, along with the related output pages, interpretation pages, and The Walk-Away Test, are preliminary decision tools only. They are not underwriting, due diligence, an appraisal, a property condition assessment, a market study, or a final investment recommendation. They are designed to support disciplined judgment, not replace independent verification and qualified professional review.',

        'All outputs rely on the completeness, accuracy, and reliability of the information provided or available at the time of review. No representation or warranty is made that any output, determination, interpretation, or decision posture is complete, accurate, or suitable for any specific transaction, investor, lender, property, market, or legal structure.',

        'Using these materials does not establish an attorney-client, advisor-client, fiduciary, brokerage, lending, consulting, partnership, joint venture, or any other professional relationship unless it is explicitly formed in a separate written agreement. The user is solely responsible for all decisions, due diligence, underwriting conclusions, negotiations, approvals, capital commitments, and related actions.',

        'Users should consult qualified legal, tax, accounting, engineering, environmental, insurance, lending, and investment professionals before making any real estate decisions. By using these materials, the user acknowledges that real estate decisions involve uncertainty and risk, and that no tool, screen, framework, or written output can eliminate the possibility of loss, error, omission, changed conditions, or adverse outcomes.',

        'These materials may not be reproduced, redistributed, resold, or presented as professional advice to third parties without prior written permission from Real Estate Tradecraft, except for internal decision-support use by the original purchaser or authorized user.',

        'Use these materials as a discipline tool, not as a substitute for professional judgment, independent verification, or qualified advice.'

    ];


    // Write paragraphs.
    doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor('#333333');

    paragraphs.forEach((paragraph) => {

        const paragraphHeight = doc.heightOfString(paragraph, {
            width: 512,
            lineGap: 2
        });

        // Keep each paragraph together where possible.
        pdfEnsureSpace(doc, paragraphHeight + 14);

        doc.text(paragraph, 50, doc.y, {
            width: 512,
            lineGap: 2,
            align: 'left'
        });

        doc.moveDown(0.7);

    });


    // Copyright.
    doc.moveDown(0.5);

    doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor('#555555')
        .text('© 2026 Real Estate Tradecraft. All rights reserved.', 50, doc.y, {
            width: 512,
            align: 'center'
        });


    // Reset formatting.
    doc
        .fillColor('#000000')
        .font('Helvetica')
        .fontSize(12);

}

/* =====================================================
   PDF LAYOUT HELPERS
===================================================== */

// Keep content within the printable page area.
function pdfEnsureSpace(doc, requiredHeight, topPosition = 100) {

    const bottomMargin = doc.page.margins?.bottom ?? 62;
    const contentBottom = doc.page.height - bottomMargin;

    if (doc.y + requiredHeight > contentBottom) {

        doc.addPage();

        // The pageAdded event handles the header.
        doc.y = topPosition;
        doc.x = 50;

        return true;
    }

    return false;
}


// Write a heading and its associated text.
function pdfWriteSection(doc, heading, body, options = {}) {

    const x = options.x ?? 50;
    const width = options.width ?? 512;
    const headingSize = options.headingSize ?? 16;
    const bodySize = options.bodySize ?? 12;
    const spacing = options.spacing ?? 16;

    const headingText = String(heading ?? '');
    const bodyText = String(body ?? '');

    doc
        .font('Helvetica-Bold')
        .fontSize(headingSize);

    const headingHeight = doc.heightOfString(headingText, {
        width
    });

    // Keep the heading and at least the beginning of its body together.
    pdfEnsureSpace(doc, headingHeight + 45);

    doc
        .font('Helvetica-Bold')
        .fontSize(headingSize)
        .fillColor('#000000')
        .text(headingText, x, doc.y, {
            width
        });

    doc.moveDown(0.35);

    doc
        .font('Helvetica')
        .fontSize(bodySize)
        .fillColor('#000000')
        .text(bodyText, x, doc.y, {
            width,
            lineGap: 2
        });

    doc.y += spacing;
    doc.x = x;
}


// Convert null/undefined values into safe strings.
function pdfValue(value) {
    return value == null ? '' : String(value);
}


// Convert stored form values into readable text.
function pdfFormatAnswer(value) {

    return pdfValue(value)
        .replace(/-/g, ' ')
        .replace(/\b\w/g, character => character.toUpperCase());
}


// Draw a table with automatic page breaks and repeated headers.
function pdfDrawTable(doc, options = {}) {

    const x = options.x ?? 50;
    const width = options.width ?? 512;
    const columns = options.columns ?? [];
    const rows = options.rows ?? [];

    const headerHeight = options.headerHeight ?? 32;
    const headerFontSize = options.headerFontSize ?? 10;
    const bodyFontSize = options.bodyFontSize ?? 11;
    const minimumRowHeight = options.minimumRowHeight ?? 28;
    const padding = options.padding ?? 10;

    const borderColor = options.borderColor ?? '#104E75';
    const headerFill = options.headerFill ?? '#E6E6E6';

    const tableBottom = () => {
        const bottomMargin = doc.page.margins?.bottom ?? 62;
        return doc.page.height - bottomMargin;
    };


    // Draw table header.
    function drawHeader() {

        const headerY = doc.y;
        let currentX = x;

        columns.forEach(column => {

            doc
                .fillColor(headerFill)
                .rect(
                    currentX,
                    headerY,
                    column.width,
                    headerHeight
                )
                .fill();

            doc
                .strokeColor(borderColor)
                .lineWidth(1)
                .rect(
                    currentX,
                    headerY,
                    column.width,
                    headerHeight
                )
                .stroke();

            doc
                .fillColor('#000000')
                .font('Helvetica-Bold')
                .fontSize(headerFontSize)
                .text(
                    column.label,
                    currentX + padding,
                    headerY + 8,
                    {
                        width: column.width - (padding * 2),
                        height: headerHeight - 10,
                        lineGap: 0
                    }
                );

            currentX += column.width;

        });

        doc.y = headerY + headerHeight;
        doc.x = x;
    }


    // Draw initial header.
    pdfEnsureSpace(doc, headerHeight + minimumRowHeight);
    drawHeader();


    // Draw table rows.
    rows.forEach(row => {

        // Calculate the required height for every cell.
        doc
            .font('Helvetica')
            .fontSize(bodyFontSize);

        const cellHeights = columns.map((column, index) => {

            const value = pdfValue(row[index]);

            return doc.heightOfString(value, {
                width: column.width - (padding * 2),
                lineGap: 1
            });

        });

        const rowHeight = Math.max(
            minimumRowHeight,
            ...cellHeights
        ) + 12;


        // Move the entire row to the next page if necessary.
        if (doc.y + rowHeight > tableBottom()) {

            doc.addPage();
            doc.y = 100;

            drawHeader();
        }


        const rowY = doc.y;
        let currentX = x;


        columns.forEach((column, index) => {

            const value = pdfValue(row[index]);

            // Cell background.
            doc
                .fillColor('#FFFFFF')
                .rect(
                    currentX,
                    rowY,
                    column.width,
                    rowHeight
                )
                .fill();

            // Cell border.
            doc
                .strokeColor(borderColor)
                .lineWidth(1)
                .rect(
                    currentX,
                    rowY,
                    column.width,
                    rowHeight
                )
                .stroke();

            // Cell text.
            doc
                .fillColor('#000000')
                .font('Helvetica')
                .fontSize(bodyFontSize)
                .text(
                    value,
                    currentX + padding,
                    rowY + 6,
                    {
                        width: column.width - (padding * 2),
                        lineGap: 1
                    }
                );

            currentX += column.width;

        });


        doc.y = rowY + rowHeight;
        doc.x = x;

    });


    // Reset formatting.
    doc
        .fillColor('#000000')
        .strokeColor('#000000')
        .font('Helvetica')
        .fontSize(12);

}