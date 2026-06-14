const BASE_REQUIRED_FIELDS = ['sourceUrl', 'pageType', 'extractedAt', 'data', 'warnings'];

export function validateRecord(record, schema = {}) {
  const warnings = [];

  for (const field of BASE_REQUIRED_FIELDS) {
    if (!(field in record)) {
      warnings.push(`MISSING_BASE_FIELD:${field}`);
    }
  }

  if (!Array.isArray(record.warnings)) {
    warnings.push('WARNINGS_MUST_BE_ARRAY');
  }

  if (record.data && Array.isArray(schema.requiredDataFields)) {
    for (const field of schema.requiredDataFields) {
      if (!(field in record.data) || record.data[field] === null || record.data[field] === '') {
        warnings.push(`MISSING_REQUIRED_DATA_FIELD:${field}`);
      }
    }
  }

  return {
    isValid: warnings.length === 0,
    warnings
  };
}

export function mergeValidationWarnings(record, validation) {
  const existingWarnings = Array.isArray(record.warnings) ? record.warnings : [];

  return {
    ...record,
    warnings: [...existingWarnings, ...validation.warnings]
  };
}
