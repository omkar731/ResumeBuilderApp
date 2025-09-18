import { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ResumePreview = ({ resume }) => {
  const previewRef = useRef();

  if (!resume) return <p className="preview">No resume selected</p>;

  const renderList = (items, label, fields) =>
    items && items.length > 0 && (
      <div className="preview-section">
        <h4>{label}</h4>
        <ul>
          {items.map((item, i) => (
            <li key={i}>
              {fields.map(f => item[f] ? `${item[f]}` : "").join(" - ")}
            </li>
          ))}
        </ul>
      </div>
    );

  const exportToPDF = async () => {
    if (!previewRef.current) return;

    const input = previewRef.current;
    const pdf = new jsPDF("p", "pt", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const canvas = await html2canvas(input, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`${resume.fullName}_Resume.pdf`);
  };

  return (
    <div>
      <div ref={previewRef} className="preview">
        <h2>{resume.title || resume.fullName}</h2>
        <h3>{resume.fullName}</h3>
        <p>{resume.email} | {resume.phone}</p>
        <p>{resume.summary}</p>

        {renderList(resume.experiences, "Experiences", ["title", "company"])}
        {renderList(resume.educationList, "Education", ["degree", "school"])}
        {renderList(resume.skills, "Skills", ["name"])}
        {renderList(resume.projects, "Projects", ["name", "description"])}
        {renderList(resume.certifications, "Certifications", ["name", "issuer"])}
      </div>

      <button onClick={exportToPDF}>Download PDF</button>
    </div>
  );
};

export default ResumePreview;
