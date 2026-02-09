function isImportantEmail(email) {
  const text = email.subject.toLowerCase();
  const IMPORTANT_KEYWORDS = [
    "connect",
    "linkedin",
    "job",
    "opportunity",
    "software engineer",
    "backend",
  ];
  return IMPORTANT_KEYWORDS.some((k) => text.includes(k));
}

module.exports = { isImportantEmail };
