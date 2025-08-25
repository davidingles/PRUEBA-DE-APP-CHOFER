window.jsPDF = window.jspdf.jsPDF;

document.getElementById('create-pdf').addEventListener('click', function () {
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const formattedDate = `${day}/${month}/${year}`;

    document.getElementById('date-20').textContent = formattedDate;
    document.getElementById('date-22').textContent = formattedDate;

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
        pdf.save("certificacion.pdf");
    });
});
