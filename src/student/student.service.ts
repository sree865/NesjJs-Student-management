import { Injectable, NotFoundException } from '@nestjs/common';
import { isDeleteExpression } from 'typescript';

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
        const student = this.students.find(student => student.id === id);

        if(!student) {
            throw new NotFoundException('Student Not Found');
        }

        return student;
    }

    createStudent(student: any) {
        const newStudent = {
            id: this.students.length + 1,
            ...student
        };

        this.students.push(newStudent);

        return newStudent;
    }

    updateStudent(id: number, updatedData: any) {
        const student = this.students.find(student => student.id === id);
         
        if (student) {
            Object.assign(student, updatedData);
        }

        return student;
    }

    deleteStudent(id: number) {
        const studentIndex = this.students.findIndex(student => student.id);

        if (studentIndex === -1) {
            return null;
        }

        return this.students.splice(studentIndex, 1);
    }
}
 