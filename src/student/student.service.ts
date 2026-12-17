import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        {
            id: 1,
            name: 'Anu',
            age: 20,
            course: 'MERN'
        },
        {
            id: 2,
            name: 'Sree',
            age: 19,
            course: 'NestJs'
        },
        {
            id: 3,
            name: 'Rahul',
            age: 20,
            course: 'FLUTTER'
        }
    ];

    getAllStudents() {
        return this.students;
    }

    getStudentById(id: number) {
        return this.students.find(student => student.id === id);
    }

    createStudent(student: any) {
        const newStudent = {
            id: this.students.length + 1,
            ...student
        };

        this.students.push(newStudent);

        return newStudent;
    }
}

 