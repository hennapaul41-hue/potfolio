import { jsPDF } from 'jspdf';

export const downloadResumePDF = () => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // Theme Colors
  const primaryColor = [30, 58, 138]; // Navy / Dark Blue #1e3a8a
  const accentColor = [124, 58, 237]; // Purple #7c3aed
  const textColor = [51, 65, 85];     // Slate 700 #334155
  const lightBg = [241, 245, 249];    // Slate 100 #f1f5f9
  const darkHeader = [15, 23, 42];    // Slate 900 #0f172a

  let y = 15;

  // Header Banner
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 38, 'F');

  // Name
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('HENNA MARY PAUL', 14, 18);

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('BCA Student | Aspiring Software Developer | Python & Web Developer', 14, 25);

  // Contact Row in Header
  doc.setFontSize(9);
  doc.text('Email: hennapaul41@gmail.com   |   Phone: +91 8301085686   |   Location: Aluva, Ernakulam, Kerala', 14, 32);

  y = 48;

  // Helper Section Title
  const addSectionTitle = (title) => {
    doc.setFillColor(...lightBg);
    doc.rect(14, y - 4, 182, 8, 'F');
    doc.setTextColor(...primaryColor);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(title.toUpperCase(), 16, y + 1);
    
    // Accent line
    doc.setDrawColor(...accentColor);
    doc.setLineWidth(0.8);
    doc.line(14, y + 4, 196, y + 4);
    
    y += 10;
  };

  // 1. PROFESSIONAL SUMMARY
  addSectionTitle('Professional Summary');
  doc.setTextColor(...textColor);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const summaryText = "Passionate BCA student with a strong foundation in software development, web technologies, artificial intelligence, and data analysis. Proficient in Python, Java, and modern web frameworks with a focus on building practical, efficient, and user-friendly applications.";
  const splitSummary = doc.splitTextToSize(summaryText, 180);
  doc.text(splitSummary, 14, y);
  y += splitSummary.length * 5 + 4;

  // 2. EDUCATION
  addSectionTitle('Education');
  
  // Degree 1
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkHeader);
  doc.text('Bachelor of Computer Applications (BCA)', 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textColor);
  doc.text('2024 – Present', 196, y, { align: 'right' });
  y += 5;
  doc.setFontSize(9.5);
  doc.text('De Paul Institute of Science and Technology, Angamaly (Mahatma Gandhi University)', 14, y);
  y += 7;

  // Higher Secondary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkHeader);
  doc.text('Higher Secondary Education', 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textColor);
  doc.text('2022 – 2024', 196, y, { align: 'right' });
  y += 5;
  doc.setFontSize(9.5);
  doc.text("St. Joseph's, Chengal, Kalady", 14, y);
  y += 9;

  // 3. TECHNICAL & SOFT SKILLS
  addSectionTitle('Skills & Expertise');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Technical Skills:', 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Python, Java, HTML, CSS, JavaScript, MySQL, MS Excel, Jupyter Notebook', 48, y);
  y += 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Core Concepts:', 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Data Structures, Object-Oriented Programming (OOP), Data Handling, Artificial Intelligence, ML Fundamentals', 48, y);
  y += 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Soft Skills:', 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Problem Solving, Decision Making, Communication, Teamwork, Quick Learning', 48, y);
  y += 9;

  // 4. PROJECTS
  addSectionTitle('Key Projects');

  const projects = [
    {
      title: 'Student Management System',
      tech: 'Python, MySQL, CRUD Operations',
      desc: 'Built a database-driven desktop software application to efficiently manage student profiles, academic records, and query operations with a user-friendly interface.'
    },
    {
      title: 'Personal Portfolio Website',
      tech: 'React, HTML5, CSS3, JavaScript, Responsive Web Design',
      desc: 'Designed and developed a modern, interactive portfolio featuring glassmorphic UI elements, dark/light theme switching, typing animations, and mobile responsiveness.'
    },
    {
      title: 'Data Analysis Project',
      tech: 'Python, Pandas, Matplotlib, Data Cleaning & Visualization',
      desc: 'Executed data cleaning and statistical exploratory analysis on structured datasets, generating insightful visualization reports and key data findings.'
    }
  ];

  projects.forEach((proj) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...darkHeader);
    doc.text(proj.title, 14, y);
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(...accentColor);
    doc.text(`[ ${proj.tech} ]`, 196, y, { align: 'right' });
    
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...textColor);
    const descLines = doc.splitTextToSize(proj.desc, 180);
    doc.text(descLines, 14, y);
    y += descLines.length * 4.5 + 4;
  });

  // 5. CERTIFICATIONS & ACHIEVEMENTS
  addSectionTitle('Certifications & Workshops');

  const certs = [
    '• IBM SkillsBuild – Generative AI Workshop',
    '• AI in the Creative Era Workshop',
    '• Leadership and Enrichment Programme',
    '• CSA Library Digitization Volunteer'
  ];

  certs.forEach((cert) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...textColor);
    doc.text(cert, 14, y);
    y += 5.5;
  });

  y += 4;
  // Footer note
  doc.setDrawColor(200, 200, 200);
  doc.line(14, y, 196, y);
  y += 5;
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('Address: Karumathy(H), Avanamcode, Chowara P.O, Aluva, Ernakulam', 14, y);
  doc.text('Curriculum Vitae • Henna Mary Paul', 196, y, { align: 'right' });

  // Save the generated PDF
  doc.save('Henna_Mary_Paul_Resume.pdf');
};
