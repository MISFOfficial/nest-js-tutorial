import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private students = [
    { id: 1, name: 'Jarife', Father: 'Muksitul Islam' },
    { id: 2, name: 'Hussain', Father: 'Muksitul Islam' },
    { id: 3, name: 'Fateen', Father: 'Muksitul Islam' },
  ];

  //   get student
  getAllStudents() {
    return this.students;
  }

  getStudentById(id: number) {
    const student = this.students.find((s) => s.id === id);
    if (!student) {
      throw new NotFoundException('Student not found');
    } else {
      return student;
    }
  }

  //   post student
  createStudent(data: { name: string; Father: string }) {
    const newStudent = {
      id: Date.now(),
      ...data,
    };
    this.students.push(newStudent);
    return newStudent;
  }

  //   put the spacific student
  updateStudent(id: number, data: { name: string; Father: string }) {
    const index = this.students.find((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException('Targeted Student not found!');
    }
    this.students[index] = { id, ...data };
    return this.students[index];
  }

  // patch studnt for updates spafic user data
  patchStudents(id: number, data: Partial<{ name: string; Father: string }>) {
    const student = this.getStudentById(id);
    Object.assign(student, data);
    return student;
  }

  deleteStudet(id: number, data: Partial<{ name: string; Father: string }>) {
    const index = this.getStudentById(id);
    if (index === -1) {
      throw new NotFoundException('targeted Student are not found');
    }
    const deleteStudet = this.students.slice(index, 1);
    return { message: 'student Deleted', student: deleteStudet[0] };
  }
}
