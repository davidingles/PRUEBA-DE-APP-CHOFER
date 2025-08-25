window.jsPDF = window.jspdf.jsPDF;

document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('activity-modal');
    const container = document.getElementById('content');
    const steps = document.querySelectorAll('.modal-step');
    const indicators = document.querySelectorAll('.step-indicator');
    const prevBtn = document.getElementById('prev-step');
    const nextBtn = document.getElementById('next-step');
    const acceptModalBtn = document.getElementById('create-pdf-from-modal');
    const startDateInput = document.getElementById('start-datetime');
    const endDateInput = document.getElementById('end-datetime');

    function checkDateTimeInputs() {
        if (startDateInput.value && endDateInput.value) {
            acceptModalBtn.disabled = false;
        } else {
            acceptModalBtn.disabled = true;
        }
    }

    let currentStep = 0;

    function showStep(stepIndex) {
        steps.forEach((step, index) => {
            step.style.display = index === stepIndex ? 'block' : 'none';
        });
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === stepIndex);
        });

        prevBtn.style.display = stepIndex === 0 ? 'none' : 'block';
        nextBtn.style.display = stepIndex === steps.length - 1 ? 'none' : 'block';
        acceptModalBtn.style.display = stepIndex === steps.length - 1 ? 'block' : 'none';
        if (stepIndex === steps.length - 1) {
            checkDateTimeInputs(); // Re-check state when this step is shown
        }
    }

    prevBtn.addEventListener('click', function() {
        if (currentStep > 0) {
            currentStep--;
            showStep(currentStep);
        }
    });

    nextBtn.addEventListener('click', function() {
        if (currentStep < steps.length - 1) {
            currentStep++;
            showStep(currentStep);
        }
    });

        acceptModalBtn.addEventListener('click', function() {
        // 1. Gather data from modal
        const driver = document.getElementById('driver-select').value;
        const reasons = document.querySelectorAll('input[name="reason"]:checked');
        const startDate = new Date(document.getElementById('start-datetime').value);
        const endDate = new Date(document.getElementById('end-datetime').value);

        // 2. Populate the form
        document.getElementById('driver-select-form').value = driver;

        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => checkbox.checked = false);
        reasons.forEach(reason => {
            document.getElementById(`reason-${reason.value}-form`).checked = true;
        });

        document.getElementById('start-date-form').textContent = startDate.toLocaleString();
        document.getElementById('end-date-form').textContent = endDate.toLocaleString();

        const date = new Date();
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const formattedDate = `${day}/${month}/${year}`;

        document.getElementById('date-20').textContent = formattedDate;
        document.getElementById('date-22').textContent = formattedDate;

        // 3. Close modal
        modal.style.display = 'none';
        container.classList.remove('blur');
    });

    function generatePdfFromMainForm() {
        const element = document.getElementById('content');
        html2canvas(element).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({unit: 'mm', format: 'a4'});
            const margin = 10; // 1 cm
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const imgProps = pdf.getImageProperties(imgData);
            const ratio = imgProps.height / imgProps.width;
            const newWidth = pdfWidth - (margin * 2);
            const newHeight = newWidth * ratio;

            pdf.addImage(imgData, 'PNG', margin, margin, newWidth, newHeight);

            const driverName = document.getElementById('driver-select-form').value;
            const date = new Date();
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const year = date.getFullYear();
            const formattedDate = `${day}-${month}-${year}`;
            const filename = `${formattedDate}_${driverName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;

            pdf.save(filename);
        });
    }

        const createPdfMainBtn = document.getElementById('create-pdf-main-btn');
    createPdfMainBtn.addEventListener('click', generatePdfFromMainForm);

    // Initial setup
    modal.style.display = 'flex';
    container.classList.add('blur');
    showStep(currentStep);

    startDateInput.addEventListener('input', checkDateTimeInputs);
    endDateInput.addEventListener('input', checkDateTimeInputs);

    checkDateTimeInputs();
});
