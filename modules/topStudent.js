export function findTopStudent(data) {
    if (!data.length) return null;
    const top = data.reduce((best, student) =>
        student.score > best.score ? student : best
    );
    return top.name;
}
