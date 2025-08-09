const hasPassingGrade = (grade) => {
    if (grade >= 75) {
        return true;
    } else {
        return false;
    }
};

module.exports = { hasPassingGrade };