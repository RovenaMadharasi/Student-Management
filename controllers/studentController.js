import Student from  '../models/Student.js'
import Mentor from '../models/Mentor.js';

export const createStudent = async (req, res) => {
    try {
        const { name, email } = req.body;

        const newStudent = new Student({ name, email });

        await newStudent.save();

        res.status(201).json({
            message: "Student created successfully",
            student: newStudent
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating student",
            error: error.message
        });
    }
};

export const getUnassignedStudents = async (req, res) => {
    try {
        const students = await Student.find({ mentor: null });

        res.status(200).json({
            message: "Unassigned students retrieved successfully",
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving students",
            error: error.message
        });
    }
};

export const assignMentor = async (req, res) => {
    try {
        const { studentId } = req.params;
        const { mentorId } = req.body;

        const student = await Student.findById(studentId);
        const mentor = await Mentor.findById(mentorId);

        if (!student || !mentor)
            return res.status(404).json({ message: "Student or mentor not found" });

        if (student.mentor) {
            student.previousMentors.push(student.mentor);
        }

        student.mentor = mentorId;

        await student.save();

        res.status(200).json({
            message: "Mentor assigned successfully",
            student
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getPreviousMentors = async (req, res) => {
    try {
        const { studentId } = req.params;

        const student = await Student.findById(studentId)
            .populate('previousMentors');

        if (!student)
            return res.status(404).json({ message: "Student not found" });

        res.status(200).json({
            message: "Previous mentors retrieved successfully",
            previousMentors: student.previousMentors
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};