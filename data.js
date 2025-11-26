


const studentInfo = {
    nombre: "Arowarlin Suarez",
    matricula: "100679806",
    universidad: "UASD",
    carrera: "Ingeniería en Sistemas"
};


let gradesData = [];


const sampleData = [
    {
        id: 1,
        subject: "Programación Web",
        grade: 95,
        credits: 3,
        semester: 8
    },
    {
        id: 2,
        subject: "Bases de Datos Avanzadas",
        grade: 88,
        credits: 4,
        semester: 8
    },
    {
        id: 3,
        subject: "Inteligencia Artificial",
        grade: 92,
        credits: 3,
        semester: 8
    },
    {
        id: 4,
        subject: "Redes y Comunicaciones",
        grade: 85,
        credits: 3,
        semester: 7
    },
    {
        id: 5,
        subject: "Ingeniería de Software",
        grade: 90,
        credits: 4,
        semester: 7
    },
    {
        id: 6,
        subject: "Sistemas Operativos",
        grade: 87,
        credits: 4,
        semester: 6
    },
    {
        id: 7,
        subject: "Estructura de Datos",
        grade: 93,
        credits: 4,
        semester: 6
    },
    {
        id: 8,
        subject: "Programación Orientada a Objetos",
        grade: 91,
        credits: 4,
        semester: 5
    }
];


function getNextId() {
    if (gradesData.length === 0) return 1;
    return Math.max(...gradesData.map(item => item.id)) + 1;
}


function addGrade(subject, grade, credits, semester) {
    const newGrade = {
        id: getNextId(),
        subject: subject,
        grade: parseFloat(grade),
        credits: parseInt(credits),
        semester: parseInt(semester)
    };
    gradesData.push(newGrade);
    return newGrade;
}


function deleteGrade(id) {
    gradesData = gradesData.filter(item => item.id !== id);
}


function getAllGrades() {
    return gradesData;
}


function calculateStats() {
    if (gradesData.length === 0) {
        return {
            average: 0,
            totalSubjects: 0,
            totalCredits: 0,
            highest: '-'
        };
    }

    let totalPoints = 0;
    let totalCredits = 0;
    let highestGrade = 0;
    let highestSubject = '';

    gradesData.forEach(item => {
        totalPoints += item.grade * item.credits;
        totalCredits += item.credits;
        if (item.grade > highestGrade) {
            highestGrade = item.grade;
            highestSubject = item.subject;
        }
    });

    const average = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;

    return {
        average: average,
        totalSubjects: gradesData.length,
        totalCredits: totalCredits,
        highest: `${highestGrade} (${highestSubject})`
    };
}


function getDataBySemester() {
    const semesterData = {};
    
    gradesData.forEach(item => {
        if (!semesterData[item.semester]) {
            semesterData[item.semester] = {
                totalPoints: 0,
                totalCredits: 0,
                count: 0
            };
        }
        semesterData[item.semester].totalPoints += item.grade * item.credits;
        semesterData[item.semester].totalCredits += item.credits;
        semesterData[item.semester].count++;
    });

    const result = [];
    for (let semester in semesterData) {
        const data = semesterData[semester];
        result.push({
            semester: parseInt(semester),
            average: (data.totalPoints / data.totalCredits).toFixed(2),
            subjects: data.count
        });
    }

    return result.sort((a, b) => a.semester - b.semester);
}


function exportToJSON() {
    const dataToExport = {
        estudiante: studentInfo,
        fecha_exportacion: new Date().toISOString(),
        estadisticas: calculateStats(),
        calificaciones: gradesData
    };
    
    return JSON.stringify(dataToExport, null, 2);
}


function loadSampleDataToArray() {
    gradesData = [...sampleData];
}