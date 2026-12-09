class Student {
  // имя, фамилия, отчество, дата рождения (DD:MM:YYYY)
  // метод, который возвращает полное имя (строка)
  // метод, который возвращает дату рождения (строка)
}

class Group {
  private readonly students: Student[] = [];

  /**
   * Возвращает всех студентов.
   */
  public getStudents(): Student[] {
    // TODO: реализовать
  }

  /**
   * Возвращает студентов, у которого имя пользователя имеет четную длину.
   */
  public getEvenStudents(): Student[] {
    // TODO: реализовать
  }

  /**
   * Добавляет студента в массив студентов.
   */
  public addStudent(student: Student): void {
    // TODO: реализовать
  }
}