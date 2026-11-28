import resumeData from '../../lib/resumeData';

// GET /api/resume -> { fileId, viewUrl, downloadUrl }
export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }
  res.status(200).json(resumeData);
}
