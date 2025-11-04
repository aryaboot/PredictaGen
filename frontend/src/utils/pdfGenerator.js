import jsPDF from 'jspdf'

export const generatePDF = (prediction, input) => {
  const doc = new jsPDF()
  
  // Add title
  doc.setFontSize(20)
  doc.text('PredictaGen - Risk Prediction Report', 20, 30)
  
  // Add disclaimer
  doc.setFontSize(8)
  doc.setTextColor(200, 0, 0)
  doc.text('Educational Tool - Not for Medical Diagnosis', 20, 40)
  
  // Reset color
  doc.setTextColor(0, 0, 0)
  
  // Add date
  doc.setFontSize(10)
  const date = new Date().toLocaleDateString()
  doc.text(`Generated on: ${date}`, 20, 50)
  
  // Add line
  doc.line(20, 55, 190, 55)
  
  // Parent Information
  doc.setFontSize(16)
  doc.text('Parental Information', 20, 70)
  
  doc.setFontSize(10)
  doc.text('Father:', 20, 85)
  doc.text(`- Disease: ${input.father_disease}`, 30, 95)
  doc.text(`- Risk: ${prediction.father_risk}%`, 30, 105)
  
  doc.text('Mother:', 20, 120)
  doc.text(`- Disease: ${input.mother_disease}`, 30, 130)
  doc.text(`- Risk: ${prediction.mother_risk}%`, 30, 140)
  
  doc.text(`Inheritance Type: ${prediction.inheritance_type}`, 20, 155)
  
  // Line
  doc.line(20, 165, 190, 165)
  
  // Prediction Results
  doc.setFontSize(16)
  doc.text('Prediction Results', 20, 180)
  
  doc.setFontSize(10)
  doc.text(`Child's Predicted Risk: ${prediction.child_risk.toFixed(1)}%`, 20, 195)
  doc.text(`Risk Level: ${prediction.risk_level}`, 20, 205)
  
  // Recommendation
  doc.setFontSize(12)
  doc.text('Recommendation:', 20, 220)
  doc.setFontSize(9)
  const splitText = doc.splitTextToSize(prediction.recommendation, 170)
  doc.text(splitText, 20, 230)
  
  // Add page number
  const pageCount = doc.internal.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.text(`Page ${i} of ${pageCount}`, 170, 290)
  }
  
  // Save the PDF
  doc.save(`PredictaGen-Report-${date}.pdf`)
}

