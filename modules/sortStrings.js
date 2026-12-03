function removeSpaces(str) {
  return str.replace(/\s+/g, '');
}

function sortStringsIgnoreSpaces(strings) {
  return [...strings].sort((a, b) => removeSpaces(a).localeCompare(removeSpaces(b)));
}

module.exports = { sortStringsIgnoreSpaces };
