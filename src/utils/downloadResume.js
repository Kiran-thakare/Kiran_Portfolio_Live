import { siteConfig } from '../config/siteConfig';

/**
 * Downloads the resume file reliably across all browsers and hosting environments.
 * Uses a blob fetch approach with fallback to direct anchor click.
 */
export async function downloadResumeFile() {
  const fileName = siteConfig.resume.fileName || 'Kiran_Popat_Thakare_Resume.pdf';
  const base = (import.meta.env?.BASE_URL || '/').replace(/\/+$/, '') + '/';

  // Candidate URLs in priority order
  const candidateUrls = [
    siteConfig.resume.primaryPdf,
    `${base}assets/Kiran_Popat_Thakare_Resume.pdf`,
    `${base}assets/Kiran_Thakare_Resume.pdf`,
    `${base}assets/Kiran%20Thakare%20Java%20Developer.pdf`,
    `${base}assets/Kiran Thakare Java Developer.pdf`,
    siteConfig.resume.backupPdf,
    `${base}assets/Kiran-P-Thakare.pdf`,
    // Root-relative fallbacks
    '/assets/Kiran_Popat_Thakare_Resume.pdf',
    '/assets/Kiran_Thakare_Resume.pdf',
    '/assets/Kiran%20Thakare%20Java%20Developer.pdf',
    '/assets/Kiran-P-Thakare.pdf',
  ];

  const uniqueUrls = Array.from(new Set(candidateUrls.filter(Boolean)));

  for (const url of uniqueUrls) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        const blob = await response.blob();
        if (blob.size > 0) {
          const blobUrl = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.style.display = 'none';
          link.href = blobUrl;
          link.setAttribute('download', fileName);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => window.URL.revokeObjectURL(blobUrl), 2000);
          return true;
        }
      }
    } catch {
      // Continue to next candidate
    }
  }

  // Fallback: direct anchor download
  const fallbackLink = document.createElement('a');
  fallbackLink.style.display = 'none';
  fallbackLink.href = siteConfig.resume.primaryPdf;
  fallbackLink.setAttribute('download', fileName);
  fallbackLink.target = '_blank';
  fallbackLink.rel = 'noopener noreferrer';
  document.body.appendChild(fallbackLink);
  fallbackLink.click();
  document.body.removeChild(fallbackLink);
  return true;
}
