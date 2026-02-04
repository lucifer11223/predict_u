import { students } from "../data/students.js";
import { saveStudentsToFile } from "../utils/saveStudents.js";

/**
 * POST /api/admin/students
 * Add a new student (admin only)
 */
export function addStudent(req, res) {
  const student = req.body;

  // Basic validation
  if (!student.name) {
    return res.status(400).json({
      error: "Student name is required"
    });
  }

  // Prevent duplicates by name
  const exists = students.find(
    s => s.name.toLowerCase() === student.name.toLowerCase()
  );

  if (exists) {
    return res.status(409).json({
      error: "Student already exists"
    });
  }

  // Auto-generate ID
  student.id = student.id;

  // Optional: normalize missing sections
  student.core = student.core || {};
  student.academics = student.academics || {};
  student.style = student.style || {};
  student.social = student.social || {};
  student.location = student.location || {};

  // Save
  students.push(student);
  saveStudentsToFile(students);

  res.json({
    success: true,
    message: "Student added successfully",
    student
  });
}
