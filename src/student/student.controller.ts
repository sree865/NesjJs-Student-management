import { Controller, Get, Param, Post, Body, Patch, Delete } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('students')
export class StudentController {
    constructor(private readonly studentService: StudentService) {}

    @Get()
    getAllStudents() {
        return this.studentService.getAllStudents();
    }

    @Get(':id')
    getStudentsById(@Param('id') id: string) {
        return this.studentService.getStudentById(Number(id));
    } 

    @Post()
    createStudent(@Body() student: any) {
        return this.studentService.createStudent(student);
    }

    @Patch(':id')
    updateStudent(
        @Param('id') id:string,
        @Body() updatedData: any
    ) {
        return this.studentService.updateStudent(Number(id), updatedData);
    }

    @Delete(':id')
    deleteStudent(@Param('id') id:string) {
        return this.studentService.deleteStudent(Number(id));
    }
}
    
