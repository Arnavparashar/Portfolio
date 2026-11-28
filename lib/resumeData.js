// Single source of truth for the resume link.
// To update the resume, upload the new PDF to Google Drive (sharing: "Anyone with the link")
// and replace RESUME_FILE_ID below with the ID from its share URL:
//   https://drive.google.com/file/d/<RESUME_FILE_ID>/view?usp=sharing
const RESUME_FILE_ID = '1zVsRKvcUw8v1wdcne1fMgamzB4T2FmA7';

const resumeData = {
  fileId: RESUME_FILE_ID,
  // Opens the Drive preview
  viewUrl: `https://drive.google.com/file/d/${RESUME_FILE_ID}/view?usp=sharing`,
  // Embeddable preview (used in an <iframe> on /resume)
  previewUrl: `https://drive.google.com/file/d/${RESUME_FILE_ID}/preview`,
  // Direct PDF download
  downloadUrl: `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`,
};

export default resumeData;
